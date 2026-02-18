
import React, { useState, useEffect, useRef } from 'react';
import { VerificationResult, AppState, User, VerificationStatus } from './types';
import Dashboard from './components/Dashboard';
import VerificationUpload from './components/VerificationUpload';
import VerificationResultComponent from './components/VerificationResult';
import Auth from './components/Auth';
import { 
  Fingerprint, 
  LayoutDashboard, 
  History, 
  Heart, 
  Settings, 
  HelpCircle, 
  LogOut,
  ChevronDown,
  Sun,
  Moon,
  Sparkles,
  BookOpen
} from 'lucide-react';

type Theme = 'light' | 'dark' | 'night' | 'reading';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    user: null,
    history: [],
    favorites: [],
  });
  const [currentView, setCurrentView] = useState('upload');
  const [theme, setTheme] = useState<Theme>('light');
  const [selectedResult, setSelectedResult] = useState<VerificationResult | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('certify_ai_session');
    const savedFavorites = localStorage.getItem('certify_ai_favorites');
    const savedHistory = localStorage.getItem('certify_ai_history');
    
    setState(prev => ({
      ...prev,
      user: savedUser ? JSON.parse(savedUser) : null,
      favorites: savedFavorites ? JSON.parse(savedFavorites) : [],
      history: savedHistory ? JSON.parse(savedHistory) : [],
    }));
  }, []);

  useEffect(() => {
    localStorage.setItem('certify_ai_favorites', JSON.stringify(state.favorites));
    localStorage.setItem('certify_ai_history', JSON.stringify(state.history));
  }, [state.favorites, state.history]);

  const handleLogin = (userData: User) => {
    localStorage.setItem('certify_ai_session', JSON.stringify(userData));
    setState(prev => ({ ...prev, user: userData }));
  };

  const handleLogout = () => {
    localStorage.removeItem('certify_ai_session');
    setState(prev => ({ ...prev, user: null }));
    setCurrentView('upload');
  };

  const navigateTo = (view: string) => {
    setCurrentView(view);
    setIsMenuOpen(false);
  };

  const themeClasses = {
    light: "bg-white text-slate-900",
    dark: "bg-slate-900 text-slate-100",
    night: "bg-black text-[#d4d4d4]",
    reading: "bg-[#f4ecd8] text-[#5b4636]"
  };

  if (!state.user) return <Auth onLogin={handleLogin} />;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${themeClasses[theme]}`}>
      <nav className="h-20 border-b border-current/5 px-10 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
        <div className="flex items-center space-x-10">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => navigateTo('upload')}>
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Fingerprint className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg font-black tracking-tighter uppercase">certifyAI</h1>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {['upload', 'dashboard', 'history', 'favorites'].map(id => (
              <button key={id} onClick={() => navigateTo(id)} className={`text-[10px] font-black uppercase tracking-widest ${currentView === id ? 'opacity-100' : 'opacity-40'}`}>
                {id}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center p-1 rounded-full border border-current/10">
            {(['light', 'dark', 'night', 'reading'] as Theme[]).map(t => (
              <button key={t} onClick={() => setTheme(t)} className={`p-2 rounded-full transition-all ${theme === t ? 'bg-black text-white' : 'opacity-40'}`}>
                {t === 'light' ? <Sun size={14} /> : t === 'dark' ? <Moon size={14} /> : t === 'night' ? <Sparkles size={14} /> : <BookOpen size={14} />}
              </button>
            ))}
          </div>
          <button onClick={handleLogout} className="px-5 py-2.5 bg-rose-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:opacity-80">
            Sign Out
          </button>
        </div>
      </nav>
      
      <main className="flex-1 p-10 max-w-7xl mx-auto w-full">
        {currentView === 'result' && selectedResult ? (
          <VerificationResultComponent result={selectedResult} onBack={() => setCurrentView('upload')} theme={theme} />
        ) : currentView === 'dashboard' ? (
          <Dashboard history={state.history} onNavigate={navigateTo} theme={theme} />
        ) : currentView === 'upload' ? (
          <VerificationUpload onVerificationComplete={(res) => {
            setState(p => ({...p, history: [res, ...p.history]}));
            setSelectedResult(res);
            setCurrentView('result');
          }} theme={theme} />
        ) : (
          <div className="text-center py-40 opacity-20">
            <Fingerprint size={80} className="mx-auto mb-6" />
            <p className="font-black uppercase tracking-widest">Protocol Offline</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
