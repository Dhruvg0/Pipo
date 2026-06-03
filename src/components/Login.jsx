import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="flex-grow flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative corner glows */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-pipo-pink/30 rounded-full blur-[60px]"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-pipo-teal/30 rounded-full blur-[60px]"></div>

        <div className="relative z-10">
          <h2 className="font-display font-bold text-4xl text-center text-white mb-2 drop-shadow-md">
            Welcome Back
          </h2>
          <p className="font-body text-white/60 text-center mb-8">
            Enter your credentials to continue your journey.
          </p>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="font-body text-white/80 text-sm ml-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-white/40" />
                </div>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white font-body focus:outline-none focus:border-pipo-teal focus:bg-white/10 transition-all placeholder-white/30"
                  placeholder="player@pipo.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-body text-white/80 text-sm ml-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-white/40" />
                </div>
                <input 
                  type="password" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white font-body focus:outline-none focus:border-pipo-pink focus:bg-white/10 transition-all placeholder-white/30"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-sm font-body px-2">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/5 text-pipo-teal focus:ring-pipo-teal focus:ring-offset-0" />
                <span className="text-white/60 group-hover:text-white/90 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-pipo-teal/80 hover:text-pipo-teal transition-colors">Forgot password?</a>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 mt-4 bg-gradient-to-r from-pipo-pink/80 to-pipo-teal/80 hover:from-pipo-pink hover:to-pipo-teal rounded-xl text-white font-display font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(255,110,180,0.3)] flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Login
            </motion.button>
          </form>

          <p className="text-center text-white/50 text-sm font-body mt-8">
            Don't have an account? <Link to="/signup" className="text-pipo-pink hover:text-white transition-colors">Start your journey</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
