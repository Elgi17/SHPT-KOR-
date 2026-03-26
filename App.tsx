
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyProfessional from './components/WhyProfessional';
import Stats from './components/Stats';
import About from './components/About';
import Programs from './components/Programs';
import Schedule from './components/Schedule';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Contact from './components/Contact';

export type ViewType = 'home' | 'programs' | 'schedule' | 'contact' | 'why' | 'about';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');

  // Sigurohemi që faqja të skrollohet lart sa herë ndërrojmë pamjen
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <motion.div 
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero onNavigate={setCurrentView} />
            <Stats />
          </motion.div>
        );
      case 'why':
        return (
          <motion.div 
            key="why"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <WhyProfessional />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div 
            key="about"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <About />
          </motion.div>
        );
      case 'programs':
        return (
          <motion.div 
            key="programs"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Programs />
          </motion.div>
        );
      case 'schedule':
        return (
          <motion.div 
            key="schedule"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Schedule />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div 
            key="contact"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Contact />
          </motion.div>
        );
      default:
        return <Hero onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 selection:bg-red-600/30 selection:text-red-500 overflow-x-hidden">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main className="pt-20">
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </main>
      <Footer setView={setCurrentView} />
      <Chatbot />
    </div>
  );
};

export default App;
