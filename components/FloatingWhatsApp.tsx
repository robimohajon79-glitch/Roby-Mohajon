
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PROFILE } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  const whatsappNumber = PROFILE.phone.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[60] group flex items-center justify-center"
      aria-label="Contact on WhatsApp"
    >
      <div className="absolute -inset-2 bg-emerald-500/20 rounded-full blur-xl group-hover:bg-emerald-500/40 transition-all duration-500 animate-pulse"></div>
      
      <div className="relative flex items-center gap-3 px-4 py-3 bg-emerald-500 text-white rounded-full shadow-2xl shadow-emerald-500/30 group-hover:scale-110 transition-all duration-500 ease-out">
        <MessageCircle size={28} className="group-hover:rotate-12 transition-transform duration-500" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[150px] transition-all duration-500 ease-in-out whitespace-nowrap font-bold tracking-tight">
          Chat on WhatsApp
        </span>
      </div>
      
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white dark:border-slate-950 rounded-full flex items-center justify-center">
        <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
      </div>
    </a>
  );
};

export default FloatingWhatsApp;
