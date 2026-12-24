import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Target, Sparkles } from 'lucide-react';
import { AnalysisResult } from '@/src/types';
import { SectionHeading } from '@/src/components/ui/SectionHeading';
import { EmptyState } from '@/src/components/ui/EmptyState';

interface CareerRecommendationsProps {
  result: AnalysisResult | null;
}

export function CareerRecommendations({ result }: CareerRecommendationsProps) {
  if (!result) return <EmptyState />;

  return (
    <div className="p-8 lg:p-12 space-y-12 lg:space-y-16 max-w-7xl mx-auto">
       <SectionHeading title="Strategic Market Fit" badge="Sector Alignment" icon={Target} />
       
       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 rounded-[2.5rem] shadow-sm">
             <div className="flex items-center gap-4 border-b border-slate-50 dark:border-slate-800 pb-6">
                <div className="w-10 h-10 bg-blue-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="text-[12px] font-black uppercase tracking-[5px] text-slate-400 italic">Industry Resilience</h3>
             </div>
             
             <div className="space-y-8 mt-4">
                {result.marketFit?.industryRelevance.map((ir, i) => (
                  <div key={i} className="space-y-4 group">
                     <div className="flex justify-between items-end">
                        <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight italic">{ir.industry}</span>
                        <span className="text-[10px] font-black text-blue-600 italic uppercase">{ir.score}% Fit</span>
                     </div>
                     <div className="h-1.5 w-full bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${ir.score}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full bg-blue-600 rounded-full group-hover:scale-y-110 transition-transform origin-left"
                        />
                     </div>
                  </div>
                ))}
             </div>
          </div>

          <div className="space-y-8 bg-slate-900 dark:bg-slate-950 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-5">
                <Target className="w-32 h-32" />
             </div>
             
             <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-blue-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-[12px] font-black uppercase tracking-[5px] text-white/40 italic">Sector Blueprints</h3>
             </div>

             <div className="space-y-8 mt-4">
                {result.marketFit?.careerPaths.map((path, i) => (
                  <div key={i} className="p-6 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/5 transition-colors group">
                    <div className="flex justify-between items-start mb-3">
                       <h4 className="text-xl font-black italic tracking-tight font-display">{path.title}</h4>
                       <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{path.alignment}% Fit</span>
                    </div>
                    <p className="text-[11px] text-white/50 leading-relaxed font-bold uppercase tracking-widest">{path.description}</p>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
}
