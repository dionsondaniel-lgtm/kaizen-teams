import { useEffect, useRef, useState, useCallback } from 'react';
import { supabase, getMeetingChannelName } from '../services/supabaseClient';
import { RealtimeChannel } from '@supabase/supabase-js';
import { SignalData } from '../types';

interface UseWebRTCProps {
  meetingId: string;
  userId: string;
  enabled: boolean; // Controls the SIGNALING connection (joining the room)
  onLocalTrackUpdate?: (kind: 'audio' | 'video', enabled: boolean) => void;
}

interface PeerConnectionMap {
  [userId: string]: RTCPeerConnection;
}

const ICE_SERVERS = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
  ],
};

export const useWebRTC = ({ meetingId, userId, enabled, onLocalTrackUpdate }: UseWebRTCProps) => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStreams, setRemoteStreams] = useState<Record<string, MediaStream>>({});
  const [deviceError, setDeviceError] = useState<{ title: string; message: string } | null>(null);
  
  const peersRef = useRef<PeerConnectionMap>({});
  const channelRef = useRef<RealtimeChannel | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);

  // Helper to create a peer connection
  const createPeerConnection = useCallback((targetUserId: string) => {
    const pc = new RTCPeerConnection(ICE_SERVERS);
    
    pc.onicecandidate = (event) => {
      if (event.candidate && channelRef.current) {
        channelRef.current.send({
          type: 'broadcast',
          event: 'signal',
          payload: {
            type: 'ice-candidate',
            candidate: event.candidate,
            target: targetUserId,
            sender: userId
          } as SignalData
        });
      }
    };

    pc.ontrack = (event) => {
      setRemoteStreams((prev) => ({
        ...prev,
        [targetUserId]: event.streams[0],
      }));
    };

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => {
        pc.addTrack(track, localStreamRef.current!);
      });
    }

    peersRef.current[targetUserId] = pc;
    return pc;
  }, [userId]);

  // Handle incoming signals
  const handleSignal = useCallback(async (payload: SignalData) => {
    // Handle Remote Media Control
    if (payload.type === 'media-control') {
      if (payload.target === userId && localStreamRef.current) {
        const stream = localStreamRef.current;
        if (payload.kind === 'audio') {
          stream.getAudioTracks().forEach(t => t.enabled = payload.shouldEnable);
          onLocalTrackUpdate?.('audio', payload.shouldEnable);
        } else {
          stream.getVideoTracks().forEach(t => t.enabled = payload.shouldEnable);
          onLocalTrackUpdate?.('video', payload.shouldEnable);
        }
      }
      return;
    }

    // Safely check for target property
    if ('target' in payload && payload.target !== userId) return;

    const senderId = (payload as any).sender || (payload as any).caller || (payload as any).responder || (payload as any).userId;
    if (!senderId) return;

    switch (payload.type) {
      case 'join': {
        console.log(`User ${senderId} joined. Creating offer.`);
        const pc = createPeerConnection(senderId);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        
        channelRef.current?.send({
          type: 'broadcast',
          event: 'signal',
          payload: {
            type: 'offer',
            sdp: offer,
            target: senderId,
            caller: userId
          } as SignalData
        });
        break;
      }

      case 'offer': {
        const pc = peersRef.current[senderId] || createPeerConnection(senderId);
        await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        channelRef.current?.send({
          type: 'broadcast',
          event: 'signal',
          payload: {
            type: 'answer',
            sdp: answer,
            target: senderId,
            responder: userId
          } as SignalData
        });
        break;
      }

      case 'answer': {
        const pc = peersRef.current[senderId];
        if (pc) {
          await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        }
        break;
      }

      case 'ice-candidate': {
        const pc = peersRef.current[senderId];
        if (pc && payload.candidate) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
          } catch (e) {
            console.error('Error adding ice candidate', e);
          }
        }
        break;
      }
    }
  }, [userId, createPeerConnection, onLocalTrackUpdate]);

  const toggleRemoteTrack = useCallback((targetId: string, kind: 'audio' | 'video', shouldEnable: boolean) => {
    channelRef.current?.send({
      type: 'broadcast',
      event: 'signal',
      payload: {
        type: 'media-control',
        kind,
        shouldEnable,
        target: targetId,
        sender: userId
      } as SignalData
    });
  }, [userId]);

  // 1. Media Acquisition Effect (Runs immediately to support Lobby/Preview)
  useEffect(() => {
    let mounted = true;

    const getMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (!mounted) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        setLocalStream(stream);
        localStreamRef.current = stream;
        setDeviceError(null);
      } catch (err: any) {
        console.error("Failed to get local media", err);
        if (!mounted) return;

        if (err.name === 'NotAllowedError') {
           setDeviceError({ title: 'Permission Denied', message: 'Please allow access to your camera and microphone in your browser settings.' });
        } else if (err.name === 'NotFoundError') {
           setDeviceError({ title: 'No Device Found', message: 'We could not find a camera or microphone attached to this device.' });
        } else if (err.name === 'NotReadableError') {
           setDeviceError({ title: 'Hardware Error', message: 'Your camera or microphone is currently in use by another application.' });
        } else {
           setDeviceError({ title: 'Media Error', message: 'An unexpected error occurred while accessing your devices.' });
        }
      }
    };

    getMedia();

    return () => {
      mounted = false;
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(t => t.stop());
        localStreamRef.current = null;
      }
      setLocalStream(null);
    };
  }, []); // Run once on mount

  // 2. Signaling Connection Effect (Runs only when enabled is true)
  useEffect(() => {
    if (!enabled || !meetingId || !userId || !localStream) return;

    const channel = supabase.channel(getMeetingChannelName(meetingId), {
      config: {
        broadcast: { self: true }, 
        presence: { key: userId }
      }
    });
    
    channelRef.current = channel;

    channel
      .on('broadcast', { event: 'signal' }, ({ payload }) => handleSignal(payload))
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          console.log(`Joined meeting channel: ${meetingId}`);
          await channel.track({ online_at: new Date().toISOString() });
          // Announce JOIN to existing peers
          channel.send({
            type: 'broadcast',
            event: 'signal',
            payload: { type: 'join', userId: userId } as SignalData
          });
        }
      });

    return () => {
      channel.unsubscribe();
      channelRef.current = null;
      Object.values(peersRef.current).forEach((pc) => (pc as RTCPeerConnection).close());
      peersRef.current = {};
      setRemoteStreams({});
    };
  }, [enabled, meetingId, userId, localStream, handleSignal]);

  return { localStream, remoteStreams, toggleRemoteTrack, deviceError };
};