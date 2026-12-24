import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  badge: string;
  icon: LucideIcon;
}

export const SectionHeading = ({ title, badge, icon: Icon }: SectionHeadingProps) => (
  <div className="flex flex-col gap-4 mb-16 lg:mb-20">
    <div className="inline-flex items-center gap-3 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-xl w-fit border border-indigo-100 dark:border-indigo-800/50">
      <Icon className="w-4 h-4" />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">{badge}</span>
    </div>
    <h2 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter italic font-display">{title}</h2>
  </div>
);
