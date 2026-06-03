import React from 'react';
import { motion } from 'framer-motion';
import { Map, Code2, Trophy } from 'lucide-react';

const FeaturesSection = () => {
  const cards = [
    {
      title: "6 Worlds to Explore",
      description: "Each module is a unique floating island filled with Python challenges and mysteries.",
      icon: <Map className="w-10 h-10 text-pipo-pink mb-4" />
    },
    {
      title: "Code to Progress",
      description: "Write real Python to cast spells, solve puzzles, and unlock new levels.",
      icon: <Code2 className="w-10 h-10 text-pipo-teal mb-4" />
    },
    {
      title: "Track Your Journey",
      description: "Earn XP, maintain streaks, and collect trophies as you master Python.",
      icon: <Trophy className="w-10 h-10 text-yellow-400 mb-4" />
    }
  ];

  return (
    <section id="features" className="py-24 relative z-30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            Learn Python. Play the Game.
          </h2>
          <div className="w-24 h-1 bg-pipo-teal mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-pipo-pink hover:shadow-[0_0_20px_rgba(255,110,180,0.3)] transition-all flex flex-col items-center text-center"
            >
              {card.icon}
              <h3 className="text-xl font-bold text-white mb-3 font-display">{card.title}</h3>
              <p className="text-white/70 font-body leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
