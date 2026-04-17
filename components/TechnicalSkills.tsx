
import React from 'react';
import { SKILLS, TECH_STACK } from '../constants';

const TechnicalSkills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Expertise</h2>
            <h3 className="font-heading text-4xl font-bold mb-10">Technical Mastery</h3>
            
            <div className="space-y-8">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-bold text-slate-700 dark:text-slate-200">{skill.name}</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 h-full">
              <h4 className="font-heading text-2xl font-bold mb-8 text-center">Toolkit & Software</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {TECH_STACK.map((tech) => (
                  <div key={tech.name} className="flex flex-col items-center p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:border-blue-500 transition-colors">
                    <div className="mb-4 text-slate-400 group-hover:text-blue-600 transition-colors">
                      {tech.icon}
                    </div>
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">{tech.name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-blue-600 rounded-2xl text-white">
                <h5 className="font-bold mb-2">Advanced Proficiency</h5>
                <p className="text-sm text-blue-100">Certified in complex solar architectures and advanced ML integration for energy forecasting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
