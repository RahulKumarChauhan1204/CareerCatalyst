import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function EmptyState() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-[60vh] flex flex-col items-center justify-center text-center space-y-8"
    >
      <div className="w-32 h-32 bg-slate-100 dark:bg-slate-900 rounded-[3rem] flex items-center justify-center text-slate-300 dark:text-slate-800 relative">
        <Sparkles className="w-12 h-12" />
        <div className="absolute inset-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2rem] animate-[spin_10s_linear_infinite]"></div>
      </div>
      <div>
        <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight italic">Awaiting Telemetry</h3>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-3 max-w-xs mx-auto leading-relaxed">
          Upload your resume module to begin deep-state analysis and strategic market alignment.
        </p>
      </div>
    </motion.div>
  );
}
