import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Education" subtitle="My academic background." />
        
        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <GraduationCap size={80} className="text-violet-500" />
              </div>
              
              <p className="text-violet-400 font-bold mb-2">{edu.period}</p>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 pr-12">{edu.degree}</h3>
              <p className="text-gray-300 text-lg mb-4">{edu.institution}</p>
              <span className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-gray-400 font-medium">
                {edu.grade}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
