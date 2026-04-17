import React from 'react';
import { ExternalLink, BookOpen, BarChart3, Users2, Globe2 } from 'lucide-react';
import { PROFILE } from '../constants';

const ResearchGateSection: React.FC = () => {
  const metrics = [
    { label: 'Research Items', value: '30+', icon: <BookOpen size={18} /> },
    { label: 'Citations', value: 'Recent', icon: <BarChart3 size={18} /> },
    { label: 'Reads', value: 'Global', icon: <Users2 size={18} /> },
    { label: 'Network', value: 'IEEE/PRCC', icon: <Globe2 size={18} /> },
  ];

  return (
    <section id="researchgate" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row">
            
            {/* Left Column: Brand Identity */}
            <div className="lg:w-2/5 bg-gradient-to-br from-[#00ccbb] to-[#009b8b] p-12 lg:p-16 text-white flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                  <span className="text-3xl font-black text-[#00ccbb]">RG</span>
                </div>
                <h2 className="text-sm font-bold uppercase tracking-[0.25em] mb-4 text-white/80">Digital Library</h2>
                <h3 className="font-heading text-4xl font-bold leading-tight mb-6">ResearchGate Profile</h3>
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

            {/* Right Column: Description & Action */}
            <div className="lg:w-3/5 p-12 lg:p-16 flex flex-col justify-center">
              <div className="mb-10">
                <p className="text-xl text-slate-700 dark:text-slate-300 font-medium leading-relaxed mb-6">
                  Explore my complete scientific portfolio and academic presence on <span className="text-[#00ccbb] font-bold">ResearchGate</span>. 
                </p>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                  This dedicated research portal features my full repository of published journals, conference papers, and technical reports focusing on renewable energy architectures and industrial AI. It provides real-time access to my research metrics, citations, and ongoing academic contributions to the global engineering community.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  {['Renewable Energy', 'Machine Learning', 'Power Electronics', 'BIPV'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={PROFILE.researchgate} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-10 py-5 bg-[#00ccbb] hover:bg-[#00b5a5] text-white font-bold rounded-2xl transition-all shadow-xl shadow-[#00ccbb]/20 hover:scale-[1.02] group"
                >
                  View My ResearchGate
                  <ExternalLink size={18} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                
                <div className="flex items-center px-6 py-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="flex -space-x-2 mr-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className={`w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden`}>
                        <div className="w-full h-full bg-gradient-to-tr from-blue-500 to-emerald-500 opacity-20"></div>
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Global Readers</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchGateSection;