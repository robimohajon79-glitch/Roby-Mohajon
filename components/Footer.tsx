import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
      <div className="container mx-auto px-6 text-center">
        <p className="font-heading text-2xl font-bold bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent mb-6">
          ROBY.M
        </p>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-lg mx-auto leading-relaxed mb-8">
          Advancing the frontier of Renewable Energy and Industrial Intelligence through high-impact research and engineering excellence.
        </p>
        <div className="flex justify-center space-x-6 mb-10 text-sm font-medium">
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#research" className="hover:text-blue-600 transition-colors">Research</a>
          <a href="#experience" className="hover:text-blue-600 transition-colors">Career</a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
        
        <div className="pt-8 border-t border-slate-50 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
          <p>© {new Date().getFullYear()} Roby Mohajon. All rights reserved.</p>
          <p className="uppercase tracking-widest text-[9px]">Designed for Academic Excellence & Research Impact</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;