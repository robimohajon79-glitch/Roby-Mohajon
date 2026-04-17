import React, { useState } from 'react';
import { ExternalLink, Tag, ChevronRight, FileText } from 'lucide-react';
// Added PROFILE to imports
import { PUBLICATIONS, PROFILE } from '../constants';

const PublicationsGrid: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Journal' | 'Conference'>('All');

  const filteredPubs = PUBLICATIONS.filter(p => filter === 'All' || p.type === filter);

  return (
    <section id="research" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Publication Repository</h2>
            <h3 className="font-heading text-4xl font-bold">Scientific Publications</h3>
          </div>
          
          <div className="flex space-x-2 bg-white dark:bg-slate-800 p-1 rounded-xl border dark:border-slate-700 shadow-sm">
            {['All', 'Journal', 'Conference'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === type 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPubs.map((pub) => (
            <div 
              key={pub.id} 
              className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    pub.type === 'Journal' 
                      ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' 
                      : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30'
                  }`}>
                    {pub.venue}
                  </span>
                  <span className="text-sm text-slate-400 font-medium">{pub.year}</span>
                </div>
                <h4 className="text-xl font-bold mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                  {pub.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-4 leading-relaxed italic">
                  "{pub.abstract}"
                </p>
                <div className="flex flex-wrap gap-2">
                  {pub.keywords.map((k) => (
                    <span key={k} className="flex items-center text-[10px] text-slate-500 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded font-medium">
                      <Tag size={10} className="mr-1" />
                      {k}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/30 border-t dark:border-slate-800 flex justify-between items-center mt-auto">
                <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <FileText size={14} className="mr-2" />
                  {pub.type} Article
                </div>
                <a 
                  href={pub.doi} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`p-2 rounded-full transition-all shadow-sm ${
                    pub.doi === '#' 
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed' 
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600'
                  }`}
                  title={pub.doi === '#' ? 'DOI Coming Soon' : 'View Publication'}
                >
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <p className="text-slate-500 dark:text-slate-400 mb-8 italic">Total 30+ scientific research works including journals, conferences, and technical reports.</p>
            <a 
              href={PROFILE.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-xl shadow-slate-900/10"
            >
                View Full Publication Portfolio
                <ChevronRight className="ml-2" />
            </a>
        </div>
      </div>
    </section>
  );
};

export default PublicationsGrid;