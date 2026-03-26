
import React from 'react';
import { motion } from 'motion/react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Nxënës Aktivë', value: '450+', icon: 'fa-user-graduate' },
    { label: 'Mësues & Instruktorë', value: '40+', icon: 'fa-chalkboard-user' },
    { label: 'Drejtime Studimi', value: '7', icon: 'fa-building-columns' },
    { label: 'Kompani Partnerë', value: '90+', icon: 'fa-handshake' },
  ];

  return (
    <section className="py-12 lg:py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center p-8 lg:p-14 bg-zinc-950/50 border border-zinc-900 rounded-[35px] lg:rounded-[50px] hover:border-red-600/40 transition-all group shadow-2xl backdrop-blur-sm"
            >
              <div className="text-zinc-800 text-2xl lg:text-4xl mb-6 lg:mb-10 group-hover:text-red-600 group-hover:scale-125 transition-all duration-700 ease-out">
                <i className={`fas ${s.icon}`}></i>
              </div>
              <div className="text-4xl lg:text-6xl font-black text-white mb-2 lg:mb-4 tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                {s.value}
              </div>
              <div className="text-zinc-600 text-[8px] lg:text-[10px] font-black uppercase tracking-[0.3em] lg:tracking-[0.5em] group-hover:text-red-500 transition-colors">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
