import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { COMPANY_DATA } from '@/src/constants/mockData';

export function CompanyCenter() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {COMPANY_DATA.map((company, idx) => (
        <motion.div 
          key={company.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          whileHover={{ y: -8 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all relative overflow-hidden group"
        >
           <div className={`absolute top-0 right-0 w-32 h-32 ${company.color} opacity-[0.03] group-hover:opacity-10 blur-3xl -mr-16 -mt-16 transition-opacity`}></div>
           
           <div className="flex flex-col h-full gap-8">
              <div className="flex justify-between items-start">
                 <div className={`w-14 h-14 ${company.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white/20`}>
                   {company.logo}
                 </div>
                 <div className="flex flex-col items-end gap-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{company.industry}</span>
                    <div className="px-3 py-1 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full text-[8px] font-black uppercase tracking-widest border border-blue-100 dark:border-blue-900/50 italic">
                      {company.matchPercentage}% Alignment
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight italic font-display">{company.name}</h4>
                 <p className="text-[12px] text-slate-500 dark:text-slate-400 font-bold leading-relaxed italic border-l-4 border-slate-100 dark:border-slate-800 pl-4">
                    {company.whyRecommended}
                 </p>
              </div>

              <button 
                onClick={() => window.open(company.link, '_blank')}
                className={`w-full mt-auto py-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3 group/btn`}
              >
                Infiltrate Nodes
                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
           </div>
        </motion.div>
      ))}
    </div>
  );
}
