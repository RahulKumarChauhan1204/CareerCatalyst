import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center space-y-12">
      <div className="relative">
         <div className="w-24 h-24 border-4 border-indigo-100 dark:border-slate-900 rounded-full"></div>
         <motion.div 
           animate={{ rotate: 360 }}
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
           className="absolute inset-0 w-24 h-24 border-t-4 border-indigo-600 rounded-full"
         />
         <div className="absolute inset-0 flex items-center justify-center">
            <Activity className="w-8 h-8 text-indigo-600 animate-pulse" />
         </div>
      </div>
      <div className="space-y-3 text-center">
        <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight animate-pulse uppercase">AI Synthesis Engine Active</h3>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[10px] italic">Deep Scan In Progress</p>
      </div>
    </div>
  );
}
