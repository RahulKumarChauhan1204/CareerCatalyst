import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Sun, 
  Moon, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Zap, 
  AlertCircle, 
  ChevronRight 
} from 'lucide-react';
import { Footer } from '@/src/components/ui';

interface LandingPageProps {
  onSignIn: (email: string, pass: string) => boolean;
  onSignUp: (email: string, pass: string) => void;
  notification: string | null;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
}

export function LandingPage({ 
  onSignIn, 
  onSignUp, 
  notification,
  darkMode,
  setDarkMode
}: LandingPageProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (!email || !password) {
      setLocalError("Please fill in all fields.");
      return;
    }

    if (authMode === 'login') {
      const success = onSignIn(email, password);
      if (!success) {
        setLocalError("Invalid credentials. Please check your email and password.");
      }
    } else {
      try {
        onSignUp(email, password);
      } catch (err: any) {
        setLocalError(err.message || "Failed to create account.");
      }
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950' : 'bg-slate-50'} flex flex-col items-center relative overflow-hidden font-sans transition-colors duration-500 w-full`}>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50/50 dark:from-blue-900/10 to-transparent -z-10"></div>

      {/* Landing Navbar */}
      <nav className="w-full h-24 flex items-center justify-between px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Target className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Career <span className="text-blue-600">Catalyst</span>
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Intelligence', 'Pricing', 'Docs'].map(item => (
            <a key={item} href="#" className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors uppercase tracking-widest">{item}</a>
          ))}
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-12 h-6 flex items-center bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 rounded-full p-1 cursor-pointer transition-all duration-500 group overflow-hidden"
            aria-label="Toggle theme"
          >
            <div className="flex justify-between items-center w-full px-1 z-0">
              <Sun className={`w-2.5 h-2.5 transition-all duration-300 ${!darkMode ? 'text-amber-500' : 'text-slate-600 opacity-20'}`} />
              <Moon className={`w-2.5 h-2.5 transition-all duration-300 ${darkMode ? 'text-blue-400' : 'text-slate-400 opacity-20'}`} />
            </div>
            <motion.div 
              className="absolute left-1 w-4 h-4 bg-white dark:bg-slate-100 rounded-full shadow-sm z-10"
              animate={{ x: darkMode ? 24 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
            />
          </button>

          <button 
            onClick={() => setAuthMode('login')}
            className="px-6 py-3 bg-slate-900 dark:bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg hover:bg-slate-800 dark:hover:bg-blue-700 transition-all"
          >
            Access Terminal
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 py-20 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg border border-blue-100 dark:border-blue-800/50 font-bold uppercase tracking-widest text-[10px]">
              <Sparkles className="w-3 h-3" />
              <span>v4.0 AI Logic Engine</span>
            </div>
            <h2 className="text-6xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tighter leading-tight">
              Strategic Career <br />
              <span className="text-blue-600">Intelligence.</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-md leading-relaxed">
              Automated profile auditing, technical gap analysis, and market-fit mapping for the next generation of professional talent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
             <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                   <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                     <CheckCircle2 className="w-5 h-5" />
                   </div>
                   <span className="text-xs font-bold uppercase tracking-wider">Semantic Analysis</span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium pl-11 uppercase leading-tight">99.8% accuracy with advanced context-aware auditing models</p>
             </div>
             <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                   <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                     <TrendingUp className="w-5 h-5" />
                   </div>
                   <span className="text-xs font-bold uppercase tracking-wider">Market Mapping</span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium pl-11 uppercase leading-tight">Instant global demand assessment and strategic trend-matching</p>
             </div>
          </div>
        </motion.div>

        {/* Auth Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
           <div className="absolute inset-0 bg-blue-400/10 blur-[120px] -z-10 rounded-full"></div>
           <div className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                 <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-200 dark:text-slate-700">
                    <Zap className="w-6 h-6" />
                 </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {authMode === 'login' ? 'Auth Hub' : 'Register Profile'}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed uppercase tracking-tighter">
                    {authMode === 'login' 
                      ? 'Re-enter your secure session to access your workspace.'
                      : 'Deploy your professional profile to the Catalyst environment.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 ml-2">Identity Email</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="reccruiter@catalyst.ai"
                      className="w-full h-14 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 text-sm font-medium focus:bg-white dark:focus:bg-slate-800 focus:border-blue-500 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 ml-2">Secure Cipher Key</label>
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-14 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 text-sm font-medium focus:bg-white dark:focus:bg-slate-800 focus:border-blue-500 transition-all outline-none"
                    />
                  </div>

                  {localError && (
                    <div className="flex items-center gap-2 p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl text-rose-600 dark:text-rose-400 text-[10px] font-bold uppercase tracking-widest">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{localError}</span>
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="w-full h-16 bg-blue-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-blue-700 transition-all shadow-md mt-6"
                  >
                    {authMode === 'login' ? 'Establish Link' : 'Commit Registration'}
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
                
                <div className="text-center pt-2">
                   <button 
                    onClick={() => {
                      setAuthMode(authMode === 'login' ? 'signup' : 'login');
                      setLocalError(null);
                    }}
                    className="text-[10px] text-slate-400 hover:text-blue-600 font-bold uppercase tracking-widest transition-colors border-b border-dashed border-slate-200 dark:border-slate-800 hover:border-blue-300 pb-1"
                   >
                     {authMode === 'login' ? "Access Registry?" : "Return to Log-in?"}
                   </button>
                </div>
              </div>
           </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
