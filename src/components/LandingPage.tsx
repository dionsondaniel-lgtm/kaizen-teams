import React, { useState, useEffect } from 'react';
import { 
    Globe, ChevronDown, CheckCircle2, 
    ShieldAlert, Loader2, X, 
    ShieldCheck, Wifi, Video, Monitor,
    Laptop, UserCheck, User, Mail, Lock, Fingerprint, Layers, Mic, Building2
} from 'lucide-react';
import { translations, Language } from '../translations';

interface LandingPageProps {
  authError: string | null;
  currentLang: Language;
  setLanguage: (lang: Language) => void;
  onManualLogin: (id: string, name: string, avatar?: string) => void;
  onGuestLogin: () => void;
}

// --- LOAD CONFIG FROM ENV ---
const ALLOWED_DOMAIN = import.meta.env.VITE_ALLOWED_DOMAIN || 'tsuneishi.com';

// Construct the "Detected" profiles dynamically from ENV
const DETECTED_PROFILES = [
  { 
      id: import.meta.env.VITE_DEMO_USER_1_ID,
      name: import.meta.env.VITE_DEMO_USER_1_NAME, 
      email: import.meta.env.VITE_DEMO_USER_1_EMAIL, 
      role: 'System Architect',
      source: 'Chrome Profile 1',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${import.meta.env.VITE_DEMO_USER_1_NAME}&backgroundColor=c0aede`,
      type: 'gmail'
  },
  { 
      id: import.meta.env.VITE_DEMO_USER_2_ID,
      name: import.meta.env.VITE_DEMO_USER_2_NAME, 
      email: import.meta.env.VITE_DEMO_USER_2_EMAIL, 
      role: 'Authorized User',
      source: 'System Registry',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${import.meta.env.VITE_DEMO_USER_2_NAME}&backgroundColor=ffdfbf`,
      type: 'gmail'
  },
  { 
      // This is the Generic "Auto-Detected" Corporate Profile
      id: 'corp-sso-login', 
      name: 'Tsuneishi Employee', 
      email: `@${ALLOWED_DOMAIN}`, 
      role: 'Domain Account',
      source: 'Active Directory (Azure)',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=TS&backgroundColor=0078D4',
      type: 'outlook' 
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({ currentLang, setLanguage, onManualLogin, onGuestLogin }) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authStage, setAuthStage] = useState<'idle' | 'detecting' | 'selection' | 'scanning' | 'success'>('detecting');
  const [scanLog, setScanLog] = useState<string[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const t = translations[currentLang];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;
    setMousePosition({ x, y });
  };

  const getLangName = (l: Language) => {
    switch(l) {
        case 'en': return 'English';
        case 'ja': return '日本語';
        case 'zh': return '中文';
        case 'tet': return 'Tetum';
        default: return 'English';
    }
  }

  const startAuthProcess = () => {
    setAuthStage('detecting');
    setScanLog([]);
    setShowAuthModal(true);
    // Simulate finding the users on the hard drive
    setTimeout(() => setAuthStage('selection'), 2500);
  };

  const addToLog = (msg: string) => {
    setScanLog(prev => [...prev, msg]);
  };

  const handleVerifyProfile = async (profile: typeof DETECTED_PROFILES[0]) => {
    // If it's the Corporate/Outlook button, we redirect to Azure real login
    if (profile.type === 'outlook') {
        // Trigger the Guest Login/Azure flow logic you might have in App.tsx 
        // OR simply simulate the entry if this is just a demo app without real Azure keys
        onGuestLogin(); // Using guest login hook to simulate Azure entry for now
        return; 
    }

    setAuthStage('scanning');
    setScanLog([]);

    const steps = [
        `Target Identity: ${profile.email}`,
        `Role Verification: ${profile.role}`,
        "Handshaking with Tsuneishi Global Directory...",
        "Validating Cryptographic Token...",
        "Device Fingerprint Match: 100%"
    ];

    for (const step of steps) {
        addToLog(step);
        await new Promise(r => setTimeout(r, 700));
    }

    addToLog("ACCESS GRANTED. Establishing Session...");
    setAuthStage('success');
    
    setTimeout(() => {
        onManualLogin(profile.id, profile.name, profile.avatar);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-[#1d1d1f] flex flex-col selection:bg-indigo-100 overflow-x-hidden relative">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute -top-[10%] -right-[5%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-indigo-200/30 to-purple-200/30 blur-[100px] animate-pulse"></div>
         <div className="absolute top-[30%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-blue-200/30 to-teal-200/30 blur-[100px] animate-pulse delay-700"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-white/70 backdrop-blur-xl border-b border-gray-100/50 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/20 flex items-center justify-center text-white font-bold text-lg">K</div>
            <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-gray-900 leading-none">Kaizen Teams</span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-indigo-600">Cup Edition</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
            <div className="relative">
                <button onClick={() => setLangMenuOpen(!langMenuOpen)} className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors py-2">
                    <Globe size={16} /><span>{getLangName(currentLang)}</span><ChevronDown size={12} />
                </button>
                {langMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-32 bg-white border border-gray-100 rounded-xl shadow-xl py-2 flex flex-col z-50 animate-in fade-in zoom-in-95">
                        {(['en', 'ja', 'zh', 'tet'] as Language[]).map((lang) => (
                            <button key={lang} onClick={() => { setLanguage(lang); setLangMenuOpen(false); }} className="px-4 py-2 text-left hover:bg-gray-50 text-gray-600">
                                {getLangName(lang)}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="h-6 w-px bg-gray-200 mx-2"></div>
            <button onClick={startAuthProcess} className="px-6 py-2.5 bg-[#0078D4] text-white rounded-full hover:bg-[#005a9e] transition-all shadow-lg shadow-[#0078D4]/20 active:scale-95 font-semibold flex items-center gap-2">
                <Lock size={16} />
                <span>{t.navLogin}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-24 pb-12 lg:pt-48 lg:pb-32 px-6 relative z-10 min-h-[calc(100vh-80px)] justify-center lg:justify-start">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <div className="space-y-8 text-center lg:text-left z-20 flex flex-col items-center lg:items-start">
            
            {/* Mobile-Only Visual */}
            <div className="lg:hidden w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4 shadow-lg shadow-indigo-500/20 animate-bounce-slow">
                <Layers size={40} />
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-gray-900">
              {t.heroTitle} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">
                {t.heroTitleSpan}
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-500 leading-relaxed max-w-lg font-light">
              {t.heroDesc}
            </p>

            <div className="w-full flex flex-col sm:flex-row gap-4 pt-4 max-w-md">
              <button 
                onClick={startAuthProcess} 
                className="flex-1 px-6 py-4 bg-[#0078D4] text-white rounded-2xl font-medium transition-all hover:bg-[#005a9e] shadow-xl hover:shadow-[#0078D4]/30 hover:-translate-y-1 flex items-center justify-center gap-3 group active:scale-95"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Continue with Outlook</span>
              </button>
              
              <button 
                onClick={startAuthProcess}
                className="flex-1 px-6 py-4 bg-white text-gray-700 border border-gray-200 rounded-2xl font-medium transition-all hover:bg-gray-50 hover:border-gray-300 hover:shadow-lg flex items-center justify-center gap-3 group active:scale-95"
              >
                 <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                <span>{t.loginGoogle}</span>
              </button>
            </div>
            
            <div className="flex items-center gap-2 mt-6 opacity-70">
                <ShieldCheck size={14} className="text-emerald-600"/>
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Authorized TSUNEISHI Devices Only</span>
            </div>
          </div>

          {/* Right 3D Card (Hidden on Mobile) */}
          <div className="hidden lg:block perspective-1000 z-20" onMouseMove={handleMouseMove} onMouseLeave={() => setMousePosition({x:0,y:0})}>
              <div 
                className="relative w-full aspect-[4/3] bg-white rounded-3xl shadow-2xl border border-white/50 transition-transform duration-200 ease-out transform-style-3d group"
                style={{ transform: `rotateY(${mousePosition.x}deg) rotateX(${mousePosition.y * -1}deg)` }}
              >
                  <div className="absolute -right-12 -top-12 w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg animate-bounce delay-700 z-30 flex items-center justify-center"><Video className="text-white w-10 h-10" /></div>
                  <div className="absolute -left-8 -bottom-8 w-20 h-20 bg-white rounded-2xl shadow-xl animate-bounce delay-100 z-30 flex items-center justify-center border border-gray-100"><Mic className="text-indigo-600 w-8 h-8" /></div>
                  <div className="absolute inset-2 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 flex flex-col">
                      <div className="h-12 bg-white border-b border-gray-100 flex items-center px-4 justify-between">
                          <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400"></div><div className="w-3 h-3 rounded-full bg-amber-400"></div><div className="w-3 h-3 rounded-full bg-green-400"></div></div>
                          <div className="h-2 w-20 bg-gray-100 rounded-full"></div>
                      </div>
                      <div className="flex-1 p-4 grid grid-cols-2 gap-4">
                           <div className="bg-gray-200 rounded-xl relative overflow-hidden group-hover:bg-gray-300 transition-colors">
                               <div className="absolute inset-0 flex items-center justify-center"><User className="text-gray-400 w-12 h-12" /></div>
                               <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 rounded-md text-[10px] text-white backdrop-blur-md">Daniel</div>
                           </div>
                           <div className="bg-indigo-100 rounded-xl relative overflow-hidden">
                               <div className="absolute inset-0 flex items-center justify-center"><div className="w-16 h-16 bg-indigo-200 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xl">JD</div></div>
                               <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/50 rounded-md text-[10px] text-white backdrop-blur-md">Jane</div>
                           </div>
                      </div>
                      <div className="h-16 bg-white border-t border-gray-100 flex items-center justify-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><Mic size={18}/></div>
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><Video size={18}/></div>
                          <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg shadow-red-500/30"><Monitor size={18}/></div>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </main>

      {/* --- AUTH GATEWAY MODAL (The Scanner) --- */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] bg-[#1c1c1e]/80 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative overflow-hidden border border-gray-100">
                <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all z-10"><X size={20}/></button>
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-[gradient-x_2s_linear_infinite]"></div>

                {/* STAGE 1: DETECTING (Simulation of scanning the PC) */}
                {authStage === 'detecting' && (
                    <div className="py-12 flex flex-col items-center justify-center text-center animate-in zoom-in-95">
                        <div className="relative w-20 h-20 mb-6">
                             <Laptop size={80} className="text-gray-200" />
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"><Loader2 size={30} className="text-indigo-600 animate-spin" /></div>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">System Scan Initiated...</h3>
                        <p className="text-sm text-gray-500 mt-2">Checking local environment for authorized Tsuneishi keys.</p>
                        <div className="mt-4 flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce delay-100"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce delay-200"></div>
                        </div>
                    </div>
                )}

                {/* STAGE 2: SELECTION (The Dropdown / List) */}
                {authStage === 'selection' && (
                    <div className="animate-in slide-in-from-bottom-5 duration-300">
                         <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600"><UserCheck size={24} /></div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Identities Detected</h2>
                                <p className="text-xs text-gray-500">3 Verified Profiles Found on this Device</p>
                            </div>
                        </div>

                        <div className="space-y-3 mb-4">
                            {DETECTED_PROFILES.map((profile, i) => (
                                <button key={i} onClick={() => handleVerifyProfile(profile)} className="w-full flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all group text-left">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-gray-600 font-bold shadow-inner overflow-hidden border-2 border-white">
                                        <img src={profile.avatar} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="font-bold text-gray-900 truncate">{profile.name}</div>
                                        <div className="text-xs text-gray-500 truncate">{profile.email}</div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <div className="text-[10px] px-2 py-0.5 bg-gray-100 rounded text-gray-500 group-hover:bg-white group-hover:text-indigo-600 transition-colors">{profile.source}</div>
                                        {profile.type === 'outlook' ? <Building2 size={12} className="text-indigo-500"/> : <Lock size={12} className="text-indigo-500"/>}
                                    </div>
                                </button>
                            ))}
                        </div>
                        
                        <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg flex gap-3 items-start">
                            <Fingerprint className="text-amber-500 shrink-0 mt-0.5" size={16} />
                            <p className="text-[10px] text-amber-700 leading-relaxed">
                                <strong>SECURITY NOTICE:</strong> Manual entry is disabled. If your profile is not listed above, this device is not authorized for Kaizen Teams access. Contact IT Support.
                            </p>
                        </div>
                    </div>
                )}

                {/* STAGE 3: SCANNING (The Hacker Matrix Effect) */}
                {authStage === 'scanning' && (
                    <div className="py-8 animate-in fade-in duration-300">
                        <div className="relative w-24 h-24 mx-auto mb-8">
                            <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
                            <div className="absolute inset-4 border-4 border-purple-500/30 rounded-full border-b-transparent animate-[spin_1.5s_linear_infinite_reverse]"></div>
                            <div className="absolute inset-0 flex items-center justify-center"><Wifi size={32} className="text-indigo-600 animate-pulse" /></div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 text-center mb-6">Verifying Credentials...</h3>
                        <div className="bg-black/5 rounded-xl p-4 font-mono text-[10px] space-y-2.5 border border-black/5 h-40 overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10 pointer-events-none"></div>
                            {scanLog.map((log, i) => (
                                <div key={i} className="flex items-center gap-2 text-gray-700 animate-slide-up">
                                    <CheckCircle2 size={10} className="text-emerald-600 shrink-0" />
                                    <span>{log}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* STAGE 4: SUCCESS */}
                {authStage === 'success' && (
                    <div className="text-center py-6 animate-in zoom-in-95 duration-300">
                         <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-6 shadow-lg shadow-emerald-100 ring-8 ring-emerald-50/50"><ShieldCheck size={48} /></div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Authorized</h2>
                        <p className="text-gray-500 mb-8 text-sm">Welcome back, Agent.<br/>Redirecting to secure environment...</p>
                        <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden"><div className="h-full bg-emerald-500 animate-[width_1.5s_ease-in-out_forwards]" style={{width: '0%'}}></div></div>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};