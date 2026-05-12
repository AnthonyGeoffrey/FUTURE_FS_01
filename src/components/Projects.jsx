import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Code, ExternalLink } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#0d0d0d] relative border-y border-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Featured Projects" subtitle="Applications I've built to solve real problems." />
        
        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#111] rounded-3xl overflow-hidden border border-white/5 hover:border-violet-500/30 transition-all group flex flex-col"
            >
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-xl text-violet-400">
                    {index === 0 ? <Shield size={28} /> : <Code size={28} />}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                    {project.status}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="space-y-2 mb-8">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="text-xs font-medium px-3 py-1 bg-white/5 rounded-md text-gray-300 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="border-t border-white/5 p-6 flex gap-4 bg-white/[0.02]">
                <a href={project.github} className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  <ExternalLink size={18} /> Source Code
                </a>
                {project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors ml-auto">
                    Live Demo <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;
