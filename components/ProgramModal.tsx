
import React from 'react';
import { Program } from '../types';

interface ProgramModalProps {
  program: Program | null;
  onClose: () => void;
}

const ProgramModal: React.FC<ProgramModalProps> = ({ program, onClose }) => {
  if (!program) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-zinc-950 sm:bg-zinc-900 border-0 sm:border border-zinc-800 rounded-none sm:rounded-[40px] w-full max-w-5xl h-full sm:max-h-[92vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 no-scrollbar relative">
        
        {/* Header Sticky */}
        <div className="sticky top-0 bg-zinc-950/90 sm:bg-zinc-900/80 backdrop-blur-xl p-5 sm:p-8 flex justify-between items-center border-b border-zinc-800 z-10 pt-safe">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#FF0000] rounded-xl sm:rounded-2xl flex items-center justify-center text-white text-xl sm:text-3xl shadow-xl shadow-[#FF0000]/20">
              <i className={`fas ${program.icon}`}></i>
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tighter">{program.name}</h2>
              <p className="text-[#FF0000] font-bold uppercase tracking-[0.2em] text-[8px] sm:text-[10px] mt-1">Drejtim Profesional Shptk</p>
            </div>
          </div>
          <button onClick={onClose} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-800 hover:bg-[#FF0000] text-white flex items-center justify-center transition-all group">
            <i className="fas fa-times text-base sm:text-xl group-hover:rotate-90 transition-transform"></i>
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-12 sm:space-y-16">
          
          <div className="grid lg:grid-cols-5 gap-8 sm:gap-12">
            
            <div className="lg:col-span-3 space-y-10 sm:space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {program.gallery.map((item, i) => (
                  <div key={i} className="group relative rounded-[20px] sm:rounded-[24px] overflow-hidden aspect-video shadow-2xl border border-zinc-800 bg-zinc-800">
                    <img 
                      src={item.image} 
                      alt={item.caption} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex items-end p-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-[8px] sm:text-[10px] font-black uppercase tracking-widest bg-[#FF0000] px-3 py-1.5 rounded-full">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="prose prose-invert max-w-none">
                <h3 className="text-white font-black text-xl sm:text-2xl mb-4 uppercase tracking-tight">Përshkrimi i Programit</h3>
                <p className="text-zinc-500 text-base sm:text-lg leading-relaxed">{program.fullDescription}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section>
                  <h3 className="text-white font-black text-lg sm:text-xl mb-4 sm:mb-6 flex items-center gap-3 uppercase">
                    <i className="fas fa-layer-group text-[#FF0000]"></i> Profilet
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {program.subjects.map(s => (
                      <span key={s} className="bg-zinc-900 text-zinc-400 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-[9px] sm:text-xs font-bold border border-zinc-800 uppercase tracking-tight">
                        {s}
                      </span>
                    ))}
                  </div>
                </section>
                
                <section>
                  <h3 className="text-white font-black text-lg sm:text-xl mb-4 sm:mb-6 flex items-center gap-3 uppercase">
                    <i className="fas fa-star text-[#FF0000]"></i> Karakteristikat
                  </h3>
                  <ul className="space-y-2 sm:space-y-3">
                    {program.features.map(f => (
                      <li key={f} className="text-zinc-500 text-xs sm:text-sm flex items-center gap-3 font-bold uppercase tracking-tight">
                        <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full shrink-0"></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6 sm:space-y-8">
              <div className="bg-zinc-950 p-6 sm:p-8 rounded-[30px] sm:rounded-[40px] border border-zinc-900 shadow-xl space-y-8">
                 <div>
                    <h4 className="text-zinc-600 font-black uppercase text-[9px] tracking-[0.3em] mb-3">Kohëzgjatja</h4>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-[#FF0000]">
                        <i className="fas fa-clock text-lg"></i>
                      </div>
                      <p className="text-white font-black text-2xl sm:text-3xl tracking-tighter uppercase">{program.duration}</p>
                    </div>
                 </div>

                 <div className="h-px bg-zinc-900"></div>

                 <div>
                    <h4 className="text-zinc-600 font-black uppercase text-[9px] tracking-[0.3em] mb-4">Mundësi Punësimi</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {program.jobs.map(j => (
                        <div key={j} className="flex items-center gap-3 bg-zinc-900/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-zinc-900">
                          <i className="fas fa-check-circle text-[#FF0000] text-xs"></i>
                          <span className="text-zinc-400 text-[10px] sm:text-sm font-bold uppercase tracking-tight">{j}</span>
                        </div>
                      ))}
                    </div>
                 </div>

                 <div className="h-px bg-zinc-900"></div>

                 <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {program.stats.map((s, i) => (
                      <div key={i} className="bg-zinc-900 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-zinc-800 text-center">
                        <i className={`fas ${s.icon} text-[#FF0000] text-base sm:text-xl mb-2 sm:mb-3`}></i>
                        <div className="text-xl sm:text-2xl font-black text-white">{s.number}</div>
                        <div className="text-[8px] sm:text-[9px] text-zinc-600 font-black uppercase tracking-widest mt-1">{s.text}</div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10 border-t border-zinc-800 text-center bg-zinc-950/50 pb-safe">
           <button 
             onClick={onClose}
             className="w-full sm:w-auto px-10 py-4 bg-[#FF0000] hover:bg-[#CC0000] text-white font-black rounded-xl sm:rounded-2xl transition-all shadow-xl shadow-[#FF0000]/20 active:scale-95 uppercase tracking-widest text-xs sm:text-sm"
           >
             Mbyll Detajet
           </button>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .pt-safe { padding-top: env(safe-area-inset-top); }
        .pb-safe { padding-bottom: env(safe-area-inset-bottom); }
      `}} />
    </div>
  );
};

export default ProgramModal;
