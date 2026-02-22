import React, { useEffect, useState, useRef } from 'react';
import { supabase, getChatChannelName } from '../services/supabaseClient';
import { Message, Profile } from '../types';
import { Send, Paperclip, Loader2, Smile, MoreHorizontal } from 'lucide-react';
import { translations, Language } from '../translations';

interface ChatWindowProps {
  channelId: string;
  userProfile: Profile;
  currentLang: Language;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ channelId, userProfile, currentLang }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const t = translations[currentLang];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Fetch & Subscribe to Messages
  useEffect(() => {
    if(!channelId) return;

    // 1. Load initial
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('messages')
        .select(`
          *,
          kaizenprofiles:user_id (username, avatar_url)
        `)
        .eq('channel_id', channelId)
        .order('created_at', { ascending: true })
        .limit(100);
      
      if (!error && data) {
        setMessages(data as any);
      }
    };
    fetchMessages();

    // 2. Subscribe
    const channel = supabase.channel(getChatChannelName(channelId))
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `channel_id=eq.${channelId}`
        },
        async (payload) => {
          // Fetch the profile for the new message
          const { data } = await supabase
            .from('kaizenprofiles')
            .select('username, avatar_url')
            .eq('id', payload.new.user_id)
            .single();

          const messageWithProfile = { ...payload.new, kaizenprofiles: data } as Message;
          setMessages((prev) => [...prev, messageWithProfile]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [channelId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const content = newMessage;
    setNewMessage('');

    await supabase.from('messages').insert({
      channel_id: channelId,
      user_id: userProfile.id,
      content: content
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsUploading(true);

    const file = e.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${channelId}/${Math.random()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('channel-files')
      .upload(fileName, file);

    if (!uploadError) {
      const { data } = supabase.storage.from('channel-files').getPublicUrl(fileName);

      await supabase.from('messages').insert({
        channel_id: channelId,
        user_id: userProfile.id,
        content: `Uploaded: ${file.name}`,
        file_url: data.publicUrl,
        file_type: file.type
      });
    }
    setIsUploading(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#fcfcfc] dark:bg-[#1f1f1f] relative transition-colors duration-200">
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((msg, idx) => {
          const isMe = msg.user_id === userProfile.id;
          const showAvatar = idx === 0 || messages[idx - 1].user_id !== msg.user_id;
          const profile = msg.kaizenprofiles;

          return (
            <div key={msg.id} className={`flex gap-4 ${isMe ? 'flex-row-reverse' : ''} group`}>
              <div className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl text-sm font-semibold shadow-sm overflow-hidden
                  ${isMe ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200'}
                  ${!showAvatar ? 'invisible' : ''}
              `}>
                {profile?.avatar_url ? <img src={profile.avatar_url} className="w-full h-full object-cover"/> : (profile?.username?.[0] || 'U')}
              </div>

              <div className={`flex flex-col max-w-[65%] ${isMe ? 'items-end' : 'items-start'}`}>
                {showAvatar && (
                    <div className={`flex items-baseline gap-2 mb-1 px-1 ${isMe ? 'flex-row-reverse' : ''}`}>
                        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{profile?.username || 'Unknown'}</span>
                        <span className="text-[10px] text-gray-400 font-medium">
                            {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                    </div>
                )}
                
                <div className={`relative px-4 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm transition-all duration-200
                  ${isMe 
                    ? 'bg-indigo-600 text-white rounded-tr-sm' 
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm'
                  }`}>
                  {msg.content}
                  
                  {msg.file_url && (
                    <a href={msg.file_url} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-3 p-3 rounded-xl border bg-white/20 hover:bg-white/30 transition">
                      <Paperclip size={16} /> <span className="text-xs font-medium underline">Attachment</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="p-5 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-200">
        <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-gray-50 dark:bg-gray-800 p-2 rounded-3xl border border-gray-200 dark:border-gray-700">
          <label className="p-2.5 text-gray-500 hover:text-indigo-600 cursor-pointer">
            <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
            {isUploading ? <Loader2 className="animate-spin w-5 h-5"/> : <Paperclip className="w-5 h-5" />}
          </label>
          
          <input
            type="text"
            className="flex-1 bg-transparent border-none py-3 px-2 text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none text-[15px]"
            placeholder={t.typeMessage}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          
          <button 
             onClick={handleSendMessage}
             disabled={!newMessage.trim()}
             className="p-2.5 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 disabled:opacity-50"
          >
             <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};