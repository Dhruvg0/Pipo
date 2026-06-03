import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const Counter = ({ from, to, duration = 2 }) => {
  const nodeRef = useRef();
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: duration,
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value);
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, inView, duration]);

  return <span ref={nodeRef}>{from}</span>;
};

const StatsSection = () => {
  const stats = [
    { label: "Modules", value: 6, suffix: "" },
    { label: "Lessons", value: 50, suffix: "+" },
    { label: "Exercises", value: 100, suffix: "+" }
  ];

  return (
    <section id="stats" className="py-10 relative z-30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-center items-center gap-16 md:gap-32">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="text-center"
            >
              <div className="font-display font-black text-5xl md:text-6xl text-pipo-teal mb-2 drop-shadow-[0_0_10px_rgba(45,212,191,0.4)]">
                <Counter from={0} to={stat.value} duration={2} />
                {stat.suffix}
              </div>
              <div className="font-body text-white/60 uppercase tracking-widest text-sm font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
