import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ChevronRight } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import SectionHeading from './SectionHeading';
const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Professional Experience" subtitle="My career journey and professional roles." />
        
        <div className="space-y-12 max-w-4xl">
          {portfolioData.experience.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 gap-8 items-start relative">
                {/* Timeline Line & Dot */}
                <div className="hidden md:flex flex-col items-center absolute left-[24.5%] top-2 bottom-[-48px]">
                   <div className="w-4 h-4 rounded-full bg-violet-500 ring-4 ring-violet-500/20 z-10" />
                   {index !== portfolioData.experience.length -1 && <div className="w-[1px] h-full bg-white/10 mt-2" />}
                </div>
                
                {/* Mobile Dot */}
                <div className="md:hidden absolute left-0 top-2 w-3 h-3 rounded-full bg-violet-500 ring-4 ring-violet-500/20" />
                <div className="md:hidden absolute left-[5px] top-6 bottom-[-48px] w-[1px] bg-white/10" />

                <div className="md:col-span-1 pb-4 md:pb-0 md:text-right md:pr-12">
                  <span className="text-violet-400 font-bold tracking-wider text-sm uppercase">{exp.duration}</span>
                </div>
                
                <div className="md:col-span-3 bg-white/[0.02] border border-white/5 rounded-2xl p-6 md:p-8 hover:bg-white/[0.04] transition-colors group">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">{exp.role}</h3>
                  <h4 className="text-lg text-gray-400 mb-6 flex items-center gap-2">
                    <Briefcase size={18} /> {exp.company}
                  </h4>
                  <ul className="space-y-3">
                    {exp.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <ChevronRight className="text-violet-500 shrink-0 mt-1" size={16} />
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
