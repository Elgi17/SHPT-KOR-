
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-black overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(220,38,38,0.05)_0%,_transparent_50%)] pointer-events-none"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 relative w-full">
             <div className="absolute -inset-10 md:-inset-20 bg-red-600/10 rounded-full blur-[80px] md:blur-[120px] opacity-30 animate-pulse"></div>
             <div className="relative rounded-[40px] md:rounded-[60px] overflow-hidden border border-zinc-800 shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200" 
                  alt="Ambjentet e shkollës Shpt" 
                  className="w-full h-[350px] md:h-[650px] object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                  <h3 className="text-white font-black text-2xl md:text-4xl mb-3 tracking-tighter uppercase">Traditë që nga <span className="text-red-600">1972</span></h3>
                  <div className="w-16 md:w-20 h-1.5 bg-red-600 rounded-full"></div>
                </div>
             </div>
          </div>

          <div className="lg:w-1/2 space-y-8 md:space-y-12 animate-in slide-in-from-right-10 duration-1000">
            <div className="space-y-4 md:space-y-6">
              <h4 className="text-red-600 font-black uppercase tracking-[0.5em] text-[10px] md:text-xs text-center lg:text-left">Rreth Shpt Korçë</h4>
              <h2 className="text-3xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter uppercase text-center lg:text-left">
                Arsimim Cilësor për <span className="text-red-600">Sfidat</span> e tregut
              </h2>
            </div>
            
            <p className="text-zinc-500 text-lg md:text-xl leading-relaxed font-medium text-center lg:text-left">
              Shkolla Profesionale Teknike Korçë (Shpt) ka qenë një shtyllë në formimin e specialistëve teknikë në Shqipëri. Ne sigurojmë që nxënësit tanë të jenë të përgatitur përmes laboratorëve modernë dhe praktikave në industri.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
               <div className="flex gap-4 md:gap-6 p-6 md:p-8 bg-zinc-950/80 border border-zinc-900 rounded-[30px] md:rounded-[40px] hover:border-red-600/30 transition-all group backdrop-blur-md">
                  <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 bg-zinc-900 text-zinc-700 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-lg group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                    <i className="fas fa-award"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-black mb-1 text-base md:text-lg uppercase tracking-tight">Ekselencë</h4>
                    <p className="text-zinc-600 text-[10px] md:text-xs font-bold leading-relaxed">Certifikime kombëtare e ndërkombëtare.</p>
                  </div>
               </div>
               <div className="flex gap-4 md:gap-6 p-6 md:p-8 bg-zinc-950/80 border border-zinc-900 rounded-[30px] md:rounded-[40px] hover:border-red-600/30 transition-all group backdrop-blur-md">
                  <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 bg-zinc-900 text-zinc-700 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-lg group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                    <i className="fas fa-laptop-code"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-black mb-1 text-base md:text-lg uppercase tracking-tight">Inovacion</h4>
                    <p className="text-zinc-600 text-[10px] md:text-xs font-bold leading-relaxed">Teknologjitë më të fundit TIK.</p>
                  </div>
               </div>
               <div className="flex gap-4 md:gap-6 p-6 md:p-8 bg-zinc-950/80 border border-zinc-900 rounded-[30px] md:rounded-[40px] hover:border-red-600/30 transition-all group backdrop-blur-md">
                  <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 bg-zinc-900 text-zinc-700 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-lg group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                    <i className="fas fa-handshake"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-black mb-1 text-base md:text-lg uppercase tracking-tight">Partneritet</h4>
                    <p className="text-zinc-600 text-[10px] md:text-xs font-bold leading-relaxed">Mbi 90 kompani partnere.</p>
                  </div>
               </div>
               <div className="flex gap-4 md:gap-6 p-6 md:p-8 bg-zinc-950/80 border border-zinc-900 rounded-[30px] md:rounded-[40px] hover:border-red-600/30 transition-all group backdrop-blur-md">
                  <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 bg-zinc-900 text-zinc-700 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-lg group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-black mb-1 text-base md:text-lg uppercase tracking-tight">Punësim</h4>
                    <p className="text-zinc-600 text-[10px] md:text-xs font-bold leading-relaxed">90% punësohen menjëherë.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
