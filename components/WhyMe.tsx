import React from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, 
  Zap, 
  BrainCircuit, 
  CloudLightning, 
  PenTool, 
  Search 
} from 'lucide-react';

const WhyMe: React.FC = () => {
  const points = [
    {
      title: "Electrical Engineering Foundations",
      desc: "Proficient in Power Systems analysis, High-Frequency Electrical Machines, and Magnetic components. Grounded in core energy conversion principles and hardware design.",
      icon: <Zap className="text-blue-600 dark:text-blue-400" />
    },
    {
      title: "ECE & Computational Integration",
      desc: "Integration of Control Systems with computational modeling tools to bridge the gap between theoretical electrical hardware and software implementations.",
      icon: <Cpu className="text-slate-600 dark:text-slate-400" />
    },
    {
      title: "AI/ML in Engineering Systems",
      desc: "Application of Neural Networks and Explainable AI (XAI) to optimize and forecast performance within complex engineering environments and power grids.",
      icon: <BrainCircuit className="text-indigo-600 dark:text-indigo-400" />
    },
    {
      title: "Sustainable Power Technologies",
      desc: "Experience in modeling and designing Renewable Energy systems, specifically focusing on BIPV and Floating Solar PV infrastructure at a technical level.",
      icon: <CloudLightning className="text-emerald-600 dark:text-emerald-400" />
    },
    {
      title: "Simulation & Design Verification",
      desc: "Methodical use of simulation frameworks for modeling physical phenomena and verifying system-level reliability through evidence-based engineering data.",
      icon: <PenTool className="text-amber-600 dark:text-amber-400" />
    },
    {
      title: "Analytical Research Mindset",
      desc: "Focused on continuous learning, rigorous documentation, and systematic problem solving—prepared for the intellectual demands of PhD research.",
      icon: <Search className="text-purple-600 dark:text-purple-400" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="academic-profile" className="py-24 bg-white dark:bg-slate-950 overflow-hidden border-y border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto mb-20 text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 mb-4 opacity-80">
            PhD Admission Preparation
          </h2>
          <h3 className="font-heading text-4xl font-bold text-slate-900 dark:text-white mb-6">
            Why Work With Me?
          </h3>
          <div className="h-1 w-20 bg-blue-600 dark:bg-blue-500 mx-auto mb-8"></div>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            A research-oriented profile focused on fundamental electrical principles, computational modeling, and the integration of artificial intelligence for resilient energy systems.
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {points.map((point, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="group bg-slate-50 dark:bg-slate-900/40 p-10 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="mb-6 p-4 bg-white dark:bg-slate-800 rounded-xl inline-block shadow-sm group-hover:shadow-md transition-shadow">
                {React.cloneElement(point.icon as React.ReactElement<any>, { size: 28 })}
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {point.title}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyMe;