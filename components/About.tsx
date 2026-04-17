import React from 'react';
import { User, Target, Award, Sparkles } from 'lucide-react';
import { PROFILE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Research Profile</h2>
                <h3 className="font-heading text-4xl font-bold mb-6">About Me</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                  {PROFILE.summary}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/50 text-blue-600 rounded-lg mr-4">
                      <Target size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Academic Mission</h4>
                      <p className="text-sm text-slate-500">Contributing to the scientific community through innovative PhD research in Power Systems and AI.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 rounded-lg mr-4">
                      <Award size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Research Focus</h4>
                      <p className="text-sm text-slate-500">Renewable energy systems, machine learning applications in engineering, electrical machine design, and AI-driven system modeling for improved energy efficiency.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-48 flex flex-col justify-center">
                <span className="text-3xl font-bold text-blue-600 mb-2 flex items-center gap-2">
                   <Target size={24} className="text-blue-500" />
                  Competencies
                </span>
                <p className="text-sm font-medium text-slate-500 leading-tight">Applied research in Renewable Energy, Sustainable Infrastructure, High-Frequency Electrical Machines, and AI-Driven Energy Modeling.</p>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl shadow-xl h-64 flex flex-col justify-end text-white">
                <p className="text-3xl font-bold mb-2">30+</p>
                <p className="text-blue-100 opacity-90">Scholarly Contributions & Engineering Project Insights</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-900 dark:bg-slate-700 p-8 rounded-2xl shadow-xl h-full flex flex-col justify-end text-white">
                <p className="text-4xl font-bold mb-4 italic">XAI</p>
                <p className="text-slate-300 text-lg leading-relaxed">Applying Explainable AI to enhance performance transparency in renewable energy integration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;