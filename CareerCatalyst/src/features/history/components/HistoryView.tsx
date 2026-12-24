import React from 'react';
import { motion } from 'framer-motion';
import { History, ExternalLink, Trash2 } from 'lucide-react';
import { AnalysisResult, ViewState } from '@/src/types';
import { SectionHeading } from '@/src/components/ui';

interface HistoryViewProps {
  history: AnalysisResult[];
  setResult: (result: AnalysisResult) => void;
  setView: (view: ViewState) => void;
  deleteFromHistory: (id: string) => void;
}

export function HistoryView({ 
  history, 
  setResult, 
  setView, 
  deleteFromHistory 
}: HistoryViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12"
    >
      <SectionHeading title="Audit Archives" badge="Tactical History" icon={History} />
      
      <div className="flex items-center justify-between">
         <div>
           <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Audit Logs</h2>
           <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-tighter">Your persistent analysis vault</p>
         </div>
         <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-black uppercase tracking-widest">
            {history.length} Saved Audits
         </div>
      </div>

      {history.length === 0 ? (
        <div className="py-24 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
          <History className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">No audit logs found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {history.map((item) => (
            <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800/50 transition-all group flex items-center justify-between">
              <div className="flex items-center gap-6">
                 <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center font-bold ${
                   item.matchScore > 75 ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 
                   item.matchScore > 40 ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' : 
                   'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'
                 }`}>
                   <span className="text-sm">{item.matchScore}%</span>
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{item.fileName}</h4>
                    <p className="text-xs font-medium text-slate-400 mt-1">
                      {new Date(item.timestamp).toLocaleDateString()} @ {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                 </div>
              </div>
              <div className="flex items-center gap-2">
                 <button 
                   onClick={() => {
                     setResult(item);
                     setView('analyzer');
                   }}
                   className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all"
                   title="View Analysis"
                 >
                   <ExternalLink className="w-5 h-5" />
                 </button>
                 <button 
                   onClick={() => deleteFromHistory(item.id)}
                   className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-all"
                   title="Delete Audit"
                 >
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
