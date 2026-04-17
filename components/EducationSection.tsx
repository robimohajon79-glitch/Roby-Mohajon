
import React from 'react';
import { GraduationCap, Calendar, MapPin, Book } from 'lucide-react';
import { EDUCATIONS } from '../constants';

const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Learning Path</h2>
          <h3 className="font-heading text-4xl font-bold">Academic Foundation</h3>
        </div>

        <div className="max-w-4xl mx-auto">
          {EDUCATIONS.map((edu, idx) => (
            <div key={edu.id} className="relative pl-12 pb-12 last:pb-0">
              {/* Vertical Line */}
              {idx !== EDUCATIONS.length - 1 && (
                <div className="absolute left-6 top-10 bottom-0 w-px bg-slate-200 dark:bg-slate-800"></div>
              )}
              
              {/* Dot */}
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center border-4 border-white dark:border-slate-950 z-10 text-blue-600 transition-transform hover:scale-110">
                <GraduationCap size={20} />
              </div>

              <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{edu.degree}</h4>
                    <p className="text-primary font-medium">{edu.institution}</p>
                  </div>
                  <div className="inline-flex items-center px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-500">
                    <Calendar size={14} className="mr-2" />
                    {edu.period}
                  </div>
                </div>

                {edu.gpa && (
                  <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-bold mb-4">
                    <span className="text-sm mr-2 opacity-70">CGPA:</span>
                    {edu.gpa}
                  </div>
                )}

                {edu.thesis && (
                  <div className="mb-4 p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-xl border border-blue-100/50 dark:border-blue-900/50">
                    <div className="flex items-center text-blue-600 dark:text-blue-400 font-bold mb-2">
                      <Book size={16} className="mr-2" />
                      Thesis
                    </div>
                    <p className="text-sm italic text-slate-600 dark:text-slate-400">"{edu.thesis}"</p>
                  </div>
                )}

                {edu.description && (
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
