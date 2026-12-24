import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  LayoutDashboard, 
  Search, 
  ArrowRight,
  TrendingUp as TrendingIcon 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  Cell
} from 'recharts';
import { AnalysisResult } from '@/src/types';

interface MarketFitViewProps {
  result: AnalysisResult | null;
  onNavigateToAnalyzer: () => void;
  darkMode: boolean;
}

export function MarketFitView({ 
  result, 
  onNavigateToAnalyzer,
  darkMode
}: MarketFitViewProps) {
  if (!result || !result.marketFit) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8"
      >
        <div className="relative">
           <motion.div 
             animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
             transition={{ duration: 4, repeat: Infinity }}
             className="w-32 h-32 bg-blue-500 rounded-full blur-[40px] absolute inset-0"
           />
           <div className="w-20 h-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl flex items-center justify-center text-blue-600 relative z-10 transition-transform hover:scale-110">
             <BarChart3 className="w-10 h-10" />
           </div>
        </div>
        <div className="space-y-3 max-w-sm">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">Insight Engine Offline</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">Initialize an audit to visualize strategic market demand and industry relevance mappings.</p>
        </div>
        <button 
          onClick={onNavigateToAnalyzer}
          className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-md active:scale-95"
        >
          Initialize Analysis
        </button>
      </motion.div>
    );
  }

  const { jobDemand, industryRelevance, careerPaths, skillGap } = result.marketFit;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12"
    >
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-8">
          <div className="space-y-2">
             <div className="flex items-center gap-3">
                <TrendingIcon className="w-5 h-5 text-indigo-500" />
                <h3 className="text-[11px] font-black uppercase tracking-[5px] text-slate-400 italic">Market Intelligence</h3>
             </div>
             <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight italic font-display">Sector Alignment Mapping</h2>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aggregate Confidence</p>
                <div className="flex items-center justify-end gap-2 text-xl font-black italic text-emerald-500">
                   <Target className="w-4 h-4" /> 92.4%
                </div>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
             <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Industry Relevancy Matrix</h4>
                <div className="space-y-6">
                  {industryRelevance.map((ir, i) => (
                    <div key={i} className="space-y-3 group">
                       <div className="flex justify-between items-end">
                          <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight italic group-hover:text-indigo-600 transition-colors">{ir.industry}</span>
                          <span className="text-[10px] font-black text-indigo-600 italic uppercase">{ir.score}% Optimal</span>
                       </div>
                       <div className="h-2 w-full bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${ir.score}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full group-hover:scale-y-110 transition-transform origin-left shadow-[0_0_15px_-3px_rgba(79,70,229,0.4)]"
                          />
                       </div>
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-slate-900 dark:bg-slate-950 rounded-[2.5rem] p-10 text-white space-y-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                   <LayoutDashboard className="w-32 h-32" />
                </div>
                <h4 className="text-[11px] font-black uppercase tracking-widest text-white/40 border-b border-white/5 pb-4">Emerging Career Vectors</h4>
                <div className="grid grid-cols-1 gap-6">
                   {careerPaths.map((path, i) => (
                     <div key={i} className="p-6 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/5 transition-colors relative z-10">
                       <div className="flex justify-between items-start mb-3">
                          <h5 className="text-xl font-black italic tracking-tight font-display">{path.title}</h5>
                          <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase italic">
                             <Target className="w-3 h-3" /> {path.alignment}% Fit
                          </div>
                       </div>
                       <p className="text-[11px] text-white/40 leading-relaxed font-bold uppercase tracking-widest">{path.description}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>

          <div className="space-y-8">
             <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                   <BarChart3 className="w-4 h-4 text-indigo-500" /> Relative Skill Demand
                </h4>
                <div className="h-64 w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={jobDemand}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                        <XAxis dataKey="skill" hide />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ 
                            borderRadius: '16px', 
                            border: 'none', 
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                            fontSize: '10px',
                            fontWeight: 'bold',
                            letterSpacing: '0.05em',
                            backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                            color: darkMode ? '#f8fafc' : '#0f172a'
                          }}
                        />
                        <Bar dataKey="demandLevel" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                      </BarChart>
                   </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   {jobDemand.slice(0, 4).map((d, i) => (
                     <div key={i} className="flex flex-col gap-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{d.skill}</span>
                        <span className="text-xs font-black text-slate-900 dark:text-white italic">{d.trend} Trend</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                   <Search className="w-4 h-4 text-rose-500" /> Competency Gap Matrix
                </h4>
                <div className="space-y-6">
                   {skillGap.map((gap, i) => (
                     <div key={i} className="space-y-4 group">
                        <p className="text-[10px] font-black text-slate-600 dark:text-white/60 uppercase tracking-widest italic">{gap.skill}</p>
                        <div className="flex items-center gap-4">
                           <div className="h-2 flex-1 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden relative">
                              <div className="absolute inset-y-0 left-0 bg-slate-200 dark:bg-slate-700 rounded-full" style={{ width: `${gap.required}%` }}></div>
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${gap.current}%` }}
                                transition={{ duration: 1.2, delay: i * 0.1 }}
                                className="absolute inset-y-0 left-0 bg-rose-500 rounded-full z-10 shadow-[0_0_10px_rgba(244,63,94,0.3)]"
                              />
                           </div>
                           <span className="text-[10px] font-black text-rose-600 italic whitespace-nowrap">-{gap.required - gap.current}% Gap</span>
                        </div>
                     </div>
                   ))}
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                   <button 
                    onClick={onNavigateToAnalyzer}
                    className="w-full h-14 bg-slate-900 dark:bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active:scale-95 group"
                   >
                     Initiate Gap Closure
                     <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
             </div>
          </div>
       </div>
    </motion.div>
  );
}
