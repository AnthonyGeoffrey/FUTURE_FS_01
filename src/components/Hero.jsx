import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Code, ExternalLink, Mail, Link } from 'lucide-react';
import portfolioData from '../data/portfolioData';
import ProfileImage from '../assets/anthony.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full w-max backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-300">Available for Work & Internships</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-500">
              {portfolioData.personal.name}
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-400 font-light flex items-center gap-3">
            <Shield className="text-violet-400" size={24} />
            {portfolioData.personal.title}
          </h2>
          
          <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
            I build modern digital experiences with a focus on problem-solving, 
            cybersecurity awareness, and elegant responsive design.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a href="#projects" className="px-8 py-3.5 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-all flex items-center gap-2">
              <Mail size={18} /> Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6 pt-6 text-gray-400">
            <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="hover:text-violet-400 transition-colors">
              <Link size={24} />
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-violet-400 transition-colors">
              <ExternalLink size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:flex justify-center items-center"
        >
          {/* Profile Image container - Replace placeholder with actual imported image in Vite */}
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-br from-violet-500/30 to-blue-500/30 backdrop-blur-md border border-white/10">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#111] flex items-center justify-center">
              <img 
                src={ProfileImage} 
                alt="Anthony Geoffrey" 
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
              />
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-10 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xl"
            >
              <Code className="text-blue-400" size={24} />
              <div>
                <p className="text-white text-sm font-bold">React Dev</p>
                <p className="text-gray-400 text-xs">Vite & Tailwind</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-20 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xl"
            >
              <Shield className="text-violet-400" size={24} />
              <div>
                <p className="text-white text-sm font-bold">Cybersecurity</p>
                <p className="text-gray-400 text-xs">Enthusiast</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;