import React from 'react';
import { motion } from 'framer-motion';
import portfolioData from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-[#0d0d0d] relative border-y border-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Core Skills" subtitle="Technologies and tools I work with daily." />
        
        <div className="flex flex-wrap gap-4">
          {portfolioData.skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-violet-500/50 hover:bg-violet-500/10 transition-all cursor-default"
            >
              <span className="text-gray-300 font-medium">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
