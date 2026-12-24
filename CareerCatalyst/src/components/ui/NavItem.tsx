import React from 'react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
        active 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
          : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <span className={`transition-transform duration-300 ${active ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'}`}>
        {icon}
      </span>
      <span className="text-[11px] font-black uppercase tracking-widest leading-none">
        {label}
      </span>
      {active && (
         <div className="absolute left-0 w-1 h-5 bg-white/40 rounded-r-full"></div>
      )}
    </button>
  );
}
