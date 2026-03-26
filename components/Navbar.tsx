
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewType } from '../App';

interface NavbarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; view: ViewType }[] = [
    { name: 'Kreu', view: 'home' },
    { name: 'Pse Profesionale?', view: 'why' },
    { name: 'Rreth Nesh', view: 'about' },
    { name: 'Programet', view: 'programs' },
    { name: 'Orari', view: 'schedule' },
    { name: 'Kontakt', view: 'contact' },
  ];

  const handleNavClick = (view: ViewType) => {
    setView(view);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md py-4 shadow-2xl border-b border-zinc-900' : 'bg-transparent py-6'} pt-safe`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => handleNavClick('home')}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,0,0,0.5)] group-hover:shadow-[0_0_30px_rgba(255,0,0,0.8)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border border-[#FF0000]/30 overflow-hidden shrink-0 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF0000]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-[#FF0000] to-[#CC0000] blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
            <img 
              src="https://img.icons8.com/3d-fluency/512/laptop.png" 
              alt="Logo Shpt Korçë" 
              className="w-full h-full object-contain p-2 relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="block ml-1">
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 font-black text-sm md:text-lg leading-tight uppercase tracking-widest">Shpt Korçë</h1>
            <p className="text-[#FF0000] text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] hidden sm:block">Profesionistët e Rinj</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link, index) => (
            <motion.button 
              key={link.name} 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick(link.view)}
              className={`font-bold transition-all text-[11px] uppercase tracking-widest px-4 py-2 rounded-xl ${
                currentView === link.view 
                ? 'bg-[#FF0000] text-white shadow-xl shadow-[#FF0000]/20' 
                : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </motion.button>
          ))}
        </div>

        <button 
          className="md:hidden text-[#FF0000] text-xl p-2.5 bg-zinc-900/50 rounded-lg active:scale-90 transition-transform"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden absolute top-full left-0 right-0 bg-black border-b border-zinc-900 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-2 pb-safe">
              {navLinks.map((link, index) => (
                <motion.button 
                  key={link.name} 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * index }}
                  onClick={() => handleNavClick(link.view)}
                  className={`text-left font-black text-sm py-4 px-6 rounded-2xl transition-all uppercase tracking-widest ${currentView === link.view ? 'bg-[#FF0000] text-white' : 'text-zinc-300 hover:bg-zinc-900'}`}
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .pt-safe {
          padding-top: env(safe-area-inset-top);
        }
      `}} />
    </motion.nav>
  );
};

export default Navbar;
