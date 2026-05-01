"use client";

import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section className="py-40 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center gap-12 mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.4, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.8em] uppercase font-orbitron text-white"
          >
            Endless
          </motion.span>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.4, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[10px] tracking-[0.8em] uppercase font-orbitron text-white"
          >
            Limitless
          </motion.span>
        </div>

        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold tracking-[0.1em] text-white font-orbitron uppercase mb-12 leading-tight"
        >
          Defining the new <br /> 
          <span className="text-white/40">geometry of speed.</span>
        </motion.h2>

        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="w-24 h-[1px] bg-white/20 mx-auto mb-12"
        />

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl font-orbitron tracking-[0.2em] uppercase text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          Beyond the Horizon: A masterclass in aerodynamic evolution.
        </motion.p>
        
        <div className="mt-32">
          <motion.div 
            animate={{ 
              y: [0, 10, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
