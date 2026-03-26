
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLASS_DATA, TEACHERS_MAP } from '../constants';

const Schedule: React.FC = () => {
  const classes = useMemo(() => Object.keys(CLASS_DATA).sort(), []);
  
  const branches = [
    { id: 'all', name: 'Të Gjitha', icon: 'fa-list' },
    { id: 'TIK', name: 'TIK', icon: 'fa-laptop-code' },
    { id: 'M', name: 'Mekanikë', icon: 'fa-gears' },
    { id: 'E', name: 'Elektro', icon: 'fa-bolt' },
    { id: 'N', name: 'Ndërtim', icon: 'fa-trowel-bricks' },
    { id: 'T', name: 'Auto', icon: 'fa-truck-fast' },
    { id: 'TH', name: 'Termohidro', icon: 'fa-droplet' },
  ];

  const days = [
    { id: 'hëne', name: 'E Hënë' },
    { id: 'marte', name: 'E Martë' },
    { id: 'merkure', name: 'E Mërkurë' },
    { id: 'ejnte', name: 'E Enjte' },
    { id: 'premte', name: 'E Premte' },
  ];
  
  const [activeBranch, setActiveBranch] = useState('all');
  const [activeClass, setActiveClass] = useState(classes[0] || "");
  const [activeDay, setActiveDay] = useState('hëne');

  const filteredClasses = useMemo(() => {
    const tikClasses = ['10 A', '10 B', '11 A', '11 B', '12 A/MB', '12 B/MU', '13 A/WB', '13 B/MU'];
    if (activeBranch === 'all') return classes;
    if (activeBranch === 'TIK') return classes.filter(c => tikClasses.includes(c));
    if (activeBranch === 'M') return classes.filter(c => c.includes('M') && !tikClasses.includes(c));
    if (activeBranch === 'TH') return classes.filter(c => c.includes('T') && !tikClasses.includes(c) && !c.includes('MB'));
    if (activeBranch === 'T') return classes.filter(c => c.includes('C'));
    if (activeBranch === 'E') return classes.filter(c => c.includes('E'));
    if (activeBranch === 'N') return classes.filter(c => c.includes('N'));
    return classes.filter(c => c.includes(activeBranch));
  }, [activeBranch, classes]);

  useEffect(() => {
    if (!filteredClasses.includes(activeClass) && filteredClasses.length > 0) {
      setActiveClass(filteredClasses[0]);
    }
  }, [filteredClasses, activeClass]);

  const currentSchedule = CLASS_DATA[activeClass]?.[activeDay] || [];

  return (
    <section id="schedule" className="py-20 md:py-24 bg-black border-t border-zinc-900 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-7xl font-black text-red-600 mb-4 md:mb-6 uppercase tracking-tighter">
            ORARI <span className="text-white">2025-2026</span>
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1.5 md:h-2 bg-red-600 mx-auto rounded-full"
          ></motion.div>
        </motion.div>

        {/* Branch Filter - Horizontal Scroll on Mobile */}
        <div className="mb-10 overflow-x-auto no-scrollbar -mx-4 px-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-2 md:gap-4 min-w-max md:min-w-0 pb-2"
          >
            {branches.map((branch) => (
              <motion.button
                key={branch.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveBranch(branch.id)}
                className={`flex items-center gap-2 md:gap-3 px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl font-black transition-all border-2 text-[9px] md:text-[10px] uppercase tracking-widest whitespace-nowrap ${
                  activeBranch === branch.id 
                    ? 'bg-red-600 border-red-600 text-white shadow-lg' 
                    : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:border-red-600/50'
                }`}
              >
                <i className={`fas ${branch.icon}`}></i>
                {branch.name}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Class Selection - Horizontal Scroll on Mobile */}
        <div className="mb-12 overflow-x-auto no-scrollbar -mx-4 px-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-2 min-w-max md:min-w-0 pb-2"
          >
            {filteredClasses.map((cls) => (
              <motion.button
                key={cls}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveClass(cls)}
                className={`px-4 md:px-5 py-2.5 md:py-3 rounded-xl md:rounded-2xl font-black transition-all border-2 text-[10px] md:text-xs uppercase whitespace-nowrap ${
                  activeClass === cls 
                    ? 'bg-zinc-100 border-zinc-100 text-black shadow-xl scale-105' 
                    : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                }`}
              >
                {cls}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Day Selection */}
        <div className="flex overflow-x-auto no-scrollbar justify-start md:justify-center gap-4 mb-10 pb-2">
          {days.map((day) => (
            <motion.button
              key={day.id}
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveDay(day.id)}
              className={`px-4 py-2 rounded-xl font-black transition-all text-[9px] md:text-[11px] uppercase tracking-widest whitespace-nowrap shrink-0 relative ${
                activeDay === day.id 
                  ? 'text-red-600' 
                  : 'text-zinc-600'
              }`}
            >
              {day.name}
              {activeDay === day.id && (
                <motion.div 
                  layoutId="activeDay"
                  className="absolute bottom-0 left-0 right-0 h-0.5 md:h-1 bg-red-600 rounded-full"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Schedule Table */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto bg-zinc-950 border border-zinc-900 rounded-[30px] md:rounded-[40px] overflow-hidden shadow-2xl"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-900/50 text-zinc-500 uppercase text-[9px] md:text-[11px] font-black tracking-widest">
                  <th className="px-6 md:px-10 py-5 md:py-8 text-center w-16 md:w-24">Ora</th>
                  <th className="px-6 md:px-10 py-5 md:py-8">Mësuesi</th>
                  <th className="px-6 md:px-10 py-5 md:py-8 text-center w-24 md:w-40">Lloji</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                <AnimatePresence mode="wait">
                  {currentSchedule.map((item, idx) => (
                    <motion.tr 
                      key={`${activeClass}-${activeDay}-${idx}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="hover:bg-red-600/[0.02] transition-colors group"
                    >
                      <td className="px-6 md:px-10 py-5 md:py-8 text-center">
                        <div className="w-10 h-10 md:w-14 md:h-14 bg-zinc-900 border border-zinc-800 rounded-xl md:rounded-2xl flex items-center justify-center text-zinc-400 font-black text-lg md:text-2xl group-hover:text-red-600 transition-all">
                          {item.hour}
                        </div>
                      </td>
                      <td className="px-6 md:px-10 py-5 md:py-8">
                        <div>
                          <span className="text-white font-black text-sm md:text-2xl uppercase tracking-tighter block group-hover:text-red-500 transition-colors">
                            {TEACHERS_MAP[item.teacherId] || "Mësues i Pacaktuar"}
                          </span>
                          <span className="text-zinc-600 text-[8px] md:text-[10px] font-black uppercase tracking-widest">Pedagog i Shptk</span>
                        </div>
                      </td>
                      <td className="px-6 md:px-10 py-5 md:py-8 text-center">
                        <span className={`px-2 md:px-5 py-1 md:py-2 rounded-lg md:rounded-xl text-[7px] md:text-[10px] font-black uppercase tracking-widest border ${
                          item.type === 'Teori' 
                            ? 'border-blue-600/50 text-blue-400 bg-blue-600/10' 
                            : 'border-green-600/50 text-green-400 bg-green-600/10'
                        }`}>
                          {item.type}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;
