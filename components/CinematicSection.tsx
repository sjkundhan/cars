"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function CinematicSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={containerRef} className="relative h-[80vh] overflow-hidden bg-black flex items-center justify-center">

      {/* Content Overlay with Text Masking */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="w-full"
        >
          <motion.h1 
            style={{ 
              backgroundImage: 'url(/cinematic_supra.png)',
              backgroundSize: '150% auto',
              backgroundPositionX: useTransform(scrollYProgress, [0, 1], ["20%", "80%"]),
              backgroundPositionY: 'center',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            className="text-[20vw] font-black tracking-[-0.05em] font-orbitron uppercase leading-none select-none"
          >
            APEX
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-8"
          >
            <h2 className="text-white text-[10px] tracking-[1em] uppercase font-orbitron mb-4">Cinematic Experience</h2>
            <div className="w-12 h-[1px] bg-white/20 mx-auto" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative scanlines or grain could be added here for more "video" feel */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
    </section>
  );
}
