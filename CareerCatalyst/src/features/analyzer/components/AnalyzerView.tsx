import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Upload, 
  FileText, 
  X, 
  ArrowRight, 
  Cpu, 
  Brain, 
  Shield, 
  Target, 
  Trophy, 
  CheckCircle2, 
  Zap, 
  AlertCircle,
  TrendingUp,
  Download,
  Eye,
  History
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import { AnalysisResult } from '@/src/types';
import { useAnalyzer } from '../hooks/useAnalyzer';
import { CareerRecommendations } from '@/src/features/market-fit/components/CareerRecommendations';
import { Footer, LoadingState } from '@/src/components/ui';

interface AnalyzerViewProps {
  onAnalysisSuccess: (result: AnalysisResult) => void;
  darkMode: boolean;
  initialResult?: AnalysisResult | null;
}

export function AnalyzerView({ onAnalysisSuccess, darkMode, initialResult }: AnalyzerViewProps) {
  const [result, setResult] = useState<AnalysisResult | null>(initialResult || null);
  const {
    isAnalyzing,
    isParsing,
    resumeText,
    setResumeText,
    jobDescription,
    setJobDescription,
    error,
    setError,
    fileDetails,
    setFileDetails,
    handleFileUpload,
    analyzeResume
  } = useAnalyzer((res) => {
    setResult(res);
    onAnalysisSuccess(res);
  });

  const [isDragging, setIsDragging] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleStartAnalysis = async () => {
    const res = await analyzeResume();
    if (res) setResult(res);
  };

  const handleClear = () => {
    setResumeText("");
    setFileDetails(null);
    setResult(null);
    setError(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col lg:flex-row h-full overflow-hidden"
    >
      {/* Inputs Scrollable Area */}
      <div className="w-full lg:w-[480px] p-6 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800 overflow-y-auto premium-blur flex flex-col gap-8 lg:gap-12 relative z-10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <header className="space-y-4">
          <div className="w-12 h-12 lg:w-16 lg:h-16 bg-slate-900 rounded-2xl lg:rounded-[1.75rem] flex items-center justify-center text-white shadow-2xl relative overflow-hidden group">
            <Sparkles className="w-6 h-6 lg:w-8 lg:h-8 relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div>
            <h2 className="text-2xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight font-display italic">Audit Specs</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[6px] italic mt-1">Strategic Parameter Input</p>
          </div>
        </header>

        <section className="space-y-8 lg:space-y-10">
          <div className="space-y-4">
            <h3 className="text-[11px] font-black uppercase tracking-[5px] text-slate-400 flex items-center gap-3 italic">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              Professional Blueprints
            </h3>
            
            {!resumeText ? (
              <div 
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                className={`group relative overflow-hidden rounded-[2.5rem] border-2 border-dashed transition-all duration-500 flex flex-col items-center justify-center p-8 lg:p-12 h-64 lg:h-80 text-center gap-6 ${
                  isDragging ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20 scale-[0.98]' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-800'
                }`}
              >
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-slate-50 dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500 group-hover:shadow-indigo-100 dark:group-hover:shadow-none">
                  <Upload className={`w-8 h-8 lg:w-10 lg:h-10 transition-colors ${isDragging ? 'text-indigo-600' : 'text-slate-400'}`} />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-black text-slate-900 dark:text-white italic tracking-tight">Deploy Resume Nodes</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-8">Drop PDF/DOCX or manual selection</p>
                </div>
                <input 
                  type="file" 
                  accept=".pdf,.docx,.txt"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-6 lg:p-8 space-y-6 relative overflow-hidden group shadow-sm transition-all hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 lg:w-14 lg:h-14 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl lg:rounded-3xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner group-hover:scale-110 transition-transform">
                      <FileText className="w-6 h-6 lg:w-7 lg:h-7" />
                   </div>
                   <div className="flex-1 min-w-0">
                      <p className="text-sm lg:text-base font-black text-slate-900 dark:text-white truncate italic tracking-tight font-display">{fileDetails?.name || 'Manual Input'}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">{fileDetails?.size || `${resumeText.length} Characters`}</p>
                   </div>
                   <button 
                    onClick={handleClear}
                    className="p-3 hover:bg-rose-50 dark:hover:bg-rose-900/30 text-slate-300 hover:text-rose-500 rounded-xl transition-all"
                   >
                     <X className="w-5 h-5" />
                   </button>
                </div>
                
                <div className="h-24 lg:h-32 bg-slate-50 dark:bg-slate-800 rounded-2xl lg:rounded-[1.5rem] p-4 lg:p-6 overflow-hidden relative">
                   <p className="text-[10px] lg:text-[11px] font-bold text-slate-400 dark:text-slate-500 leading-relaxed font-mono italic">
                      {resumeText.substring(0, 300)}...
                   </p>
                   <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-50 dark:from-slate-800 to-transparent"></div>
                </div>

                <div className="flex items-center justify-between text-[8px] lg:text-[9px] font-black text-slate-400 uppercase tracking-[2px] italic">
                   <div className="flex items-center gap-2">
                      <Cpu className="w-3 h-3 text-indigo-400 animate-pulse" /> Nodes Verified
                   </div>
                   <span>Secured Transmission</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-[11px] font-black uppercase tracking-[5px] text-slate-400 flex items-center gap-3 italic font-bold">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
              Target Parameters
            </h3>
            <div className="relative group">
              <textarea 
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Synchronize with target job description for tactical alignment..."
                className="w-full h-40 lg:h-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-6 lg:p-8 text-xs lg:text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 transition-all resize-none shadow-sm group-hover:shadow-md italic"
              />
              <div className="absolute right-6 lg:right-8 bottom-6 lg:bottom-8 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-black uppercase tracking-widest italic border border-emerald-100">Optional Filter</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-auto space-y-6 lg:space-y-8 lg:pt-12">
          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-5 lg:p-6 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800 rounded-2xl flex gap-4 text-rose-600 dark:text-rose-400"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] lg:text-[11px] font-black leading-relaxed italic uppercase tracking-wider">{error}</p>
            </motion.div>
          )}

          <button 
            disabled={!resumeText || isAnalyzing || isParsing}
            onClick={handleStartAnalysis}
            className={`w-full py-5 lg:py-6 bg-slate-900 dark:bg-blue-600 text-white rounded-[1.5rem] lg:rounded-[2rem] text-[11px] font-black uppercase tracking-[4px] lg:tracking-[6px] shadow-2xl shadow-indigo-100 dark:shadow-none hover:shadow-indigo-200 dark:hover:bg-blue-700 hover:scale-[1.01] transition-all disabled:opacity-50 disabled:grayscale disabled:scale-100 flex items-center justify-center gap-4 relative overflow-hidden group active:scale-95 italic`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                Initializing Audit...
              </>
            ) : (
              <>
                <span>Launch Analysis</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </button>
          
          <div className="flex items-center justify-center gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest italic">
             <div className="flex items-center gap-2">
                <Shield className="w-3 h-3 text-blue-400" /> AES-256 Validated
             </div>
             <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
             <span>Gemini High-Density Model</span>
          </div>
        </footer>
      </div>

      {/* Main Analysis Display Area */}
      <div className="flex-1 bg-slate-50 dark:bg-slate-950 overflow-y-auto relative p-6 lg:p-0">
        <AnimatePresence mode="wait">
          {isAnalyzing ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <LoadingState />
            </motion.div>
          ) : !result ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center p-12 lg:p-24 text-center space-y-12"
            >
               <div className="relative">
                  <div className="w-32 h-32 lg:w-48 lg:h-48 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-full animate-pulse border border-indigo-100 dark:border-indigo-900/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                      animate={{ 
                        rotate: [0, 360],
                      }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-20 h-20 lg:w-32 lg:h-32 border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-full"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 lg:w-24 lg:h-24 bg-white dark:bg-slate-900 rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 border border-slate-100 dark:border-slate-800">
                      <Brain className="w-8 h-8 lg:w-12 lg:h-12" />
                    </div>
                  </div>
               </div>

               <div className="space-y-6 max-w-lg">
                  <h3 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic font-display">Neural Link Idle</h3>
                  <p className="text-sm lg:text-base font-bold text-slate-400 leading-relaxed uppercase tracking-widest italic opacity-60 px-4">
                    Synchronize your professional nodes to initiate AI-powered market alignment and strategic upskilling blueprints.
                  </p>
               </div>
               
               <div className="flex flex-wrap justify-center gap-6 lg:gap-12 opacity-30 grayscale pointer-events-none">
                  {[History, Target, Trophy].map((Icon, i) => (
                    <div key={i} className="flex flex-col items-center gap-3">
                      <Icon className="w-6 h-6 lg:w-8 lg:h-8" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Locked</span>
                    </div>
                  ))}
               </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 lg:p-16 max-w-7xl mx-auto space-y-12 lg:space-y-24 pb-32"
            >
              {/* Top Summary Block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
                 <div className="space-y-12">
                    <div className="flex items-center gap-4">
                       <span className="px-4 py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-full text-[10px] font-black uppercase tracking-widest italic border border-white/10">Audit Complete</span>
                       <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800"></div>
                       <div className="flex gap-1.5">
                          {[1, 2, 3].map(i => <div key={i} className="w-1 h-1 bg-indigo-500 rounded-full"></div>)}
                       </div>
                    </div>
                    
                    <div className="space-y-6">
                       <h2 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic font-display">Market Alignment Index</h2>
                       <p className="text-[12px] font-bold text-slate-400 uppercase tracking-[6px] italic">Strategic Sector Compatibility</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-8 lg:p-12 rounded-[2.5rem] lg:rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl card-shadow flex flex-col items-center justify-center text-center relative overflow-hidden group">
                       <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50/50 to-emerald-50/50 dark:from-indigo-900/10 dark:to-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       
                       <div className="relative z-10 space-y-8 w-full">
                          <div className="relative mx-auto w-40 h-40 lg:w-56 lg:h-56">
                             <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                                <circle 
                                  cx="50" cy="50" r="45" 
                                  className="stroke-slate-100 dark:stroke-slate-800 fill-none" 
                                  strokeWidth="8"
                                />
                                <motion.circle 
                                  cx="50" cy="50" r="45" 
                                  className="stroke-indigo-600 fill-none" 
                                  strokeWidth="8"
                                  strokeLinecap="round"
                                  initial={{ strokeDashoffset: 283 }}
                                  animate={{ strokeDashoffset: 283 - (283 * result.matchScore) / 100 }}
                                  transition={{ duration: 2, ease: "easeOut" }}
                                  strokeDasharray="283"
                                />
                             </svg>
                             <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <motion.span 
                                  initial={{ opacity: 0, scale: 0.5 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: 0.5 }}
                                  className="text-5xl lg:text-7xl font-black italic tracking-tighter text-slate-900 dark:text-white font-display"
                                >
                                  {result.matchScore}%
                                </motion.span>
                                <span className="text-[9px] lg:text-[11px] font-black uppercase tracking-[4px] text-slate-400 mt-1">Aggreg. Score</span>
                             </div>
                          </div>
                          
                          <div className="w-full grid grid-cols-3 gap-3 lg:gap-6 border-t border-slate-50 dark:border-slate-800 pt-6 lg:pt-8 mt-4">
                            <div className="space-y-1 lg:space-y-2">
                              <p className="text-[8px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest">Skills</p>
                              <div className="flex items-center justify-center gap-1.5 text-xs lg:text-sm font-black text-indigo-600 italic">
                                 <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-indigo-600 rounded-full"></div>
                                 {result.breakdown.skills}%
                              </div>
                            </div>
                            <div className="space-y-1 lg:space-y-2 border-x border-slate-100 dark:border-slate-800 px-1 lg:px-2">
                              <p className="text-[8px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest">Layout</p>
                              <div className="flex items-center justify-center gap-1.5 text-xs lg:text-sm font-black text-amber-600 italic">
                                 <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-amber-600 rounded-full"></div>
                                 {result.breakdown.formatting}%
                              </div>
                            </div>
                            <div className="space-y-1 lg:space-y-2">
                              <p className="text-[8px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest">Depth</p>
                              <div className="flex items-center justify-center gap-1.5 text-xs lg:text-sm font-black text-emerald-600 italic">
                                 <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-emerald-600 rounded-full"></div>
                                 {result.breakdown.experience}%
                              </div>
                            </div>
                          </div>
                       </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-8 lg:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between relative group overflow-hidden">
                       <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-50/20 dark:bg-blue-900/10 rounded-full blur-3xl -z-10"></div>
                       <div className="space-y-8">
                         <div className="flex items-center justify-between">
                           <h3 className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Analysis Summary</h3>
                           <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center">
                              <Sparkles className="w-5 h-5" />
                           </div>
                         </div>
                         <p className="text-slate-600 dark:text-slate-300 text-sm lg:text-[15px] leading-relaxed font-medium border-l-4 border-blue-100 dark:border-blue-800 pl-4 py-2">
                            {result.summary}
                         </p>
                       </div>
                       
                       <div className="pt-8">
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Competency Vectors:</p>
                         <div className="flex flex-wrap gap-2 lg:gap-3">
                           {result.jobTitles.slice(0, 3).map((role, i) => (
                             <span key={i} className="px-3 lg:px-4 py-2 bg-slate-900 dark:bg-slate-800 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider group-hover:bg-blue-600 transition-colors shadow-sm">
                               {role}
                             </span>
                           ))}
                         </div>
                       </div>
                    </div>
                 </div>

                  <div className="grid grid-cols-1 gap-12 lg:gap-16">
                     <div className="space-y-8">
                        <h4 className="text-[12px] font-black uppercase tracking-[5px] text-emerald-600 flex items-center gap-3 italic">
                          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                             <Trophy className="w-4 h-4" />
                          </div>
                          High-Confidence Signals
                        </h4>
                        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 lg:p-10 space-y-6 shadow-2xl relative overflow-hidden group">
                          {result.strengths.map((s, i) => (
                            <motion.div 
                              key={i} 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="flex gap-5 items-start p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100/50 dark:border-emerald-800/50"
                            >
                              <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-white mt-0.5 flex-shrink-0 shadow-lg shadow-emerald-100 dark:shadow-none">
                                 <CheckCircle2 className="w-3.5 h-3.5" />
                              </div>
                              <p className="text-[13px] font-bold text-slate-800 dark:text-slate-200 leading-relaxed italic">{s}</p>
                            </motion.div>
                          ))}
                        </div>
                     </div>

                     <div className="space-y-8">
                        <h4 className="text-[12px] font-black uppercase tracking-[5px] text-rose-600 flex items-center gap-3 italic">
                          <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center">
                             <Target className="w-4 h-4" />
                          </div>
                          Core Friction Points
                        </h4>
                        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 lg:p-10 space-y-6 shadow-2xl relative overflow-hidden group">
                          {result.weaknesses.map((w, i) => (
                            <motion.div 
                              key={i} 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="flex gap-5 items-start p-4 rounded-2xl bg-rose-50/30 dark:bg-rose-900/10 border border-rose-100/50 dark:border-rose-800/50"
                            >
                              <div className="w-6 h-6 rounded-lg bg-rose-500 flex items-center justify-center text-white mt-0.5 flex-shrink-0 shadow-lg shadow-rose-100 dark:shadow-none">
                                 <AlertCircle className="w-3.5 h-3.5" />
                              </div>
                              <p className="text-[13px] font-bold text-slate-800 dark:text-slate-200 leading-relaxed italic">{w}</p>
                            </motion.div>
                          ))}
                        </div>
                     </div>
                  </div>
              </div>

               {/* Market & Skill Gap Visuals */}
              {result.marketFit && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                  <div className="bg-white dark:bg-slate-900 p-10 lg:p-12 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <TrendingUp className="w-3.5 h-3.5 text-indigo-500" /> Market Demand Forecast
                    </h4>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={result.marketFit.jobDemand.slice(0, 5)}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                          <XAxis dataKey="skill" hide />
                          <YAxis hide />
                          <Tooltip 
                            contentStyle={{ 
                              borderRadius: '16px', 
                              border: 'none', 
                              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                              fontSize: '10px',
                              backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                              color: darkMode ? '#f8fafc' : '#0f172a'
                            }}
                          />
                          <Bar dataKey="demandLevel" fill="#6366f1" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase text-center tracking-tighter italic">Relative demand levels for your top technical vectors</p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-10 lg:p-12 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-sm space-y-8">
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Target className="w-3.5 h-3.5 text-rose-500" /> Strategic Skill Gap
                    </h4>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={result.marketFit.skillGap.slice(0, 4)} layout="vertical">
                          <XAxis type="number" hide />
                          <YAxis dataKey="skill" type="category" hide />
                          <Tooltip 
                            contentStyle={{ 
                              borderRadius: '16px', 
                              border: 'none', 
                              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                              fontSize: '10px',
                              backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                              color: darkMode ? '#f8fafc' : '#0f172a'
                            }}
                          />
                          <Bar name="Your Prof." dataKey="current" fill="#4f46e5" radius={[0, 6, 6, 0]} barSize={12} />
                          <Bar name="Requirement" dataKey="required" fill={darkMode ? "#334155" : "#f1f5f9"} radius={[0, 6, 6, 0]} barSize={12} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase text-center tracking-tighter italic">Comparison of your proficiency vs. market expectations</p>
                  </div>
                </div>
              )}

              {/* Keyword Parity */}
              {result.missingKeywords.length > 0 && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] p-10 lg:p-12 space-y-8">
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Missing Semantic Keywords</h3>
                  <div className="flex flex-wrap gap-3">
                    {result.missingKeywords.map((kw, i) => (
                      <span key={i} className="px-5 py-2.5 bg-rose-50 dark:bg-rose-900/10 text-rose-700 dark:text-rose-400 rounded-xl text-[11px] font-black uppercase tracking-widest border border-rose-100 dark:border-rose-900/30">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Growth Path */}
              <div className="bg-slate-900 dark:bg-slate-950 rounded-[3rem] p-10 lg:p-16 text-white space-y-16 shadow-2xl relative overflow-hidden group border border-white/5">
                 <div className="absolute top-0 right-0 p-16 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                    <TrendingUp className="w-48 h-48" />
                 </div>
                 
                 <div className="space-y-10 relative z-10">
                    <h3 className="text-[11px] font-black uppercase tracking-widest text-indigo-400 border-b border-white/10 pb-6 whitespace-nowrap overflow-hidden">Upskilling Roadmap // Critical Trajectory</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                      {result.recommendedCourses.map((course, i) => (
                        <div key={i} className="p-8 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:bg-white/[0.05] transition-all group/card">
                          <div className="flex justify-between items-start mb-4">
                            <h5 className="font-black text-xl italic tracking-tight font-display">{course.title}</h5>
                            <span className="text-[9px] font-black bg-indigo-500 px-3 py-1 rounded-full uppercase tracking-widest">{course.platform}</span>
                          </div>
                          <p className="text-[12px] text-white/40 italic leading-relaxed font-bold uppercase tracking-widest">"{course.reason}"</p>
                        </div>
                      ))}
                    </div>
                 </div>

                 <div className="space-y-10 relative z-10">
                    <h3 className="text-[11px] font-black uppercase tracking-widest text-emerald-400 border-b border-white/10 pb-6">Tactical Performance Optimizers</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {result.optimizationTips.map((tip, i) => (
                        <div key={i} className="flex gap-5 items-start p-6 bg-white/[0.02] rounded-2xl hover:bg-white/[0.05] transition-all">
                          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 flex-shrink-0">
                             <Zap className="w-5 h-5" />
                          </div>
                          <p className="text-[11px] font-black text-white/60 leading-relaxed uppercase tracking-widest">{tip}</p>
                        </div>
                      ))}
                    </div>
                 </div>

                 <div className="space-y-10 relative z-10">
                    <h3 className="text-[11px] font-black uppercase tracking-widest text-blue-400 border-b border-white/10 pb-6">Research & Development // High-Density Projects</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                      {result.projectIdeas.map((project, i) => (
                        <div key={i} className="p-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] hover:bg-white/[0.05] hover:border-blue-500/30 transition-all group/proj">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover/proj:scale-110 transition-transform">
                               <Cpu className="w-6 h-6" />
                            </div>
                            <h5 className="font-black text-xl italic tracking-tight font-display">{project.title}</h5>
                          </div>
                          <p className="text-[12px] text-white/40 leading-relaxed font-bold uppercase tracking-widest">{project.description}</p>
                        </div>
                      ))}
                    </div>
                 </div>

                 <CareerRecommendations result={result} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
    </motion.div>
  );
}
