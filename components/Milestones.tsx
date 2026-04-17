import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Award, 
  Presentation, 
  Mic, 
  X, 
  Maximize2,
  FileCheck
} from 'lucide-react';
import { MILESTONES } from '../constants';
import { getDirectImageUrl } from '../utils';

const MilestoneIcon: React.FC<{ name: string; size?: number }> = ({ name, size = 24 }) => {
  switch (name) {
    case 'Trophy': return <Trophy size={size} />;
    case 'Award': return <Award size={size} />;
    case 'Presentation': return <Presentation size={size} />;
    case 'Mic': return <Mic size={size} />;
    default: return <FileCheck size={size} />;
  }
};

const Milestones: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageClick = (imageUrl: string) => {
    setSelectedImage(getDirectImageUrl(imageUrl));
  };

  return (
    <section id="milestones" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-black tracking-tight text-slate-900 dark:text-white"
          >
            Milestones
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-blue-600 mt-4 rounded-full"
          />
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {MILESTONES.map((milestone, index) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className={`relative group rounded-[3rem] p-8 md:p-16 border transition-all duration-700 backdrop-blur-sm ${
                milestone.featured 
                  ? 'bg-gradient-to-br from-white to-blue-50/30 dark:from-slate-900/60 dark:to-blue-900/10 border-blue-200 dark:border-blue-800/50 shadow-2xl shadow-blue-500/10 scale-[1.02]' 
                  : 'bg-white dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/50'
              } hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] ${
                index % 2 === 0 ? 'hover:border-blue-500/20' : 'hover:border-emerald-500/20'
              }`}
            >
              <div className={`flex flex-col gap-8 md:items-start ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Content Side - Smaller Focus */}
                <div className="w-full md:w-3/12 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl shadow-inner transition-transform duration-500 group-hover:scale-110 ${
                      index % 2 === 0 
                        ? 'bg-blue-50/50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                        : 'bg-emerald-50/50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
                    }`}>
                      <MilestoneIcon name={milestone.icon} size={20} />
                    </div>
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-500">
                    {milestone.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm leading-relaxed mb-6 opacity-80 group-hover:opacity-100 transition-opacity duration-500 font-medium">
                    {milestone.description}
                  </p>

                  <button 
                    onClick={() => handleImageClick(milestone.image)}
                    className="inline-flex items-center px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-xl hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all shadow-sm group/btn text-[10px] uppercase tracking-wider"
                  >
                    Expand
                    <Maximize2 size={12} className="ml-2 group-hover/btn:rotate-12 transition-transform" />
                  </button>
                </div>

                {/* Image Side - Main Focus (Larger) */}
                <div className="w-full md:w-9/12 space-y-6">
                  <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl group/img-cont aspect-video">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-10 opacity-0 group-hover/img-cont:opacity-100 transition-opacity flex items-end p-6">
                      <span className="text-white text-sm font-semibold tracking-wider bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">Click to enlarge</span>
                    </div>
                    <img 
                      src={getDirectImageUrl(milestone.image)} 
                      alt={milestone.title}
                      referrerPolicy="no-referrer"
                      onClick={() => handleImageClick(milestone.image)}
                      className="w-full h-full object-cover cursor-pointer transition-transform duration-1000 group-hover/img-cont:scale-105"
                    />
                  </div>
                  
                  {milestone.additionalImages && milestone.additionalImages.length > 0 && (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                      {milestone.additionalImages.map((img, idx) => (
                        <div key={idx} className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl group/sub-img aspect-video">
                          <img 
                            src={getDirectImageUrl(img)} 
                            alt={`${milestone.title} additional ${idx}`}
                            referrerPolicy="no-referrer"
                            onClick={() => handleImageClick(img)}
                            className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover/sub-img:scale-110"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for viewing images */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors z-50 backdrop-blur-md"
              >
                <X size={24} />
              </button>
              <div className="w-full h-full overflow-auto flex items-center justify-center p-4">
                <img 
                  src={selectedImage} 
                  alt="Full milestone view" 
                  className="max-w-full max-h-full object-contain rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Milestones;
