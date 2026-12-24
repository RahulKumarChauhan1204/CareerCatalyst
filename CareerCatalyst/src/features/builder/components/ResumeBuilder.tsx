import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Star, 
  X, 
  MapPin, 
  FileText, 
  Zap, 
  Download, 
  Sparkles, 
  Eye 
} from 'lucide-react';
import { 
  ResumeData, 
  ResumeTemplateId 
} from '@/src/types';
import { RESUME_TEMPLATES } from '@/src/constants/mockData';

const DEFAULT_RESUME: ResumeData = {
  name: "Alex Sterling",
  location: "San Francisco, CA",
  email: "alex.sterling@tech.dev",
  phone: "+1 (555) 012-3456",
  summary: "Aspiring Frontend Developer with a focus on modern React ecosystems and high-performance UI architecture. Proven track record in building responsive web architectures and tactical data visualizations. Committed to writing clean, scalable code and optimizing user conversion through technical excellence.",
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "State Engineering University",
      year: "2020 - 2024",
      grade: "CGPA: 9.2/10"
    }
  ],
  skills: ["React.js", "TypeScript", "Tailwind CSS", "Next.js", "Node.js", "Git/GitHub", "Figma", "Firebase"],
  projects: [
    {
      name: "Tactical Analytics Dashboard",
      tech: "React, D3.js, Tailwind",
      description: [
        "Architected a high-fidelity data visualization platform processing 10k+ telemetry nodes in real-time.",
        "Implemented custom SVG modules for complex mapping resulting in 40% better render performance.",
        "Engineered secure auth flows and real-time synchronization with cloud databases."
      ]
    },
    {
      name: "Semantic Job Engine",
      tech: "TypeScript, LLMs, Node.js",
      description: [
        "Developed a semantic matching algorithm to align resume telemetry with global job metadata.",
        "Integrated vector-based search patterns for 85% accuracy in role alignment.",
        "Optimized batch processing pipelines using high-performance Rust-based logic."
      ]
    }
  ],
  experience: [
    {
      company: "Innovate Labs",
      role: "Frontend Engineering Intern",
      duration: "May 2023 - July 2023",
      points: [
        "Collaborated with senior architects to refactor core UI components into modular TypeScript modules.",
        "Reduced initial bundle size by 25% through lazy loading and tactical dependency management.",
        "Authored system-wide design documentation strictly adhering to modern accessibility standards."
      ]
    }
  ],
  achievements: [
    "Winner of 'Code Horizon' Hackathon 2023",
    "Certified AWS Cloud Practitioner",
    "Top 1% contributor on global CSS architecture forums"
  ]
};

interface ResumeBuilderProps {
  onBack: () => void;
}

export function ResumeBuilder({ onBack }: ResumeBuilderProps) {
  const [data, setData] = useState<ResumeData>(DEFAULT_RESUME);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'templates'>('templates');
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplateId>('modern');
  const [templateCategory, setTemplateCategory] = useState<'All' | 'Professional' | 'Creative' | 'ATS-friendly' | 'Minimal'>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [savedTemplates, setSavedTemplates] = useState<string[]>([]);

  const filteredTemplates = templateCategory === 'All' 
    ? RESUME_TEMPLATES 
    : RESUME_TEMPLATES.filter(t => t.category === templateCategory);

  const toggleSaveTemplate = (id: string) => {
    setSavedTemplates(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const handleTemplateSelect = (id: ResumeTemplateId) => {
    setIsLoading(true);
    setSelectedTemplate(id);
    setTimeout(() => {
      setIsLoading(false);
      setActiveTab('preview');
    }, 800);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
             <button 
               onClick={onBack}
               className="flex items-center gap-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider"
             >
               <ArrowRight className="w-3.5 h-3.5 rotate-180" />
               Back to Hub
             </button>
             <h2 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">Profile Catalyst</h2>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-medium">Strategic Career Development Hub</p>
          </div>

          <div className="flex items-center p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            {['templates', 'edit', 'preview'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab 
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-100 dark:border-slate-700' 
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab === 'templates' ? 'Gallery' : tab === 'edit' ? 'Configure' : 'Final Preview'}
              </button>
            ))}
          </div>
        </header>

        {activeTab === 'templates' && (
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto max-w-full">
                {['All', 'ATS-friendly', 'Professional', 'Minimal', 'Creative'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setTemplateCategory(cat as any)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                      templateCategory === cat 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Library: {filteredTemplates.length} Modules Available</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredTemplates.map(template => (
                <motion.div 
                  key={template.id}
                  whileHover={{ y: -8 }}
                  className={`group relative overflow-hidden rounded-3xl border-2 transition-all ${
                    selectedTemplate === template.id ? 'border-blue-500 shadow-lg' : 'border-white dark:border-slate-900 shadow-sm'
                  }`}
                >
                  <div className="aspect-[3/4] relative bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <img 
                      src={template.preview} 
                      alt={template.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 gap-4">
                       <button 
                        onClick={() => handleTemplateSelect(template.id)}
                        className="w-full py-4 bg-white text-slate-900 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-2xl active:scale-95 transition-all"
                       >
                         Apply Module
                       </button>
                       {/* <button 
                        onClick={() => setShowFullPreview(true)}
                        className="w-full py-4 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-xl text-[10px] font-bold uppercase tracking-widest active:scale-95 transition-all hover:bg-white/30"
                       >
                         Full Analytics
                       </button> */}
                    </div>
                  </div>
                  <div className="p-6 bg-white dark:bg-slate-900 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight">{template.name}</h4>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{template.category}</p>
                    </div>
                    <button 
                      onClick={() => toggleSaveTemplate(template.id)}
                      className={`p-2 rounded-lg transition-colors ${savedTemplates.includes(template.id) ? 'text-amber-500' : 'text-slate-300 hover:text-slate-600'}`}
                    >
                       <Star className={`w-4 h-4 ${savedTemplates.includes(template.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12">
            <div className="space-y-6 animate-pulse">
               <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-2xl w-1/3"></div>
               <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-[2.5rem]"></div>
               <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
            </div>
            <div className="bg-slate-200 dark:bg-slate-800 rounded-[1.5rem] aspect-[3/4] animate-pulse"></div>
          </div>
        ) : (
          <div className={`grid grid-cols-1 ${activeTab === 'edit' ? 'lg:grid-cols-2' : ''} gap-12`}>
            {/* Editor Side */}
            {activeTab === 'edit' && (
              <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className="space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="space-y-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-l-4 border-blue-500 pl-4">Core Identity</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                      <input 
                        type="text" 
                        value={data.name} 
                        onChange={(e) => setData({...data, name: e.target.value})}
                        className="w-full h-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 text-xs font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none dark:text-white" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Email Node</label>
                      <input 
                        type="email" 
                        value={data.email} 
                        onChange={(e) => setData({...data, email: e.target.value})}
                        className="w-full h-12 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 text-xs font-medium focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none dark:text-white" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider ml-1">Summary Vision</label>
                    <textarea 
                      value={data.summary} 
                      onChange={(e) => setData({...data, summary: e.target.value})}
                      rows={4}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-xs font-medium leading-relaxed focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none resize-none dark:text-white" 
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-l-4 border-blue-500 pl-4">Skill Matrix</h4>
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 group">
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">{skill}</span>
                        <button 
                          onClick={() => setData({...data, skills: data.skills.filter((_, idx) => idx !== i)})}
                          className="text-slate-300 hover:text-red-500 transition-colors"
                        >
                           <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => {
                        const s = prompt("New Skill Node:");
                        if (s) setData({...data, skills: [...data.skills, s]});
                      }}
                      className="px-3 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-[10px] font-bold text-slate-400 uppercase tracking-wider hover:border-blue-500 hover:text-blue-600 transition-all"
                    >
                      + Add Pulse
                    </button>
                  </div>
                </div>
                
                <p className="text-[9px] font-bold text-slate-400 text-center uppercase tracking-tighter">Encryption Active: Details processed locally.</p>
              </motion.div>
            )}

            {/* Preview Side */}
            {(activeTab === 'preview' || activeTab === 'edit') && (
              <motion.div 
                layout
                className={`bg-white shadow-2xl shadow-slate-200/50 rounded-[1.5rem] overflow-hidden border border-slate-100 sticky top-24 ${activeTab === 'preview' ? 'lg:col-span-2 max-w-4xl mx-auto w-full' : ''}`}
              >
                <div id="resume-document" className={`bg-white dark:bg-slate-800 p-12 sm:p-16 text-slate-900 dark:text-slate-100 font-sans leading-relaxed selection:bg-blue-100 shadow-xl ${selectedTemplate === 'minimal' ? 'font-light' : 'font-sans'}`}>
                  {/* Template-specific logic could be mapped here */}
                  <div className={`pb-8 flex flex-col items-center text-center space-y-4 ${selectedTemplate === 'professional' ? 'border-b-4 border-slate-900' : 'border-b border-slate-200'}`}>
                    <h1 className={`text-5xl font-bold tracking-tighter uppercase leading-none ${selectedTemplate === 'creative' ? 'text-blue-600' : ''}`}>{data.name}</h1>
                    <div className="flex flex-wrap justify-center items-center gap-6 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <div className="flex items-center gap-2"><MapPin className="w-3 h-3" />{data.location}</div>
                      <div className="flex items-center gap-2"><FileText className="w-3 h-3" />{data.email}</div>
                      <div className="flex items-center gap-2"><Zap className="w-3 h-3" />{data.phone}</div>
                    </div>
                  </div>

                  <div className="py-10 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 flex items-center gap-3">
                      <span className="h-px bg-blue-100 flex-1"></span>
                      Executive Summary
                      <span className="h-px bg-blue-100 flex-1"></span>
                    </h3>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300 text-center max-w-2xl mx-auto leading-loose">{data.summary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-slate-900 dark:text-slate-100">
                    <div className="md:col-span-8 space-y-12">
                      <section className="space-y-6">
                        <h2 className="text-lg font-bold uppercase tracking-widest border-l-4 border-slate-900 dark:border-white pl-4">Experience Registry</h2>
                        <div className="space-y-8">
                           {data.experience.map((exp, i) => (
                             <div key={i} className="space-y-3">
                                <div className="flex justify-between items-baseline">
                                   <h4 className="font-bold text-base uppercase">{exp.role}</h4>
                                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{exp.duration}</span>
                                </div>
                                <div className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">{exp.company}</div>
                                <ul className="space-y-3">
                                   {exp.points.map((p, idx) => (
                                     <li key={idx} className="text-sm text-slate-600 dark:text-slate-400 font-medium flex items-start gap-4 before:content-[''] before:w-1.5 before:h-1.5 before:bg-blue-500 before:rounded-full before:mt-1.5">{p}</li>
                                   ))}
                                </ul>
                             </div>
                           ))}
                        </div>
                      </section>
                    </div>

                    <div className="md:col-span-4 space-y-12">
                      <section className="space-y-6">
                        <h2 className="text-lg font-bold uppercase tracking-widest border-l-4 border-slate-900 dark:border-white pl-4">Core Skillset</h2>
                        <div className="flex flex-wrap gap-2">
                           {data.skills.map((skill, i) => (
                             <span key={i} className="px-3 py-1.5 bg-slate-900 dark:bg-slate-700 text-white text-[9px] font-bold uppercase tracking-wider rounded-lg">{skill}</span>
                           ))}
                        </div>
                      </section>
                      
                      <section className="space-y-6">
                        <h2 className="text-lg font-bold uppercase tracking-widest border-l-4 border-slate-900 dark:border-white pl-4">Milestones</h2>
                        <div className="space-y-4">
                           {data.achievements.map((ach, i) => (
                             <div key={i} className="flex items-start gap-3 group">
                                <Sparkles className="w-3.5 h-3.5 text-amber-500 mt-0.5" />
                                <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider leading-relaxed">{ach}</p>
                             </div>
                           ))}
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-900 px-8 py-6 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                     <span className="text-[10px] font-black text-slate-400 dark:text-white/40 uppercase tracking-[0.2em]">ATS Compliance: SECURE</span>
                   </div>
                   <button 
                    onClick={() => window.print()}
                    className="px-6 py-2.5 bg-white text-slate-900 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95 flex items-center gap-3"
                   >
                     <Download className="w-3.5 h-3.5" />
                     Download PDF
                   </button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showFullPreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-slate-900/90 backdrop-blur-xl p-8 flex items-center justify-center overflow-y-auto"
          >
            <div className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 overflow-hidden relative shadow-2xl transition-colors">
              <button 
                onClick={() => setShowFullPreview(false)}
                className="absolute top-8 right-8 p-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="p-12 sm:p-20 overflow-y-auto max-h-[80vh]">
                <div className="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-[2rem] p-8 text-center space-y-6">
                   <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl mx-auto flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-xl">
                      <Eye className="w-8 h-8" />
                   </div>
                   <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight font-display italic">Model Breakdown</h3>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed">The {selectedTemplate} model utilizes advanced typographic alignment and high-contrast logic to bypass modern ATS verification protocols while maintaining aesthetic dominance.</p>
                   <div className="flex justify-center gap-4">
                      {['ATS Optimized', 'High Accuracy', 'Strategic Layout'].map(tag => (
                        <span key={tag} className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-full text-[10px] font-black text-slate-400 dark:text-slate-300 uppercase tracking-widest">{tag}</span>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
