import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Briefcase, ArrowRight } from 'lucide-react';
import { MOCK_JOBS } from '@/src/constants/mockData';
import { SectionHeading } from '@/src/components/ui/SectionHeading';

export function JobPortal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filteredJobs = MOCK_JOBS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'All' || job.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12">
      <SectionHeading title="Job & Internship Hub" badge="Market Intel" icon={Briefcase} />
      
      <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
        <div className="relative group flex-1 max-w-xl">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors" />
           <input 
             type="text" 
             placeholder="Search by role or company..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full h-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl pl-16 pr-8 text-sm font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all shadow-sm dark:text-white"
           />
        </div>
        
        <div className="flex gap-2 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
          {['All', 'Full-time', 'Internship'].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${activeFilter === filter ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm border border-slate-100 dark:border-slate-700' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredJobs.map((job, idx) => (
          <motion.div 
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
               {job.logo}
            </div>
            
            <div className="flex justify-between items-start mb-8">
               <div className="flex gap-4">
                  <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                    {job.logo}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight group-hover:text-blue-600 transition-colors">{job.title}</h3>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">{job.company} • {job.location}</p>
                  </div>
               </div>
               <div className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${job.type === 'Internship' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
                 {job.type}
               </div>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8 italic border-l-4 border-slate-100 dark:border-slate-800 pl-4">
               {job.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
               {job.skills.map(skill => (
                 <span key={skill} className="px-3 py-1 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md text-[9px] font-bold uppercase tracking-widest border border-slate-100 dark:border-slate-700">
                   {skill}
                 </span>
               ))}
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-800">
               <span className="text-sm font-bold text-slate-900 dark:text-white uppercase">{job.salary}</span>
               <button className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest hover:translate-x-1 transition-transform">
                 Establish Link <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
