import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import EducationSection from './components/EducationSection';
import PublicationsGrid from './components/PublicationsGrid';
import Milestones from './components/Milestones';
import ResearchGateSection from './components/ResearchGateSection';
import GoogleScholarSection from './components/GoogleScholarSection';
import ResearchImpact from './components/ResearchImpact';
import ExperienceSection from './components/ExperienceSection';
import TechnicalSkills from './components/TechnicalSkills';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen font-sans bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <main>
        <Hero />
        <About />
        <EducationSection />
        <PublicationsGrid />
        <Milestones />
        <ResearchGateSection />
        <GoogleScholarSection />
        <ResearchImpact />
        <ExperienceSection />
        <TechnicalSkills />
        <WhyMe />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;