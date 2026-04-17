import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Download, User, ShieldCheck, RefreshCw, Trash2, Zap, Signal, Settings } from 'lucide-react';
import { PROFILE } from '../constants';

const Hero: React.FC = () => {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const STORAGE_KEY = 'profile.jpg';

  const getDirectImageUrl = (url: string) => {
    if (!url) return null;
    if (url.includes('drive.google.com')) {
      const match = url.match(/\/d\/([^/]+)/) || url.match(/id=([^&]+)/);
      if (match && match[1]) {
        const fileId = match[1];
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
      }
    }
    return url;
  };

  useEffect(() => {
    const savedImage = localStorage.getItem(STORAGE_KEY);
    if (savedImage) {
      setUserImage(savedImage);
    } else if (PROFILE.profileImage) {
      setUserImage(getDirectImageUrl(PROFILE.profileImage));
    }
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setImageError(false);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setUserImage(base64String);
        try {
          localStorage.setItem(STORAGE_KEY, base64String);
        } catch (e) {
          console.error("Storage error:", e);
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetToDefault = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageError(false);
    localStorage.removeItem(STORAGE_KEY);
    setUserImage(getDirectImageUrl(PROFILE.profileImage) || null);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-white dark:bg-slate-950">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[70%] h-[70%] bg-blue-600/5 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[60%] h-[60%] bg-emerald-500/5 rounded-full blur-[140px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" 
             style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 xl:gap-24">
          
          <div className="w-full lg:w-3/5 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-50 dark:bg-blue-900/10 border border-slate-200 dark:border-blue-500/20 text-slate-500 dark:text-blue-400 text-[9px] font-black tracking-[0.5em] uppercase mb-10">
              <span className="flex h-1.5 w-1.5 mr-3 rounded-full bg-blue-500 animate-pulse"></span>
              AI-Driven Electrical & Energy Systems
            </div>
            
            <div className="mb-10">
              <h1 className="font-heading text-7xl md:text-8xl xl:text-9xl font-black mb-8 leading-[0.82] tracking-tighter text-slate-900 dark:text-white">
                ROBY<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-500 to-emerald-500">
                  MOHAJON
                </span>
              </h1>
              <p className="text-xl md:text-2xl font-bold text-slate-600 dark:text-blue-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed tracking-wide uppercase mt-6">
                Integrating Electrical Engineering, Computer Engineering, and AI for next-generation energy systems
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-16">
              <a href="#research" className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center group text-base uppercase tracking-widest">
                Research Portfolio
                <ArrowRight className="ml-3 group-hover:translate-x-1.5 transition-transform" />
              </a>
              <button className="w-full sm:w-auto px-10 py-5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 hover:border-blue-500/50 font-bold rounded-2xl transition-all flex items-center justify-center group text-base text-slate-600 dark:text-slate-400">
                <Download className="mr-3 w-4 h-4" />
                Curriculum Vitae
              </button>
            </div>

            </div>

          {/* Portrait Column - NEW: FLOATING GLASS COMMAND CENTER */}
          <div className="w-full sm:w-4/5 md:w-3/4 lg:w-2/5 order-1 lg:order-2 relative group">
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
            
            <div className="relative z-10 w-full aspect-[4/5] max-w-[420px] mx-auto">
              <div 
                onClick={handleImageClick}
                className="relative h-full w-full bg-slate-200 dark:bg-slate-900 rounded-[4rem] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.5)] transition-all duration-1000 cursor-pointer group/photo"
              >
                {userImage && !imageError ? (
                  <>
                    <img 
                      src={userImage} 
                      alt={PROFILE.name} 
                      className="w-full h-full object-cover object-top transition-all duration-1000 group-hover/photo:scale-105" 
                      onError={() => setImageError(true)}
                    />
                    
                    {/* Action Controls - Keep for management but simplify */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover/photo:opacity-100 transition-all duration-300 z-50">
                       <button 
                         onClick={(e) => { e.stopPropagation(); handleImageClick(); }}
                         className="p-2 bg-black/50 backdrop-blur-md hover:bg-blue-600 text-white rounded-lg transition-all border border-white/10"
                         title="Change Photo"
                       >
                         <RefreshCw size={14} className={isUploading ? 'animate-spin' : ''} />
                       </button>
                       <button 
                         onClick={resetToDefault}
                         className="p-2 bg-black/50 backdrop-blur-md hover:bg-red-600 text-white rounded-lg transition-all border border-white/10"
                         title="Reset to Default"
                       >
                         <Trash2 size={14} />
                       </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 dark:text-slate-700">
                    <User size={120} strokeWidth={0.5} />
                    <p className="mt-4 text-[9px] font-black uppercase tracking-[0.8em]">UNAUTHENTICATED_ACCESS</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-20 hover:opacity-100 transition-all cursor-pointer group">
        <span className="text-[8px] font-black uppercase tracking-[1.5em] text-slate-400 mb-2 group-hover:text-blue-500 transition-colors">ACCESS_SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-500 to-transparent"></div>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;