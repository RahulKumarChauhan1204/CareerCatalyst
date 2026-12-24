import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Activity, 
  Bookmark, 
  Target, 
  Sparkles, 
  TrendingUp, 
  Shield, 
  Zap,
  Briefcase 
} from 'lucide-react';
import { SectionHeading, DashboardCard, Footer } from '@/src/components/ui';
import { ActivityItem } from './ActivityItem';
import { ViewState } from '@/src/types';

interface DashboardViewProps {
  onNavigate: (v: ViewState) => void;
  savedCount: number;
  auditCount: number;
  onAuditPreview: () => void;
  darkMode: boolean;
}

export function DashboardView({ 
  onNavigate,
  savedCount,
  auditCount,
  onAuditPreview,
  darkMode
}: DashboardViewProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12"
    >
      <SectionHeading title="Command Center" badge="Operations" icon={LayoutDashboard} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <DashboardCard 
          title="Active Benchmarks" 
          value={auditCount} 
          subtext="+24% Efficiency Spike" 
          icon={Activity} 
          color="bg-indigo-600" 
        />
        <DashboardCard 
          title="Pinned Opportunities" 
          value={savedCount} 
          subtext="Saved Recruitment Nodes" 
          icon={Bookmark} 
          color="bg-amber-500" 
        />
        <DashboardCard 
          title="Market Readiness" 
          value="94%" 
          subtext="Optimal Tactical Fit" 
          icon={Target} 
          color="bg-emerald-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <section className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm card-shadow group">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-blue-500" />
               Critical Intelligence Feed
            </h3>
            <button 
              onClick={onAuditPreview}
              className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-widest transition-all"
            >
              Analyze History
            </button>
          </div>
          
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
             <ActivityItem title="Market Analysis: System Audit" time="2h ago" type="analysis" />
             <ActivityItem title="Application Sent: Blue Horizon" time="5h ago" type="applied" />
             <ActivityItem title="Profile Optimized: Cloud Architect" time="1d ago" type="analysis" />
             <ActivityItem title="Strategy Updated: European Sector" time="2d ago" type="applied" />
          </div>
          
          <button className="w-full mt-8 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
            Stream Full Activity Node
          </button>
        </section>

        <div className="grid grid-cols-1 gap-8">
           <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl p-10 text-white relative overflow-hidden group border border-white/5">
             <div className="relative z-10 space-y-6">
                <h3 className="text-3xl font-black italic tracking-tight font-display">Deep Analysis Engine</h3>
                <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-sm">Use our proprietary AI modules to scan your resume against specific target benchmarks.</p>
                <button 
                  onClick={() => onNavigate('analyzer')}
                  className="px-8 py-3 bg-white text-slate-900 rounded-xl text-[11px] font-bold uppercase tracking-wider hover:bg-slate-100 transition-all shadow-lg active:scale-95"
                >
                  Initiate Scan
                </button>
             </div>
             <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
                <Sparkles className="w-40 h-40" />
             </div>
          </div>

          <div className="bg-blue-600 rounded-3xl p-10 text-white relative overflow-hidden group">
             <div className="relative z-10 space-y-6">
                <h3 className="text-3xl font-black italic tracking-tight font-display">Strategic Builder</h3>
                <p className="text-sm text-white/70 font-medium leading-relaxed max-w-sm">Architect a profile that bypasses ATS verification while maintaining aesthetic dominance.</p>
                <button 
                  onClick={() => onNavigate('builder')}
                  className="px-8 py-3 bg-slate-900 text-white rounded-xl text-[11px] font-bold uppercase tracking-wider hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                >
                  Open Builder
                </button>
             </div>
             <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
                <LayoutDashboard className="w-40 h-40" />
             </div>
          </div>
        </div>
      </div>

      <section className="space-y-10">
        <div className="flex items-center gap-4 px-2">
           <Zap className="w-5 h-5 text-amber-500" />
           <h3 className="text-[14px] font-black uppercase tracking-[5px] text-slate-900 dark:text-white italic">Deployment Roadmaps</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: "Market Fit Mapping", description: "Aligning professional telemetry with global industry benchmarks.", icon: <TrendingUp className="w-6 h-6" />, alignment: 94 },
            { title: "Skill-Gap Synthesis", description: "Identifying key missing keywords and upskilling pathways.", icon: <Activity className="w-6 h-6" />, alignment: 82 },
            { title: "ATS Infiltration", description: "Optimizing content structure for modern verification logic.", icon: <Shield className="w-6 h-6" />, alignment: 99 }
          ].map((path, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-10 rounded-[3rem] shadow-2xl card-shadow flex flex-col justify-between group hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-500 active:scale-[0.98]"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="px-5 py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-lg">
                    {path.alignment}% Fit
                  </div>
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all shadow-inner">
                    {path.icon}
                  </div>
                </div>
                <div className="space-y-4">
                   <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-tight font-display italic">{path.title}</h4>
                   <p className="text-[13px] text-slate-500 font-bold leading-relaxed italic border-l-4 border-slate-100 pl-4 py-1">{path.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <Footer/>
    </motion.div>
  );
}
