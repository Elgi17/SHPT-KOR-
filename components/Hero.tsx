
import React from 'react';
import { motion } from 'motion/react';
import { ViewType } from '../App';
import { PROGRAMS } from '../constants';

interface HeroProps {
  onNavigate: (view: ViewType) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  // Pozicione të kalkuluara saktë për të shmangur mbivendosjen (Spaced out layout)
  const floatingPositions = [
    { top: '2%', left: '8%', color: 'bg-[#FF0000]', shadow: 'shadow-[#FF0000]/50', delay: 0, duration: 5 },
    { top: '10%', right: '6%', color: 'bg-blue-600', shadow: 'shadow-blue-500/50', delay: 0.2, duration: 6 },
    { bottom: '12%', left: '12%', color: 'bg-emerald-600', shadow: 'shadow-emerald-500/50', delay: 0.4, duration: 4.5 },
    { top: '48%', left: '-12%', color: 'bg-amber-600', shadow: 'shadow-amber-500/50', delay: 0.6, duration: 7 },
    { bottom: '35%', right: '-8%', color: 'bg-indigo-600', shadow: 'shadow-indigo-500/50', delay: 0.8, duration: 5.5 },
    { bottom: '2%', right: '12%', color: 'bg-purple-600', shadow: 'shadow-purple-500/50', delay: 1.0, duration: 5 },
    { top: '72%', left: '-5%', color: 'bg-cyan-600', shadow: 'shadow-cyan-500/50', delay: 1.2, duration: 6.5 }
  ];

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center bg-black overflow-hidden pt-24 pb-12 md:pt-20">
      {/* Background Glows & Patterns */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_1px,_transparent_1px)] bg-[size:24px_24px]"></div>
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#FF0000]/10 rounded-full blur-[80px] md:blur-[120px]"
        ></motion.div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.12, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 -right-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px]"
        ></motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          
          {/* Text Content - Left Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 space-y-6 md:space-y-8 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full backdrop-blur-md">
              <span className="w-2 h-2 bg-[#FF0000] rounded-full animate-ping"></span>
              <span className="text-zinc-400 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">Shpt Korçë • Digital Future</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[1] md:leading-[0.9] tracking-tighter uppercase relative">
              <span className="absolute -inset-4 bg-[#FF0000]/20 blur-3xl rounded-full -z-10 animate-pulse"></span>
              <span className="text-[#FF0000]">Kthe</span> pasionin <br className="hidden md:block" />
              në <span className="text-[#FF0000]">profesion</span>
            </h1>

            <p className="text-lg md:text-2xl text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Në Shkollën Profesionale Teknike Korçë, teknologjia, dizajni dhe aftësitë praktike të çojnë drejt suksesit. Fillo sot rrugën tënde drejt një karriere të sigurt.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-[#FF0000] hover:bg-[#CC0000] text-white font-black rounded-2xl transition-all shadow-[0_20px_50px_rgba(255,0,0,0.4)] uppercase tracking-wider text-xs md:text-sm flex items-center justify-center gap-3 group"
              >
                Regjistrohu Tani
                <i className="fas fa-user-plus group-hover:translate-x-1 transition-transform"></i>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('programs')}
                className="w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-zinc-800 hover:border-[#FF0000] text-white font-black rounded-2xl transition-all uppercase tracking-wider text-xs md:text-sm"
              >
                Eksploro Drejtimet
              </motion.button>
            </div>
          </motion.div>

          {/* Image Content - Right Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:w-1/2 relative py-10 md:py-20 w-full"
          >
            <div className="relative group max-w-[300px] sm:max-w-[400px] md:max-w-[500px] mx-auto">
              
              {/* Subtle Side Glow Effects */}
              <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-40 h-[90%] bg-[#FF0000]/15 blur-[100px] rounded-full animate-pulse z-0"></div>
              <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-40 h-[90%] bg-blue-600/15 blur-[100px] rounded-full animate-pulse delay-700 z-0"></div>

              {/* Main Photo Wrapper */}
              <motion.div 
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 p-2 md:p-3 bg-white/5 backdrop-blur-md rounded-[60px] md:rounded-[120px] border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] transition-all duration-500 group-hover:border-[#FF0000]/30"
              >
                <img 
                  src="https://img.freepik.com/free-photo/view-3d-man-using-laptop_23-2150709818.jpg" 
                  alt="Student i Shptk duke punuar në laptop" 
                  className="w-full h-[380px] sm:h-[480px] md:h-[650px] object-cover rounded-[55px] md:rounded-[115px] transition-transform duration-1000 group-hover:scale-[1.03] relative z-0"
                />
                
                {/* Balanced and Spaced Floating Program Icons */}
                {PROGRAMS.map((prog, i) => {
                  const pos = floatingPositions[i % floatingPositions.length];
                  return (
                    <motion.button 
                      key={prog.id}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      animate={{ 
                        y: [0, -15, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        delay: 0.5 + pos.delay,
                        type: "spring",
                        y: { duration: pos.duration, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: pos.duration * 1.2, repeat: Infinity, ease: "easeInOut" }
                      }}
                      onClick={() => onNavigate('programs')}
                      className={`absolute z-50 group/icon flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 md:w-18 md:h-18 rounded-2xl md:rounded-3xl shadow-2xl border border-white/20 transition-all duration-500 hover:scale-125 hover:z-[60] ${pos.color} ${pos.shadow} text-white`}
                      style={{
                        top: pos.top,
                        left: pos.left,
                        right: pos.right,
                        bottom: pos.bottom,
                      }}
                      title={prog.name}
                    >
                      <i className={`fas ${prog.icon} text-lg md:text-3xl`}></i>
                    </motion.button>
                  );
                })}
              </motion.div>

              {/* Bottom Shadow for depth */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[90%] h-16 bg-black/80 blur-[60px] rounded-full pointer-events-none"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
