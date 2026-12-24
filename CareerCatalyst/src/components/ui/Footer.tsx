import React from 'react';
import { Target } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-900 rounded-lg flex items-center justify-center text-white scale-75">
            <Target className="w-4 h-4" />
          </div>
          <span className="text-sm font-black tracking-tight text-slate-900 dark:text-white">Catalyst Enterprise</span>
        </div>
        
        <div className="flex gap-8">
          {['Privacy', 'Tactics', 'Security', 'Uptime'].map(item => (
            <a key={item} href="#" className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors uppercase tracking-widest">{item}</a>
          ))}
        </div>

        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">© 2026 Core Logic aggregates. All nodes secured.</p>
      </div>
    </footer>
  );
}
