import React from 'react';
import { translations, Language } from '../translations';
import { Profile } from '../types';
import { Globe, Moon, Shield, User, LogOut } from 'lucide-react';
import { supabase } from '../services/supabaseClient';

interface SettingsPaneProps {
  language: Language;
  setLanguage: (l: Language) => void;
  user: Profile;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

export const SettingsPane: React.FC<SettingsPaneProps> = ({ language, setLanguage, user, darkMode, setDarkMode }) => {
    const t = translations[language];

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        localStorage.removeItem('kaizen_profile');
        window.location.reload();
    };

    return (
    <div className="p-8 max-w-2xl mx-auto w-full animate-in fade-in duration-300">
        <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">{t.settings}</h2>
        
        <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{t.profile}</h3>
                <div className="flex items-center gap-4">
                     <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden shrink-0">
                        {user.avatar_url ? <img src={user.avatar_url} alt="profile" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><User size={32}/></div>}
                     </div>
                     <div className="flex-1 min-w-0">
                         <h4 className="text-lg font-bold text-gray-900 dark:text-white truncate">{user.username}</h4>
                         <p className="text-sm text-gray-500 dark:text-gray-400">Online • Kaizen Member</p>
                     </div>
                     <button onClick={handleSignOut} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Sign Out">
                        <LogOut size={20} />
                     </button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{t.preferences}</h3>
                
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                                <Globe size={20} />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">{t.language}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{t.languageDesc}</p>
                            </div>
                        </div>
                        <select 
                            value={language}
                            onChange={(e) => setLanguage(e.target.value as Language)}
                            className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none"
                        >
                            <option value="en">English</option>
                            <option value="ja">日本語 (Japanese)</option>
                            <option value="zh">中文 (Chinese)</option>
                            <option value="tet">Tetum (Timorese)</option>
                        </select>
                    </div>

                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg">
                                <Moon size={20} />
                            </div>
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">{t.darkMode}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{t.darkModeDesc}</p>
                            </div>
                        </div>
                         <button 
                            className={`relative w-11 h-6 rounded-full transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}
                            onClick={() => setDarkMode(!darkMode)}
                         >
                            <div className={`absolute top-[2px] left-[2px] bg-white rounded-full h-5 w-5 transition-transform transform ${darkMode ? 'translate-x-full' : ''}`}></div>
                        </button>
                    </div>
                </div>
            </div>

             <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                <div className="flex items-start gap-3">
                    <Shield className="text-indigo-600 dark:text-indigo-400 mt-1 shrink-0" size={20} />
                    <div>
                        <h4 className="font-bold text-indigo-900 dark:text-indigo-300">Kaizen Teams Cup Edition</h4>
                        <p className="text-sm text-indigo-700 dark:text-indigo-400 mt-1">
                            Architected by <span className="font-semibold">Daniel Dionson</span> for Tsuneishi.
                            <br/>Version 2.1.0 (Stable)
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
};