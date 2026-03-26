
import React, { useState, useEffect } from 'react';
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
          <div className="animate-in fade-in duration-700">
            <Hero onNavigate={setCurrentView} />
            <Stats />
          </div>
        );
      case 'why':
        return <div className="animate-in slide-in-from-right-10 duration-500"><WhyProfessional /></div>;
      case 'about':
        return <div className="animate-in slide-in-from-right-10 duration-500"><About /></div>;
      case 'programs':
        return <div className="animate-in slide-in-from-right-10 duration-500"><Programs /></div>;
      case 'schedule':
        return <div className="animate-in slide-in-from-right-10 duration-500"><Schedule /></div>;
      case 'contact':
        return <div className="animate-in slide-in-from-right-10 duration-500"><Contact /></div>;
      default:
        return <Hero onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-200 selection:bg-red-600/30 selection:text-red-500 overflow-x-hidden">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main className="pt-20">
        {renderView()}
      </main>
      <Footer setView={setCurrentView} />
      <Chatbot />
    </div>
  );
};

export default App;