import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  return (
    <section className="pt-32 pb-12 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-pipo-pink/10 rounded-full blur-[100px] -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-pipo-teal/10 rounded-full blur-[100px] -translate-y-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
              Your Adventure <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pipo-pink to-pipo-teal">Begins With Python</span>
            </h2>
            <p className="text-white/70 font-body text-lg leading-relaxed">
              PIPO transforms learning Python from a standard curriculum into an epic game. 
              Step into a beautifully crafted universe where every line of code you write 
              has a real impact on your environment. Unlock secrets, defeat challenges, 
              and master programming along the way.
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 flex justify-center"
          >
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl text-white font-display font-bold text-xl tracking-widest uppercase hover:border-pipo-pink transition-all duration-300 relative overflow-hidden group shadow-xl"
              >
                <span className="relative z-10 drop-shadow-md">Start Your Journey</span>
                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-pipo-pink/20 to-pipo-teal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
