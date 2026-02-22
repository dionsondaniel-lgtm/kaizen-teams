import { createClient } from '@supabase/supabase-js';

// Vite uses import.meta.env instead of process.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Supabase URL or Key is missing! Check your .env.local file.");
}

// Pass the variables (or empty strings to prevent crashing during build, though it won't work without keys)
export const supabase = createClient(supabaseUrl || '', supabaseKey || '');

// Helper for Realtime channel names
export const getChatChannelName = (channelId: string) => `chat:${channelId}`;
export const getMeetingChannelName = (meetingId: string) => `meeting:${meetingId}`;