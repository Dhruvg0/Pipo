import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="absolute top-28 left-6 md:top-36 md:left-24 z-20 flex flex-col items-start px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: -6 }}
          transition={{ duration: 1.2, delay: 0.2, type: "spring", stiffness: 100 }}
          className="flex flex-col items-start"
        >
          <h1 className="font-marker text-5xl md:text-7xl lg:text-8xl text-white leading-none drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] tracking-tight">
            Pipo
          </h1>
          <h2 className="font-caveat font-bold text-xl md:text-3xl lg:text-4xl text-white mt-1 md:mt-2 ml-2 md:ml-6 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)] leading-tight">
            Welcome to the world <br />
            where python rules
          </h2>
        </motion.div>
      </div>

      {/* Bouncing Scroll Arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 z-20 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <a href="#features" className="text-white/70 hover:text-pipo-pink transition-colors">
            <ChevronDown size={40} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
