import React from 'react';
import { Database, Lightbulb, Users, Globe } from 'lucide-react';

const ResearchImpact: React.FC = () => {
  const impacts = [
    {
      icon: <Database className="text-blue-500" />,
      title: "30+ Research Works",
      desc: "Cross-disciplinary works spanning energy, AI, and sustainability."
    },
    {
      icon: <Lightbulb className="text-amber-500" />,
      title: "Simulation & Modeling",
      desc: "Focus on high-fidelity performance analysis and system-level modeling."
    },
    {
      icon: <Globe className="text-emerald-500" />,
      title: "Scholarly Presence",
      desc: "Contributions to international Springer and IEEE-indexed venues."
    },
    {
        icon: <Users className="text-purple-500" />,
        title: "Academic Guidance",
        desc: "Assisting students and peers in energy & industrial AI topics."
      }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="bg-slate-900 dark:bg-slate-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 opacity-10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
                <div className="lg:w-1/2">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-4">Focus & Contributions</h2>
                    <h3 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
                        Advancing <span className="text-blue-400">Sustainable</span> <br /> Energy Research
                    </h3>
                    <p className="text-slate-400 text-lg leading-relaxed mb-10">
                        My work focuses on bridging the gap between theoretical modeling and engineering practice. From investigating floating solar architectures to analyzing magnetic optimization, I apply data-driven frameworks for renewable systems.
                    </p>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <p className="text-4xl font-bold text-white mb-2">30+</p>
                            <p className="text-slate-500 uppercase tracking-tighter text-xs">Scholarly Publications</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-white mb-2">Q2+</p>
                            <p className="text-slate-500 uppercase tracking-tighter text-xs">Journal Impact Focus</p>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {impacts.map((impact, i) => (
                        <div key={i} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 rounded-3xl hover:bg-slate-800 transition-colors">
                            <div className="mb-6 p-4 bg-slate-900 rounded-2xl inline-block">
                                {/* Fix: Cast impact.icon to React.ReactElement<any> to resolve the 'size' prop type error */}
                                {React.cloneElement(impact.icon as React.ReactElement<any>, { size: 32 })}
                            </div>
                            <h4 className="text-xl font-bold text-white mb-3">{impact.title}</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">{impact.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchImpact;