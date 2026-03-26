
import React from 'react';

const WhyProfessional: React.FC = () => {
  const benefits = [
    { title: 'Punësim i Shpejtë', desc: '85% e diplomuarve tanë gjejnë punë brenda 6 muajve.', icon: 'fa-briefcase' },
    { title: 'Praktikë Reale', desc: '60% e kohës së mësimit shpenzohet në laboratore moderne.', icon: 'fa-hands-helping' },
    { title: 'Certifikime', desc: 'Diploma Europass që njihen në të gjithë Europën.', icon: 'fa-graduation-cap' },
    { title: 'Specializim', desc: 'Përgatitje për profesionet më të kërkuara në treg.', icon: 'fa-user-tie' },
  ];

  return (
    <section id="why" className="py-12 md:py-24 bg-black border-y border-red-900/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-red-600 mb-4 inline-block relative uppercase tracking-tighter">
            PSE TË ZGJIDHNI <span className="text-white">SHPT KORÇË?</span>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1.5 bg-red-600 rounded-full"></span>
          </h2>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
          <div className="lg:w-1/2 relative group w-full">
            <div className="absolute -inset-4 bg-red-600/5 rounded-[40px] blur-3xl group-hover:bg-red-600/10 transition-all"></div>
            <div className="relative rounded-[32px] overflow-hidden border border-white/5 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200" 
                alt="Studentët në praktikë" 
                className="w-full h-[300px] md:h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-6 md:p-8">
                <div className="bg-black/80 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/10 w-full">
                  <p className="text-white font-bold text-sm md:text-lg italic">"Aftësia teknike është monedha më e fortë e tregut sot."</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8 md:space-y-10 w-full">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-black text-white mb-4 md:mb-6 uppercase tracking-tight">
                Avantazhet e <span className="text-red-600">Arsimimit</span> Profesional
              </h3>
              <p className="text-zinc-500 text-base md:text-lg leading-relaxed font-medium">
                Shkolla Profesionale Teknike Korçë ofron një alternativë praktike dhe efektive ndaj arsimimit tradicional. Zgjidhja e duhur për karrierën tuaj.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {benefits.map((b, i) => (
                <div key={i} className="p-6 md:p-8 bg-zinc-950 border border-zinc-900 rounded-3xl hover:border-red-600/50 transition-all group shadow-xl">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-zinc-900 text-zinc-600 rounded-xl md:rounded-2xl flex items-center justify-center text-xl md:text-2xl mb-4 md:mb-6 group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg shadow-black">
                    <i className={`fas ${b.icon}`}></i>
                  </div>
                  <h4 className="text-white font-black mb-2 group-hover:text-red-600 transition-colors uppercase tracking-tight text-sm md:text-base">{b.title}</h4>
                  <p className="text-zinc-600 text-[9px] md:text-[10px] font-bold uppercase tracking-widest leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyProfessional;
