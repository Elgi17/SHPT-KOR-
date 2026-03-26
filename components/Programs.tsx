
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS } from '../constants';
import { Program } from '../types';
import ProgramModal from './ProgramModal';

const Programs: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    const timer = setTimeout(checkScroll, 100);
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('resize', checkScroll);
      clearTimeout(timer);
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const isMobile = window.innerWidth < 768;
      const cardWidth = isMobile ? 320 + 32 : 400 + 32;
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScroll, 500);
    }
  };

  return (
    <section id="programs" className="relative py-16 md:py-32 bg-black overflow-hidden border-t border-[#FF0000]/10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-24"
        >
          <h2 className="text-3xl md:text-7xl font-black text-[#FF0000] mb-4 md:mb-6 inline-block relative tracking-tighter uppercase">
            PROGRAMET TONA
            <motion.span 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-4 left-0 h-1.5 md:h-2.5 bg-[#FF0000] rounded-full"
            ></motion.span>
          </h2>
          <p className="text-zinc-500 mt-8 md:mt-12 max-w-2xl mx-auto text-lg md:text-xl font-medium opacity-80">
            Zbuloni drejtimet tona profesionale me standardet më të larta të kohës.
          </p>
        </motion.div>

        <div className="relative group max-w-[1400px] mx-auto">
          <button 
            onClick={() => scroll('left')}
            className={`absolute -left-4 md:-left-16 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 bg-zinc-900/90 backdrop-blur-xl border-2 border-[#FF0000] text-[#FF0000] rounded-full flex items-center justify-center transition-all hover:bg-[#FF0000] hover:text-white hover:scale-110 shadow-[0_0_20px_rgba(255,0,0,0.3)] active:scale-95 ${!canScrollLeft ? 'opacity-0 invisible pointer-events-none' : 'opacity-100 visible'}`}
          >
            <i className="fas fa-chevron-left text-lg md:text-xl"></i>
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className={`absolute -right-4 md:-right-16 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 bg-zinc-900/90 backdrop-blur-xl border-2 border-[#FF0000] text-[#FF0000] rounded-full flex items-center justify-center transition-all hover:bg-[#FF0000] hover:text-white hover:scale-110 shadow-[0_0_20px_rgba(255,0,0,0.3)] active:scale-95 ${!canScrollRight ? 'opacity-0 invisible pointer-events-none' : 'opacity-100 visible'}`}
          >
            <i className="fas fa-chevron-right text-lg md:text-xl"></i>
          </button>

          <div 
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-16 px-4 scroll-smooth"
          >
            {PROGRAMS.map((program, index) => (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedProgram(program)}
                className="min-w-[300px] md:min-w-[400px] snap-center bg-zinc-950 border border-zinc-900 rounded-[35px] md:rounded-[40px] p-8 md:p-10 hover:border-red-600/50 transition-all duration-500 cursor-pointer group flex flex-col h-[480px] md:h-[550px] relative overflow-hidden shadow-2xl"
              >
                <div className="absolute -top-4 -right-4 text-8xl md:text-9xl font-black text-[#FF0000] opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                  0{index + 1}
                </div>
                
                <div className="w-16 h-16 md:w-20 md:h-20 bg-zinc-900 text-[#FF0000] border border-zinc-800 rounded-2xl flex items-center justify-center text-3xl md:text-4xl mb-8 md:mb-10 group-hover:bg-[#FF0000] group-hover:text-white transition-all">
                  <i className={`fas ${program.icon}`}></i>
                </div>

                <h3 className="text-2xl md:text-3xl font-black text-white mb-4 md:mb-6 group-hover:text-[#FF0000] transition-colors uppercase">
                  {program.name}
                </h3>

                <p className="text-zinc-500 leading-relaxed text-base md:text-lg mb-6 md:mb-8">
                  {program.shortDescription}
                </p>

                <div className="mt-auto flex justify-between items-center">
                  <span className="text-[10px] md:text-xs font-black text-[#FF0000] uppercase tracking-widest">{program.duration}</span>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl border border-zinc-800 flex items-center justify-center text-zinc-500 group-hover:bg-[#FF0000] group-hover:text-white group-hover:border-[#FF0000] transition-all">
                    <i className="fas fa-arrow-right text-sm md:text-base"></i>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProgram && (
          <ProgramModal program={selectedProgram} onClose={() => setSelectedProgram(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Programs;
