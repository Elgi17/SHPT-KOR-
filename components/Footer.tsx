
import React from 'react';
import { motion } from 'motion/react';
import { SCHOOL_INFO, PROGRAMS } from '../constants';
import { ViewType } from '../App';

interface FooterProps {
  setView: (view: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  const handleNav = (view: ViewType) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Kontrollojmë nëse jemi në localhost për të shfaqur ndihmën e rrjetit
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  return (
    <footer id="contact" className="bg-black pt-20 pb-10 pb-safe border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-white via-slate-100 to-zinc-200 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,0,0,0.4)] hover:shadow-[0_0_25px_rgba(255,0,0,0.7)] hover:scale-110 hover:-rotate-6 transition-all duration-300 border border-white/50 overflow-hidden relative group cursor-pointer">
                <div className="absolute inset-0 bg-[#FF0000]/5 group-hover:bg-[#FF0000]/10 transition-colors"></div>
                <img 
                  src="https://img.icons8.com/3d-fluency/512/laptop.png" 
                  alt="Logo SHPT Korçë" 
                  className="w-full h-full object-contain p-2 relative z-10 drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-[#FF0000] font-bold text-xl uppercase tracking-wider">SHPT KORÇË</h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Arsimim cilësor për profesionet e së ardhmes. Me më shumë se 50 vjet përvojë në arsimimin teknik.
            </p>
            <div className="flex gap-4">
              <a href={SCHOOL_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href={SCHOOL_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href={SCHOOL_INFO.social.maps} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-all">
                <i className="fas fa-map-marker-alt"></i>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="text-white font-bold text-lg uppercase tracking-wider">Lidhje të Shpejta</h4>
            <ul className="space-y-3">
              {[
                { name: 'Kreu', view: 'home' as ViewType },
                { name: 'Pse Profesionale?', view: 'why' as ViewType },
                { name: 'Rreth Nesh', view: 'about' as ViewType },
                { name: 'Programet', view: 'programs' as ViewType },
                { name: 'Orari', view: 'schedule' as ViewType }
              ].map(l => (
                <li key={l.name}>
                  <button 
                    onClick={() => handleNav(l.view)}
                    className="text-slate-400 hover:text-[#FF0000] transition-colors text-sm flex items-center gap-2"
                  >
                    <i className="fas fa-chevron-right text-[10px] text-[#FF0000]"></i> {l.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-white font-bold text-lg uppercase tracking-wider">Programet</h4>
            <ul className="space-y-2">
              {PROGRAMS.map(p => (
                <li key={p.id}>
                  <button 
                    onClick={() => handleNav('programs')}
                    className="text-slate-400 hover:text-[#FF0000] transition-colors text-xs flex items-center gap-2 text-left"
                  >
                    <i className="fas fa-chevron-right text-[8px] text-[#FF0000] shrink-0"></i> {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <h4 className="text-white font-bold text-lg uppercase tracking-wider">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start group">
                <i className="fas fa-map-marker-alt text-[#FF0000] mt-1"></i>
                <a 
                  href={SCHOOL_INFO.social.maps} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-slate-400 text-sm hover:text-[#FF0000] transition-colors"
                >
                  {SCHOOL_INFO.address}
                </a>
              </li>
              <li className="flex gap-3 items-start group">
                <i className="fas fa-phone text-[#FF0000] mt-1"></i>
                <a 
                  href={`tel:${SCHOOL_INFO.phone.replace(/\s/g, '')}`} 
                  className="text-slate-400 text-sm hover:text-[#FF0000] transition-colors"
                >
                  {SCHOOL_INFO.phone}
                </a>
              </li>
              <li className="flex gap-3 items-start group">
                <i className="fas fa-envelope text-[#FF0000] mt-1"></i>
                <a 
                  href={`mailto:${SCHOOL_INFO.email}`} 
                  className="text-slate-400 text-sm hover:text-[#FF0000] transition-colors"
                >
                  {SCHOOL_INFO.email}
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="pt-10 border-t border-zinc-900 text-center relative">
          {/* Dev Helper for Mobile Connection */}
          {isLocalhost && (
            <div className="mb-8 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl max-w-md mx-auto animate-pulse hover:animate-none transition-all">
              <p className="text-red-500 text-[10px] font-black uppercase tracking-widest mb-2">Për zhvilluesit: Hapeni në Telefon</p>
              <p className="text-zinc-500 text-[11px] leading-relaxed">
                Shkruani adresën IP të kompjuterit tuaj në browser-in e telefonit. <br/>
                Shembull: <span className="text-white font-mono">http://192.168.1.XX:3000</span>
              </p>
            </div>
          )}

          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} Shkolla Profesionale Teknike Korçë. Të gjitha të drejtat e rezervuara.
          </p>
          <div className="mt-4 flex justify-center gap-4 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
            <span>Inovacion</span>
            <span className="text-[#FF0000]">•</span>
            <span>Traditë</span>
            <span className="text-[#FF0000]">•</span>
            <span>Profesionalizëm</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
