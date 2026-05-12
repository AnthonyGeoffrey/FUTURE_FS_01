import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Loader = ({ setLoading }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]"
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 border-t-4 border-b-4 border-violet-500 rounded-full"
        />
        <motion.h1 
          initial={{ opacity: 0, mt: 10 }}
          animate={{ opacity: 1, mt: 20 }}
          className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 tracking-widest"
        >
          AG.
        </motion.h1>
      </div>
    </motion.div>
  );
};
export default Loader;

