import React, { useState } from 'react';
import { motion } from 'motion/react';

export const Stats = () => {
  return (
    <section className="py-20 bg-transparent border-y border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-stone-900/40 backdrop-blur-[2px]">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/5 rounded-full blur-[100px]" />
      </div>

      <div className="container px-4 mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <p style={{ fontFamily: "'Pinyon Script', cursive" }} className="text-3xl md:text-5xl text-amber-500 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            "An Injustice To One , Is An Injustice To All."
          </p>
          <p style={{ fontFamily: "'Pinyon Script', cursive" }} className="text-2xl md:text-3xl text-stone-400 mt-4">
            ~ Unapologetically Truthful, Charles J. Harris, III
          </p>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl md:text-3xl font-light text-stone-400 mb-8 uppercase tracking-widest"
        >
          Join the Resistance
        </motion.h2>

        <div className="flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ 
              scale: 1.05, 
              textShadow: "0 0 30px rgba(255,255,255,0.5)",
              filter: "brightness(1.2)" 
            }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-5xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-stone-400 tabular-nums drop-shadow-2xl cursor-default"
          >
            1,000,000
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-amber-500 font-medium mt-4 text-xl"
          >
            Goal: Active Sovereign Minds
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {[
            { label: "Videos", value: "1000+" },
            { label: "Hours of Content", value: "1500+" },
            { label: "Community", value: "Growing" },
            { label: "Truth", value: "100%" },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ 
                y: -10, 
                backgroundColor: "rgba(251, 191, 36, 0.1)",
                borderColor: "rgba(251, 191, 36, 0.4)",
                boxShadow: "0 0 20px rgba(251, 191, 36, 0.15)"
              }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="p-6 border border-stone-700/50 rounded-xl bg-stone-800/50 backdrop-blur-md shadow-lg group cursor-pointer relative overflow-hidden"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-amber-500/0 group-hover:border-amber-500/100 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-amber-500/0 group-hover:border-amber-500/100 transition-colors duration-300" />
              
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">{stat.value}</div>
              <div className="text-stone-400 text-sm font-bold uppercase tracking-wider group-hover:text-stone-200 transition-colors duration-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
