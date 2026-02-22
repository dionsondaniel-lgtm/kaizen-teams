export interface Profile {
  id: string;
  username: string;
  avatar_url?: string;
  status?: 'online' | 'offline' | 'busy' | 'in-call';
  updated_at?: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  created_at?: string;
}

export interface Channel {
  id: string;
  workspace_id: string;
  name: string;
  type: 'text' | 'voice';
}

export interface Message {
  id: string;
  channel_id: string;
  user_id: string;
  content: string;
  file_url?: string;
  file_type?: string;
  created_at: string;
  kaizenprofiles?: Profile; // Joined data
}

export interface Meeting {
  id: string;
  channel_id?: string;
  title: string;
  started_by?: string;
  started_at?: string;
  scheduled_for?: string; 
  active_participants: string[];
}

export type SignalData = 
  | { type: 'join'; userId: string }
  | { type: 'offer'; sdp: RTCSessionDescriptionInit; target: string; caller: string }
  | { type: 'answer'; sdp: RTCSessionDescriptionInit; target: string; responder: string }
  | { type: 'ice-candidate'; candidate: RTCIceCandidate; target: string; sender: string }
  | { type: 'media-control'; kind: 'audio' | 'video'; shouldEnable: boolean; target: string; sender: string };