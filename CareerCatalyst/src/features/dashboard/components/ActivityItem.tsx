import React from 'react';
import { Briefcase, Sparkles, ArrowRight } from 'lucide-react';

interface ActivityItemProps {
  title: string;
  time: string;
  type: string;
}

export const ActivityItem = ({ title, time, type }: ActivityItemProps) => (
  <div className="flex items-center gap-4 py-5 group/item border-b border-slate-50 dark:border-slate-800 last:border-0">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${type === 'applied' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-600'} transition-transform group-hover/item:scale-110`}>
       {type === 'applied' ? <Briefcase className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
    </div>
    <div className="flex-1">
      <p className="text-sm font-bold text-slate-900 dark:text-white tracking-tight leading-tight">{title}</p>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">{time}</p>
    </div>
    <ArrowRight className="w-4 h-4 text-slate-300 group-hover/item:text-blue-500 group-hover/item:translate-x-1 transition-all" />
  </div>
);
