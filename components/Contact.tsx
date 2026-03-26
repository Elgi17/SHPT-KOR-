
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SCHOOL_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(formData.subject || 'Kontakt nga Website')}&body=${encodeURIComponent(`Emri: ${formData.name}\nEmail: ${formData.email}\n\nMesazhi:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact-page" className="py-12 md:py-24 bg-black">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">Na <span className="text-red-600">Kontaktoni</span></h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-1.5 bg-red-600 mx-auto rounded-full mb-6"
          ></motion.div>
          <p className="text-zinc-500 text-sm md:text-base font-medium">
            Keni pyetje rreth regjistrimeve? Na shkruani ose na vizitoni në shkollë.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-12">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-zinc-950 p-6 md:p-10 rounded-[35px] md:rounded-[40px] border border-zinc-900 shadow-2xl"
          >
            <h3 className="text-xl md:text-2xl font-black text-white mb-6 uppercase tracking-tight">Dërgoni Mesazh</h3>
            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[9px] md:text-xs font-black text-zinc-600 uppercase tracking-widest px-2">Emri Mbiemri</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black border border-zinc-900 rounded-xl md:rounded-2xl px-5 py-3 md:py-4 text-white focus:outline-none focus:border-red-600 transition-colors text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] md:text-xs font-black text-zinc-600 uppercase tracking-widest px-2">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black border border-zinc-900 rounded-xl md:rounded-2xl px-5 py-3 md:py-4 text-white focus:outline-none focus:border-red-600 transition-colors text-sm" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] md:text-xs font-black text-zinc-600 uppercase tracking-widest px-2">Subjekti</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-black border border-zinc-900 rounded-xl md:rounded-2xl px-5 py-3 md:py-4 text-white focus:outline-none focus:border-red-600 transition-colors text-sm" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] md:text-xs font-black text-zinc-600 uppercase tracking-widest px-2">Mesazhi</label>
                <textarea 
                  rows={4} 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-black border border-zinc-900 rounded-xl md:rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-red-600 transition-colors resize-none text-sm"
                ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 md:py-5 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl md:rounded-2xl transition-all shadow-xl shadow-red-600/20 uppercase tracking-widest text-xs"
              >
                Dërgo Tani
              </motion.button>
            </form>
          </motion.div>

          {/* Info */}
          <div className="space-y-6 md:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.a 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                href={`tel:${SCHOOL_INFO.phone}`} 
                className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 flex flex-col items-center text-center group hover:border-red-600 transition-all"
              >
                <div className="w-12 h-12 bg-zinc-900 text-red-600 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <i className="fas fa-phone"></i>
                </div>
                <h4 className="text-white font-black text-sm uppercase tracking-tight">Telefon</h4>
                <p className="text-zinc-600 text-xs font-bold mt-1 uppercase tracking-widest group-hover:text-red-500">{SCHOOL_INFO.phone}</p>
              </motion.a>
              <motion.a 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                href={`mailto:${SCHOOL_INFO.email}`} 
                className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 flex flex-col items-center text-center group hover:border-red-600 transition-all"
              >
                <div className="w-12 h-12 bg-zinc-900 text-red-600 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <i className="fas fa-envelope"></i>
                </div>
                <h4 className="text-white font-black text-sm uppercase tracking-tight">Email</h4>
                <p className="text-zinc-600 text-[10px] font-bold mt-1 group-hover:text-red-500 lowercase">{SCHOOL_INFO.email}</p>
              </motion.a>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-zinc-950 rounded-[35px] md:rounded-[40px] border border-zinc-900 overflow-hidden h-[250px] md:h-[350px] shadow-2xl relative group"
            >
              <div className="absolute inset-0 bg-zinc-900/50 flex flex-col items-center justify-center p-8 text-center">
                <i className="fas fa-map-marked-alt text-4xl md:text-5xl text-red-600 mb-4 group-hover:scale-110 transition-transform"></i>
                <h4 className="text-white font-black text-lg md:text-xl mb-2 uppercase tracking-tighter">Na vizitoni në Korçë</h4>
                <p className="text-zinc-600 text-[10px] md:text-xs font-bold mb-6 uppercase tracking-widest">{SCHOOL_INFO.address}</p>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={SCHOOL_INFO.social.maps} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-red-600 text-white text-[10px] font-black rounded-full transition-all uppercase tracking-widest"
                >
                  Hap Google Maps
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
