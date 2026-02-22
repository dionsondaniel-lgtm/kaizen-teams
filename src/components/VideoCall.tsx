import React, { useEffect, useState } from 'react';
import { useWebRTC } from '../hooks/useWebRTC';
import { 
  Mic, MicOff, Video, VideoOff, PhoneOff, 
  Users, MoreVertical, LayoutGrid, Clock,
  MonitorOff, AlertCircle, Settings
} from 'lucide-react';
import { translations, Language } from '../translations';

interface VideoCallProps {
  meetingId: string;
  meetingTitle?: string;
  userId: string;
  onLeave: () => void;
  currentLang: Language;
}

const formatTime = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  
  if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const VideoCall: React.FC<VideoCallProps> = ({ meetingId, meetingTitle, userId, onLeave, currentLang }) => {
  const [hasJoined, setHasJoined] = useState(false);
  const [micEnabled, setMicEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [duration, setDuration] = useState(0);

  const t = translations[currentLang];

  // Track remote states locally to toggle the UI buttons (optimistic UI)
  const [remoteStates, setRemoteStates] = useState<Record<string, { mic: boolean, video: boolean }>>({});

  const { localStream, remoteStreams, toggleRemoteTrack, deviceError } = useWebRTC({
    meetingId,
    userId,
    enabled: hasJoined, // Only connect socket when user clicks "Join"
    onLocalTrackUpdate: (kind, enabled) => {
        if (kind === 'audio') setMicEnabled(enabled);
        if (kind === 'video') setVideoEnabled(enabled);
    }
  });

  // Timer Effect (Only starts when joined)
  useEffect(() => {
    if (!hasJoined) return;
    const timer = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [hasJoined]);

  // Toggle Media Tracks
  const toggleMic = () => {
    if (localStream) {
      const newState = !micEnabled;
      localStream.getAudioTracks().forEach(track => track.enabled = newState);
      setMicEnabled(newState);
    }
  };

  const toggleVideo = () => {
    if (localStream) {
      const newState = !videoEnabled;
      localStream.getVideoTracks().forEach(track => track.enabled = newState);
      setVideoEnabled(newState);
    }
  };

  // Handle remote track toggle
  const handleRemoteToggle = (targetId: string, kind: 'audio' | 'video') => {
    const currentState = remoteStates[targetId] || { mic: true, video: true };
    const shouldEnable = kind === 'audio' ? !currentState.mic : !currentState.video;
    
    toggleRemoteTrack(targetId, kind, shouldEnable);
    
    setRemoteStates(prev => ({
        ...prev,
        [targetId]: {
            ...currentState,
            [kind === 'audio' ? 'mic' : 'video']: shouldEnable
        }
    }));
  };

  const participantCount = Object.keys(remoteStreams).length + 1;

  const getGridClass = (count: number) => {
    if (count <= 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 md:grid-cols-2';
    if (count <= 4) return 'grid-cols-2';
    if (count <= 6) return 'grid-cols-2 md:grid-cols-3';
    return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';
  };

  // --- LOBBY SCREEN (PRE-JOIN) ---
  if (!hasJoined) {
    return (
      <div className="fixed inset-0 z-50 bg-[#121212] text-white flex flex-col items-center justify-center font-sans animate-in fade-in duration-300">
        <div className="w-full max-w-4xl p-8 flex flex-col md:flex-row gap-12 items-center">
          
          {/* Preview Video */}
          <div className="flex-1 w-full max-w-lg">
             <div className="relative aspect-video bg-[#202020] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                {deviceError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4 text-red-500">
                       <AlertCircle size={32} />
                    </div>
                    <h3 className="text-lg font-semibold text-red-400 mb-2">{deviceError.title}</h3>
                    <p className="text-sm text-gray-400">{deviceError.message}</p>
                  </div>
                ) : (
                   <>
                    <video
                        ref={(ref) => { if (ref && localStream) ref.srcObject = localStream; }}
                        autoPlay
                        muted
                        playsInline
                        className={`w-full h-full object-cover transform scale-x-[-1] transition-opacity duration-300 ${videoEnabled ? 'opacity-100' : 'opacity-0'}`}
                    />
                    {!videoEnabled && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#252525]">
                             <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center text-white font-medium">
                                {t.preview}
                             </div>
                        </div>
                    )}
                   </>
                )}
                
                {/* Lobby Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                    <button 
                        onClick={toggleMic}
                        disabled={!!deviceError}
                        className={`p-3 rounded-full transition-all ${
                            micEnabled ? 'bg-white/10 hover:bg-white/20' : 'bg-red-500 hover:bg-red-600'
                        }`}
                    >
                        {micEnabled ? <Mic size={20} /> : <MicOff size={20} />}
                    </button>
                    <button 
                        onClick={toggleVideo}
                        disabled={!!deviceError}
                        className={`p-3 rounded-full transition-all ${
                            videoEnabled ? 'bg-white/10 hover:bg-white/20' : 'bg-red-500 hover:bg-red-600'
                        }`}
                    >
                        {videoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
                    </button>
                </div>
             </div>
          </div>

          {/* Join Details */}
          <div className="flex-1 flex flex-col items-center md:items-start space-y-6">
             <div>
                <h1 className="text-3xl font-bold mb-2 text-white">{meetingTitle || 'Meeting'}</h1>
                <p className="text-gray-400 text-sm">You are about to join this meeting.</p>
             </div>
             
             {deviceError && (
               <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400 max-w-md">
                 Unable to access media devices. Please check your browser permissions.
               </div>
             )}

             <div className="flex flex-col gap-3 w-full max-w-xs">
                 <button 
                    onClick={() => setHasJoined(true)}
                    disabled={!!deviceError}
                    className="w-full py-3.5 bg-[#464775] hover:bg-[#5b5c99] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold shadow-lg shadow-indigo-900/30 transition-all flex items-center justify-center gap-2"
                 >
                    {t.joinNow}
                 </button>
                 <button 
                    onClick={onLeave}
                    className="w-full py-3.5 bg-[#2d2d2d] hover:bg-[#3d3d3d] text-gray-300 rounded-lg font-medium transition-all"
                 >
                    {t.cancel}
                 </button>
             </div>
             
             <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 transition-colors">
                <Settings size={14} />
                <span>{t.customSetup}</span>
             </button>
          </div>

        </div>
      </div>
    );
  }

  // --- ACTIVE MEETING SCREEN ---
  return (
    <div className="fixed inset-0 z-50 bg-[#1e1e1e] text-white flex flex-col font-sans animate-in fade-in duration-300">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10 pointer-events-none">
        <div className="flex flex-col pointer-events-auto bg-black/20 backdrop-blur-xl px-4 py-2 rounded-2xl border border-white/5">
          <h2 className="text-lg font-semibold tracking-tight text-white/95">
            {meetingTitle || 'Meeting'}
          </h2>
          <div className="flex items-center gap-3 text-xs text-white/60 mt-0.5 font-medium">
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-indigo-400"/>
              {formatTime(duration)}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/20"></span>
            <span className="flex items-center gap-1.5">
               <Users size={12} className="text-emerald-400"/> {participantCount} Active
            </span>
          </div>
        </div>
        
        <div className="flex gap-2 pointer-events-auto">
            <button className="p-2.5 bg-black/20 backdrop-blur-xl hover:bg-white/10 rounded-xl transition-all border border-white/5">
                <LayoutGrid size={18} />
            </button>
            <button className="p-2.5 bg-black/20 backdrop-blur-xl hover:bg-white/10 rounded-xl transition-all border border-white/5">
                <MoreVertical size={18} />
            </button>
        </div>
      </div>

      {/* Main Video Grid */}
      <div className="flex-1 p-6 pt-24 pb-28 flex items-center justify-center overflow-y-auto">
        <div className={`grid gap-4 w-full max-w-[1400px] mx-auto transition-all duration-500 ease-spring ${getGridClass(participantCount)} ${participantCount === 1 ? 'h-full' : 'auto-rows-fr'}`}>
          
          {/* Local User */}
          <div className="relative group overflow-hidden rounded-3xl bg-[#2a2a2a] ring-1 ring-white/5 shadow-2xl transition-all aspect-video">
             <video
              ref={(ref) => { if (ref && localStream) ref.srcObject = localStream; }}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover transform scale-x-[-1] transition-opacity duration-500 ${videoEnabled ? 'opacity-100' : 'opacity-0'}`}
            />
            {!videoEnabled && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#252525]">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-indigo-500/20">
                        {t.me}
                    </div>
                </div>
            )}
            
            {/* Local Status Tag */}
            <div className="absolute bottom-4 left-4 flex gap-2">
                <div className="bg-black/60 backdrop-blur-md border border-white/5 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-lg">
                    <span>{t.you}</span>
                    {!micEnabled && <MicOff size={14} className="text-red-400" />}
                </div>
            </div>
          </div>

          {/* Remote Users */}
          {Object.entries(remoteStreams).map(([peerId, stream]) => {
            const state = remoteStates[peerId] || { mic: true, video: true };
            return (
              <div key={peerId} className="relative group overflow-hidden rounded-3xl bg-[#2a2a2a] ring-1 ring-white/5 shadow-2xl transition-all aspect-video">
                <video
                  ref={(ref) => { if (ref) ref.srcObject = stream; }}
                  autoPlay
                  playsInline
                  className={`w-full h-full object-cover transition-opacity duration-300 ${state.video ? 'opacity-100' : 'opacity-40 grayscale'}`}
                />
                
                {/* Remote Status Tag */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md border border-white/5 px-3 py-1.5 rounded-lg text-sm font-medium shadow-lg flex items-center gap-2">
                  <span>User {peerId.slice(0, 4)}</span>
                  {!state.mic && <MicOff size={14} className="text-red-400" />}
                </div>

                {/* Hover Overlay Controls */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-4">
                    <button 
                        onClick={() => handleRemoteToggle(peerId, 'audio')}
                        className={`p-3 rounded-full transform transition-all hover:scale-110 shadow-lg ${
                            state.mic 
                            ? 'bg-white text-black hover:bg-gray-200' 
                            : 'bg-red-500 text-white hover:bg-red-600'
                        }`}
                        title={state.mic ? "Mute User" : "Unmute User"}
                    >
                        {state.mic ? <Mic size={20} /> : <MicOff size={20} />}
                    </button>
                    <button 
                        onClick={() => handleRemoteToggle(peerId, 'video')}
                        className={`p-3 rounded-full transform transition-all hover:scale-110 shadow-lg ${
                            state.video
                            ? 'bg-white text-black hover:bg-gray-200' 
                            : 'bg-red-500 text-white hover:bg-red-600'
                        }`}
                        title={state.video ? "Turn Off Video" : "Turn On Video"}
                    >
                        {state.video ? <Video size={20} /> : <VideoOff size={20} />}
                    </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Control Bar */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex items-center gap-3 bg-[#252525]/90 backdrop-blur-2xl border border-white/10 px-6 py-3 rounded-2xl shadow-2xl shadow-black/50">
            <button 
                onClick={toggleMic}
                className={`p-3.5 rounded-xl transition-all duration-200 flex items-center justify-center ${
                    micEnabled 
                    ? 'bg-white/5 hover:bg-white/10 text-white' 
                    : 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30'
                }`}
                title="Toggle Microphone"
            >
                {micEnabled ? <Mic size={22} /> : <MicOff size={22} />}
            </button>
            
            <button 
                onClick={toggleVideo}
                className={`p-3.5 rounded-xl transition-all duration-200 flex items-center justify-center ${
                    videoEnabled 
                    ? 'bg-white/5 hover:bg-white/10 text-white' 
                    : 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30'
                }`}
                title="Toggle Camera"
            >
                {videoEnabled ? <Video size={22} /> : <VideoOff size={22} />}
            </button>
            
            <div className="w-px h-8 bg-white/10 mx-2"></div>

            <button 
                className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                title="Share Screen"
            >
                <MonitorOff size={22} />
            </button>
            
            <button 
                className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
                title="Participants"
            >
                <Users size={22} />
            </button>

            <div className="w-px h-8 bg-white/10 mx-2"></div>

            <button 
                onClick={onLeave}
                className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-red-600/20 hover:shadow-red-600/40 flex items-center gap-2"
            >
                <PhoneOff size={20} />
                <span>{t.leave}</span>
            </button>
        </div>
      </div>
    </div>
  );
};