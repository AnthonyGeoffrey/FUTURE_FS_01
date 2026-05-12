import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import portfolioData from '../data/portfolioData';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-[#111] border border-white/10 rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto backdrop-blur-xl shadow-2xl">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Build Something <span className="text-violet-400">Together</span>.</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              I am actively looking for internships, entry-level roles, or freelance opportunities. My inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <a href={`mailto:${portfolioData.personal.email}`} className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-bold text-lg transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]">
              <Mail size={24} /> Say Hello
            </a>

            <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="p-3 bg-violet-500/20 rounded-xl text-violet-400">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Call Me</p>
                  <p className="text-white font-medium">{portfolioData.personal.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="p-3 bg-violet-500/20 rounded-xl text-violet-400">
                  <Mail size={24} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm text-gray-400">Email Me</p>
                  <p className="text-white font-medium truncate">{portfolioData.personal.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="p-3 bg-violet-500/20 rounded-xl text-violet-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white font-medium">{portfolioData.personal.location}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;