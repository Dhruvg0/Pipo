import React from 'react';

const Footer = () => {
  return (
    <footer className="pt-10 pb-8 relative z-30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-display font-bold text-2xl tracking-widest text-white/90">
            PIPO
          </div>
          
          <div className="flex items-center gap-8 font-body text-sm text-white/60">
            <a href="#" className="hover:text-pipo-teal transition-colors">Home</a>
            <a href="#features" className="hover:text-pipo-teal transition-colors">Modules</a>
            <a href="#stats" className="hover:text-pipo-teal transition-colors">Progress</a>
            <a href="#" className="hover:text-pipo-teal transition-colors">Login</a>
          </div>
          
          <div className="font-body text-sm text-white/40 italic">
            Built for learners. Inspired by adventure.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
