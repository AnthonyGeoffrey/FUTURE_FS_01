import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Download, Terminal, Shield, Database, Briefcase } from 'lucide-react';
import portfolioData from "../data/portfolioData.js";
import SectionHeading from "../components/SectionHeading";

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="About Me" subtitle="Get to know me and my tech journey." />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              {portfolioData.personal.about}
            </p>
            <div className="pt-6 grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-violet-400 font-semibold flex items-center gap-2"><MapPin size={18}/> Location</p>
                <p className="text-white font-medium">{portfolioData.personal.location}</p>
              </div>
              <div className="space-y-2">
                <p className="text-violet-400 font-semibold flex items-center gap-2"><GraduationCap size={18}/> Degree</p>
                <p className="text-white font-medium">BSc Statistics & Programming</p>
              </div>
            </div>
            
            <div className="pt-8">
               <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-all group">
                <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                Download Full Resume
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white/[0.04] transition-colors h-48">
              <Terminal className="text-violet-400 mb-4" size={32} />
              <h3 className="text-xl font-bold text-white mb-1">Frontend</h3>
              <p className="text-gray-400 text-sm">React & Tailwind CSS</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white/[0.04] transition-colors h-48 translate-y-8">
              <Shield className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-bold text-white mb-1">Security</h3>
              <p className="text-gray-400 text-sm">Awareness Platforms</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white/[0.04] transition-colors h-48">
              <Database className="text-green-400 mb-4" size={32} />
              <h3 className="text-xl font-bold text-white mb-1">Data</h3>
              <p className="text-gray-400 text-sm">Annotation & Handling</p>
            </div>
            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-white/[0.04] transition-colors h-48 translate-y-8">
              <Briefcase className="text-orange-400 mb-4" size={32} />
              <h3 className="text-xl font-bold text-white mb-1">Business</h3>
              <p className="text-gray-400 text-sm">Customer Relations</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default About;
