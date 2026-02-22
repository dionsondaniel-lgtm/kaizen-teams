import React, { useState, useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import { supabase } from './services/supabaseClient';
import { ChatWindow } from './components/ChatWindow';
import { VideoCall } from './components/VideoCall';
import { LandingPage } from './components/LandingPage';
import { TeamsPane } from './components/TeamsPane';
import { CalendarPane } from './components/CalendarPane';
import { SettingsPane } from './components/SettingsPane';
import { ActivityPane } from './components/ActivityPane';

import { Profile, Workspace, Channel } from './types';
import { translations, Language } from './translations';
// FIXED IMPORTS BELOW: Added Headphones, X, AlertTriangle
import { 
  MessageSquare, Video as VideoIcon, Users, Settings, Hash, Search, Bell,
  Calendar as CalendarIcon, LogOut, Menu, Headphones, X, AlertTriangle
} from 'lucide-react';

type ViewState = 'activity' | 'chat' | 'teams' | 'calendar' | 'settings';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState(false);
  
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  
  const [activeView, setActiveView] = useState<ViewState>('activity');
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [activeMeeting, setActiveMeeting] = useState<{id: string, title: string} | null>(null);
  const [showMeetingSetup, setShowMeetingSetup] = useState(false);
  const [newMeetingTitle, setNewMeetingTitle] = useState('');
  const [deviceWarning, setDeviceWarning] = useState<{missing: string[]} | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[currentLang];

  useEffect(() => {
    const savedProfile = localStorage.getItem('kaizen_profile');
    if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
    }
    setIsLoading(false);
  }, []);

  const handleManualLogin = async (id: string, username: string, avatarUrl?: string) => {
      setIsLoading(true);
      const profileData: Profile = {
          id: id,
          username: username,
          avatar_url: avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${username}`,
          status: 'online',
          updated_at: new Date().toISOString()
      };
      await supabase.from('kaizenprofiles').upsert(profileData);
      localStorage.setItem('kaizen_profile', JSON.stringify(profileData));
      setUserProfile(profileData);
      setIsLoading(false);
      setActiveView('activity');
  };

  const handleLogout = async () => {
    localStorage.removeItem('kaizen_profile');
    setUserProfile(null);
    window.location.reload();
  };

  useEffect(() => {
    if (!userProfile) return;
    const fetchData = async () => {
      let { data: wsData } = await supabase.from('workspaces').select('*').order('created_at');
      if (!wsData || wsData.length === 0) {
        const { data: newWs } = await supabase.from('workspaces').insert({ name: 'General Team', slug: 'general' }).select();
        wsData = newWs;
      }
      if (wsData) {
        setWorkspaces(wsData);
        setActiveWorkspaceId(wsData[0].id);
        let { data: chData } = await supabase.from('channels').select('*').eq('workspace_id', wsData[0].id).order('created_at');
        if (!chData || chData.length === 0) {
            const defaults = [
                { workspace_id: wsData[0].id, name: 'General', type: 'text' },
                { workspace_id: wsData[0].id, name: 'Announcements', type: 'text' },
                { workspace_id: wsData[0].id, name: 'Voice Lounge', type: 'voice' }
            ];
            const { data: newCh } = await supabase.from('channels').insert(defaults).select();
            chData = newCh;
        }
        if (chData) {
            setChannels(chData);
            setActiveChannelId(chData[0].id);
        }
      }
    };
    fetchData();
  }, [userProfile]);

  // Hardware Check
  useEffect(() => {
    if (!userProfile) return;
    navigator.mediaDevices.enumerateDevices().then(devices => {
        const hasAudio = devices.some(d => d.kind === 'audioinput');
        const hasVideo = devices.some(d => d.kind === 'videoinput');
        const missing = [];
        if(!hasAudio) missing.push('Microphone');
        if(!hasVideo) missing.push('Camera');
        if(missing.length > 0) setTimeout(() => setDeviceWarning({missing}), 2000);
    }).catch(e => console.warn(e));
  }, [userProfile]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handleStartMeetingSetup = () => { setNewMeetingTitle(''); setShowMeetingSetup(true); };
  
  const handleLaunchMeeting = async () => {
    if (!activeChannelId || !userProfile) return;
    const title = newMeetingTitle.trim() || `Meeting`;
    const { data } = await supabase.from('meetings').insert({
        channel_id: activeChannelId,
        started_by: userProfile.id,
        title: title,
        active_participants: []
    }).select().single();
    if (data) {
        setActiveMeeting({ id: data.id, title: data.title });
        setShowMeetingSetup(false);
    }
  };

  const handleJoinFromCalendar = (id: string, title: string) => {
      setActiveMeeting({ id, title });
  };

  if (isLoading) return <div className="h-screen w-full flex items-center justify-center bg-white dark:bg-gray-900"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;

  if (!userProfile) {
    return (
        <LandingPage 
            authError={null}
            currentLang={currentLang}
            setLanguage={setCurrentLang}
            onManualLogin={handleManualLogin}
            onGuestLogin={() => {}}
        />
    );
  }

  const activeChannel = channels.find(c => c.id === activeChannelId);

  return (
    <HashRouter>
       <div className="flex h-screen w-full overflow-hidden bg-[#f5f5f7] dark:bg-[#121212] font-sans text-[#1d1d1f] dark:text-gray-100 transition-colors duration-200">
        
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>
        )}

        <div className={`fixed lg:static inset-y-0 left-0 z-50 flex h-full bg-[#1c1c1e] dark:bg-[#0f0f10] w-[72px] flex-col items-center py-6 space-y-8 transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg flex items-center justify-center text-white font-bold text-lg cursor-default shrink-0">K</div>
            <div className="flex-1 w-full flex flex-col items-center gap-6">
                <NavIcon icon={<Bell size={24} />} label={t.activity} active={activeView === 'activity'} onClick={() => { setActiveView('activity'); setMobileMenuOpen(false); }} />
                <NavIcon icon={<MessageSquare size={24} />} label={t.chat} active={activeView === 'chat'} onClick={() => { setActiveView('chat'); setMobileMenuOpen(false); }} />
                <NavIcon icon={<Users size={24} />} label={t.teams} active={activeView === 'teams'} onClick={() => { setActiveView('teams'); setMobileMenuOpen(false); }} />
                 <NavIcon icon={<CalendarIcon size={24} />} label={t.calendar} active={activeView === 'calendar'} onClick={() => { setActiveView('calendar'); setMobileMenuOpen(false); }} />
                <NavIcon icon={<Settings size={24} />} label={t.settings} active={activeView === 'settings'} onClick={() => { setActiveView('settings'); setMobileMenuOpen(false); }} />
            </div>
            <div className="mb-4 flex flex-col items-center gap-4 shrink-0">
                <button onClick={handleLogout} className="text-gray-500 hover:text-white transition-colors" title="Log Out"><LogOut size={20} /></button>
                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white overflow-hidden border-2 border-gray-600">
                    {userProfile.avatar_url ? <img src={userProfile.avatar_url} alt="avatar" className="w-full h-full object-cover" /> : <span>{userProfile.username.charAt(0)}</span>}
                </div>
            </div>
        </div>

        {activeView === 'chat' ? (
            <>
                <div className="w-[280px] bg-[#f5f5f7] dark:bg-[#18181b] border-r border-[#e5e5e5] dark:border-gray-800 flex flex-col h-full hidden lg:flex">
                    <div className="h-16 flex items-center px-6 border-b border-[#e5e5e5] dark:border-gray-800">
                        <h2 className="font-bold text-lg text-gray-800 dark:text-gray-100 tracking-tight">{workspaces.find(w => w.id === activeWorkspaceId)?.name}</h2>
                    </div>
                    <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6">
                        <div>
                            <div className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">{t.channels}</div>
                            <div className="space-y-0.5">
                                {channels.map(channel => (
                                <button
                                    key={channel.id}
                                    onClick={() => { setActiveChannelId(channel.id); setMobileMenuOpen(false); }}
                                    className={`w-full group px-3 py-2 flex items-center gap-3 rounded-lg text-[14px] font-medium transition-all duration-200 ${activeChannelId === channel.id ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-gray-800'}`}
                                >
                                    {channel.type === 'text' ? <Hash size={16} /> : <Headphones size={16} />}
                                    {channel.name}
                                </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-[#1f1f1f] relative">
                    <div className="h-16 border-b border-[#f0f0f0] dark:border-gray-800 flex items-center justify-between px-4 lg:px-6 bg-white/80 dark:bg-[#1f1f1f]/80 backdrop-blur-md sticky top-0 z-10">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300"><Menu size={20} /></button>
                            <div className="bg-gray-100 dark:bg-gray-800 p-1.5 rounded-lg text-gray-500 hidden sm:block"><Hash size={18} /></div>
                            <div>
                                <h1 className="font-bold text-gray-900 dark:text-gray-100">{activeChannel?.name}</h1>
                                <p className="text-xs text-gray-500 hidden sm:block">{t.public}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="hidden lg:flex items-center bg-gray-100/80 dark:bg-gray-800 rounded-xl px-4 py-2 w-72">
                                <Search size={16} className="text-gray-400 mr-3" />
                                <input type="text" placeholder={t.searchPlaceholder} className="bg-transparent border-none text-sm focus:outline-none w-full text-gray-800 dark:text-gray-200"/>
                            </div>
                            <button onClick={handleStartMeetingSetup} className="flex items-center gap-2 bg-[#464775] hover:bg-[#3b3c63] text-white px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold shadow-lg">
                                <VideoIcon size={16} /> <span className="hidden sm:inline">{t.meetNow}</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-hidden relative">
                        {activeChannelId && (
                            <ChatWindow 
                                channelId={activeChannelId}
                                userProfile={userProfile}
                                currentLang={currentLang}
                            />
                        )}
                    </div>
                </div>
            </>
        ) : (
            <div className="flex-1 flex flex-col bg-white dark:bg-[#121212] overflow-hidden">
                 <div className="lg:hidden h-16 border-b border-[#f0f0f0] dark:border-gray-800 flex items-center px-4">
                     <button onClick={() => setMobileMenuOpen(true)} className="p-2 -ml-2 text-gray-600 dark:text-gray-300"><Menu size={20} /></button>
                     <span className="ml-3 font-bold text-lg capitalize dark:text-white">{t[activeView] || activeView}</span>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {activeView === 'activity' && <ActivityPane currentLang={currentLang} />}
                    {activeView === 'teams' && <TeamsPane currentLang={currentLang} />}
                    {activeView === 'calendar' && <CalendarPane currentLang={currentLang} onJoinMeeting={handleJoinFromCalendar} />}
                    {activeView === 'settings' && (
                        <SettingsPane 
                            language={currentLang} 
                            setLanguage={setCurrentLang}
                            user={userProfile}
                            darkMode={darkMode}
                            setDarkMode={setDarkMode}
                        />
                    )}
                </div>
            </div>
        )}

        {/* Meeting Setup Modal */}
        {showMeetingSetup && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold dark:text-white">{t.startMeeting}</h3>
                        <button onClick={() => setShowMeetingSetup(false)}><X size={20} className="text-gray-500" /></button>
                    </div>
                    <input 
                        type="text" 
                        value={newMeetingTitle}
                        onChange={(e) => setNewMeetingTitle(e.target.value)}
                        placeholder={t.meetingNamePlaceholder}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg mb-6 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex gap-3">
                        <button onClick={() => setShowMeetingSetup(false)} className="flex-1 py-2.5 border rounded-lg dark:text-white">{t.cancel}</button>
                        <button onClick={handleLaunchMeeting} className="flex-1 py-2.5 bg-[#464775] text-white rounded-lg">{t.startMeeting}</button>
                    </div>
                </div>
            </div>
        )}

        {/* Device Warning */}
        {deviceWarning && (
          <div className="fixed bottom-6 right-6 z-[60] bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-red-200 p-4 rounded-2xl shadow-2xl max-w-sm">
             <div className="flex items-start gap-3">
                 <AlertTriangle className="text-amber-500" />
                 <div>
                    <h4 className="font-semibold dark:text-white">{t.hardwareNote}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.hardwareDesc} {deviceWarning.missing.join(', ')}</p>
                 </div>
                 <button onClick={() => setDeviceWarning(null)}><X size={16}/></button>
             </div>
          </div>
        )}

        {activeMeeting && (
          <VideoCall 
            meetingId={activeMeeting.id}
            meetingTitle={activeMeeting.title}
            userId={userProfile.id}
            onLeave={() => setActiveMeeting(null)}
            currentLang={currentLang}
          />
        )}
       </div>
    </HashRouter>
  );
};

const NavIcon = ({ icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) => (
    <button onClick={onClick} className={`flex flex-col items-center gap-1.5 w-full relative group ${active ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
        <div className={`p-2 rounded-xl transition-all ${active ? 'bg-white/10' : 'group-hover:bg-white/5'}`}>{icon}</div>
        <span className="text-[10px] font-medium tracking-wide opacity-80">{label}</span>
        {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-indigo-500 rounded-r-full"></div>}
    </button>
)

export default App;