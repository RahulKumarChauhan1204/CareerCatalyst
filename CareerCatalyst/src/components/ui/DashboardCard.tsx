import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Footer } from './Footer';

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtext: string;
  icon: LucideIcon;
  color: string;
}

export const DashboardCard = ({ title, value, subtext, icon: Icon, color }: DashboardCardProps) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm card-shadow group transition-all hover:border-blue-500/50"
  >
    <div className="flex justify-between items-start mb-6">
       <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${color.includes('indigo') ? 'bg-blue-600' : color.includes('emerald') ? 'bg-blue-500' : color}`}>
          <Icon className="w-6 h-6" />
       </div>
       <div className="text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">{value}</p>
       </div>
    </div>
    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-t border-slate-100 dark:border-slate-800 pt-4">{subtext}</p>
  </motion.div>
);
