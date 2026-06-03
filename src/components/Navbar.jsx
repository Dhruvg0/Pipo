import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-pipo-dark/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display font-bold text-3xl tracking-widest text-white drop-shadow-md">
          PIPO
        </a>
        <div className="hidden md:flex items-center space-x-8 font-body">
          <Link to="/" className="text-white/80 hover:text-white hover:text-pipo-teal transition-colors">Home</Link>
          <a href="/#features" className="text-white/80 hover:text-white hover:text-pipo-teal transition-colors">Modules</a>
          <a href="/#stats" className="text-white/80 hover:text-white hover:text-pipo-teal transition-colors">Progress</a>
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 border-2 border-pipo-pink text-white rounded-full font-bold shadow-[0_0_15px_rgba(255,110,180,0.4)] hover:shadow-[0_0_25px_rgba(255,110,180,0.7)] transition-shadow bg-pipo-pink/10"
            >
              Login
            </motion.button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
