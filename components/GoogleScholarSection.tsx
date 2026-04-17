import React from 'react';
import { ExternalLink, GraduationCap, Quote, BarChart, Award } from 'lucide-react';
import { PROFILE } from '../constants';

const GoogleScholarSection: React.FC = () => {
  const metrics = [
    { label: 'Citations', value: 'Recent', icon: <Quote size={18} /> },
    { label: 'h-index', value: 'Active', icon: <BarChart size={18} /> },
    { label: 'i10-index', value: 'Verified', icon: <Award size={18} /> },
    { label: 'Impact', value: 'Global', icon: <GraduationCap size={18} /> },
  ];

  return (
    <section id="googlescholar" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-50 dark:bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row-reverse">
            
            {/* Brand Column: Scholar Blue */}
            <div className="lg:w-2/5 bg-gradient-to-br from-[#4285f4] to-[#2b59a8] p-12 lg:p-16 text-white flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                  <span className="text-3xl font-black text-[#4285f4]">GS</span>
                </div>
                <h2 className="text-sm font-bold uppercase tracking-[0.25em] mb-4 text-white/80">Citation Index</h2>
                <h3 className="font-heading text-4xl font-bold leading-tight mb-6">Google Scholar Profile</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((m, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                    <div className="text-white/60 mb-1">{m.icon}</div>
                    <p className="text-xl font-bold leading-none">{m.value}</p>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/50 mt-1">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description Column */}
            <div className="lg:w-3/5 p-12 lg:p-16 flex flex-col justify-center">
              <div className="mb-10">
                <p className="text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed mb-6">
                  Track my scientific influence and peer recognition via <span className="text-[#4285f4] font-bold">Google Scholar</span>.
                </p>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                  This profile serves as a centralized hub for my academic citations, tracking the reach of my research in Renewable Energy and AI. Visitors can explore a comprehensive list of my peer-reviewed publications, technical papers, and indices (h-index & i10-index) that quantify my ongoing scholarly contributions and impact within the global engineering research community.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  {['Research Metrics', 'Peer Recognition', 'Citation Tracking', 'IEEE/Springer'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={PROFILE.googlescholar} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-10 py-5 bg-[#4285f4] hover:bg-[#3367d6] text-white font-bold rounded-2xl transition-all shadow-xl shadow-[#4285f4]/20 hover:scale-[1.02] group"
                >
                  View My Google Scholar
                  <ExternalLink size={18} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                
                <div className="flex items-center px-6 py-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[#4285f4] mr-3">
                    <BarChart size={14} />
                  </div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Real-time Metrics</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleScholarSection;