
import React, { useRef } from 'react';
import { Program } from '../types';
import { PROGRAMS } from '../constants';

// Fixed Program type errors by removing local incorrect definition and using central constant
const ProgramsSlider: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const cardWidth = 404; // 380px (min-width) + 24px (gap)
      const { scrollLeft } = sliderRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - cardWidth 
        : scrollLeft + cardWidth;
      
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="py-24 bg-black border-t border-red-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-red-600">PROGRAMET</span> TONA
          </h2>
          <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full"></div>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto font-medium">
            Zbuloni gamën tonë të gjerë të programeve profesionale të certifikuara.
          </p>
        </div>

        <div className="relative group max-w-6xl mx-auto">
          {/* Enhanced Arrows */}
          <button 
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="absolute -left-6 md:-left-12 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-black border-2 border-red-600 text-red-600 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] active:scale-90"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="absolute -right-6 md:-right-12 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-black border-2 border-red-600 text-red-600 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] active:scale-90"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Slider Container */}
          <div 
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-10 px-4"
          >
            {PROGRAMS.map((prog, index) => (
              <div 
                key={prog.id}
                className="min-w-[300px] md:min-w-[380px] snap-center bg-[#0d0d0d] border border-gray-900 p-10 rounded-3xl hover:border-red-600/50 transition-all duration-500 group/card relative overflow-hidden"
              >
                {/* Decorative background number - Fixed by using index + 1 as IDs are strings in central constant */}
                <div className="absolute -bottom-4 -right-4 text-9xl font-black text-white/[0.02] pointer-events-none select-none">
                  0{index + 1}
                </div>
                
                <div className="w-16 h-16 bg-red-600/10 border border-red-600/30 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover/card:bg-red-600 group-hover/card:scale-110 transition-all duration-300">
                  {/* Fixed icon rendering to use FontAwesome icons from constants */}
                  <i className={`fas ${prog.icon}`}></i>
                </div>
                
                {/* Fixed property access: title -> name */}
                <h3 className="text-2xl font-bold text-red-600 mb-4 tracking-tight group-hover/card:translate-x-1 transition-transform">
                  {prog.name}
                </h3>
                
                {/* Fixed property access: description -> shortDescription */}
                <p className="text-gray-400 leading-relaxed min-h-[80px]">
                  {prog.shortDescription}
                </p>
                
                <div className="mt-10 pt-6 border-t border-gray-900 flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Profile: {prog.duration}</span>
                  <button className="text-red-600 font-bold flex items-center gap-2 group-hover/card:gap-4 transition-all">
                    Detajet <span className="text-xl">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSlider;
