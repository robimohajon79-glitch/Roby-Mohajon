
import React from 'react';
import { Sun, GraduationCap, FileText, Zap, ChevronRight, Search, Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const IconMap: { [key: string]: any } = {
  Sun, GraduationCap, FileText, Zap, Search, Briefcase
};

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Research & Industry Path</h2>
          <h3 className="font-heading text-4xl font-bold">Scientific & Professional Experience</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {EXPERIENCES.map((exp) => {
            const Icon = IconMap[exp.icon] || Briefcase;
            return (
              <div key={exp.id} className="group bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col h-full">
                <div className="flex items-start justify-between mb-8">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    <Icon size={28} />
                  </div>
                  {exp.period && (
                    <span className="text-sm font-medium text-slate-400">{exp.period}</span>
                  )}
                </div>
                
                <h4 className="text-2xl font-bold mb-1">{exp.role}</h4>
                <p className="text-primary font-semibold mb-6">{exp.company}</p>
                
                <ul className="space-y-3 mb-8 flex-grow">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start text-slate-600 dark:text-slate-400 text-sm">
                      <ChevronRight size={16} className="text-blue-500 mr-2 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>Experience Milestone</span>
                  <span>Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
