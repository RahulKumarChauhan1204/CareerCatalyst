import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  User, 
  LayoutDashboard, 
  Plus, 
  FileText, 
  Building2, 
  Briefcase, 
  History, 
  LogOut,
  CheckCircle2
} from 'lucide-react';
import { NavItem } from '@/src/components/ui/NavItem';
import { ViewState, UserAccount } from '@/src/types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  view: ViewState;
  setView: (view: ViewState) => void;
  isNavOpen: boolean;
  setIsNavOpen: (open: boolean) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  currentUser: UserAccount | null;
  handleSignOut: () => void;
  notification: string | null;
}

export function DashboardLayout({
  children,
  view,
  setView,
  isNavOpen,
  setIsNavOpen,
  darkMode,
  setDarkMode,
  currentUser,
  handleSignOut,
  notification
}: DashboardLayoutProps) {
  return (
    <div className={`flex flex-col h-screen ${darkMode ? 'dark bg-slate-950' : 'bg-slate-50'} transition-colors duration-500 overflow-hidden font-sans`}>
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-6 left-1/2 z-[60] bg-slate-900 dark:bg-slate-800 text-white px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Top Navigation Bar */}
      <nav className="h-16 lg:h-20 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 lg:px-10 flex-shrink-0 z-30">
        <div className="flex items-center gap-3 lg:gap-4">
          <button 
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div 
            className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-none relative overflow-hidden group cursor-pointer"
            onClick={() => setView('dashboard')}
          >
            <Target className="w-6 h-6 relative z-10" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none font-display">
              Catalyst <span className="text-blue-600">Enterprise</span>
            </h1>
            <div className="hidden sm:flex items-center gap-2 mt-1">
               <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
               <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Global Intel Mesh v4.0</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 lg:gap-6">
          {/* Enhanced Theme Toggle */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="group relative flex items-center justify-between w-16 h-8 p-1.5 rounded-full bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 transition-all duration-500 hover:ring-2 hover:ring-indigo-400 overflow-hidden shadow-inner"
            aria-label="Toggle theme"
          >
            <Sun className={`w-3.5 h-3.5 z-10 transition-all duration-300 ${!darkMode ? 'text-amber-500' : 'text-slate-500 opacity-20'}`} />
            <Moon className={`w-3.5 h-3.5 z-10 transition-all duration-300 ${darkMode ? 'text-blue-400' : 'text-slate-500 opacity-20'}`} />
            
            <motion.div 
              className="absolute w-6 h-6 bg-white dark:bg-slate-800 rounded-full shadow-lg z-20 flex items-center justify-center border border-slate-200 dark:border-slate-700"
              initial={false}
              animate={{ 
                x: darkMode ? 31 : 0,
              }}
              transition={{ 
                type: "spring", 
                stiffness: 500, 
                damping: 30 
              }}
            >
              {!darkMode ? (
                <Sun className="w-3.5 h-3.5 text-amber-500 fill-amber-100" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-blue-400 fill-blue-900/30" />
              )}
            </motion.div>
          </button>

          <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
             {['analyzer', 'jobs', 'market-fit'].map((v) => (
                <button 
                  key={v}
                  onClick={() => setView(v as ViewState)}
                  className={`px-5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${view === v ? 'bg-white dark:bg-slate-900 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                >
                  {v.replace('-', ' ')}
                </button>
             ))}
          </div>
          
          <div className="hidden md:block h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>
          
          <div className="flex items-center gap-3 lg:gap-4 group cursor-pointer" onClick={() => setView('profile')}>
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-none tracking-tight font-display">{currentUser?.email.split('@')[0]}</p>
              <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-1.5">Authorized Agent</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
              <User className="w-5 h-5" />
            </div>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Sidebar Navigation */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col p-4 transition-transform duration-300 lg:relative lg:translate-x-0
          ${isNavOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex-1 space-y-2 mt-4">
            <NavItem 
              icon={<LayoutDashboard className="w-5 h-5" />} 
              label="Overview" 
              active={view === 'dashboard'} 
              onClick={() => { setView('dashboard'); setIsNavOpen(false); }} 
            />
            <NavItem 
              icon={<Plus className="w-5 h-5" />} 
              label="Analytics" 
              active={view === 'analyzer'} 
              onClick={() => { setView('analyzer'); setIsNavOpen(false); }} 
            />
            <NavItem 
              icon={<FileText className="w-5 h-5" />} 
              label="Builder" 
              active={view === 'builder'} 
              onClick={() => { setView('builder'); setIsNavOpen(false); }} 
            />
            <NavItem 
              icon={<Building2 className="w-5 h-5" />} 
              label="Companies" 
              active={view === 'companies'} 
              onClick={() => { setView('companies'); setIsNavOpen(false); }} 
            />
            <NavItem 
              icon={<Briefcase className="w-5 h-5" />} 
              label="Job Matrix" 
              active={view === 'jobs'} 
              onClick={() => { setView('jobs'); setIsNavOpen(false); }} 
            />
            <NavItem 
              icon={<History className="w-5 h-5" />} 
              label="Audits" 
              active={view === 'history'} 
              onClick={() => { setView('history'); setIsNavOpen(false); }} 
            />
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <NavItem 
              icon={<LogOut className="w-5 h-5" />} 
              label="Sign Out" 
              onClick={handleSignOut} 
            />
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
