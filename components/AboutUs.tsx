"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const stats = [
  { value: "120+", label: "Vehicles Curated" },
  { value: "12", label: "Elite Brands" },
  { value: "15+", label: "Years of Excellence" },
  { value: "98%", label: "Client Satisfaction" },
];

const manifestoParagraphs = [
  {
    heading: "The Drive Manifesto",
    body: "We believe a car is more than four wheels and an engine. It is a promise of freedom. A vessel for memory. A masterpiece of motion, design, and engineering.",
  },
  {
    heading: null,
    body: "But somewhere along the way, the world forgot.",
  },
  {
    heading: null,
    body: "The journey was sacrificed for the destination. Passion was replaced by practicality. The visceral thrill of the drive was traded for the sterile silence of the commute. The automobile became mere transportation — a soulless appliance designed only to get from A to B.",
  },
  {
    heading: "We are here to reclaim the drive.",
    body: "We believe in the sharp corner that tests your nerve and the long, open road that clears your mind. We believe in the symphony of a perfectly tuned engine and the silent, instant torque of an electric future. We believe technology should serve the driver, not replace them; it should heighten our senses, not numb them.",
  },
  {
    heading: null,
    body: "This is not just another car website. This is a curated gallery of automotive excellence. A celebration of the art form.",
  },
  {
    heading: null,
    body: null,
    bullets: [
      "We champion design that moves you before the wheels ever do.",
      "We celebrate the engineering that turns raw power into pure poetry.",
      "We build a community for those who speak in horsepower, torque, and apexes.",
      "We tell the stories behind the machines, because every great car has one.",
    ],
  },
  {
    heading: null,
    body: "This is for the purists, the pioneers, the early risers who chase the sunrise on an empty road, and the night owls who find peace in the city's glow. If you believe the journey is the true reward, you are one of us.",
  },
  {
    heading: "Don't just own a car. Live the drive.",
    body: null,
  },
];

export default function AboutUs() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="relative py-40 px-6 bg-[#050505] overflow-hidden">
        {/* Decorative vertical lines */}
        <div className="absolute top-0 left-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        <div className="absolute top-0 right-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />

        {/* Top rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent origin-left"
        />

        <div className="max-w-6xl mx-auto">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-16"
          >
            <div className="w-8 h-[1px] bg-white/20" />
            <span className="text-[9px] tracking-[1em] uppercase font-orbitron text-white/30">
              About Us
            </span>
          </motion.div>

          {/* Main grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left — headline + stats */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
            >
              <h2 className="text-5xl md:text-7xl font-black tracking-[0.05em] text-white font-orbitron uppercase leading-tight">
                Where <br />
                <span className="text-white/30">Precision</span> <br />
                Meets <br />
                <span className="text-white/30">Passion.</span>
              </h2>

              <div className="grid grid-cols-2 gap-8 mt-16">
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                    className="border-l border-white/10 pl-5"
                  >
                    <div className="text-3xl font-black font-orbitron text-white tracking-wider">
                      {s.value}
                    </div>
                    <div className="text-[9px] tracking-[0.3em] uppercase font-orbitron text-white/30 mt-1">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right — body copy + CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex flex-col justify-center gap-8"
            >
              <p className="text-white/50 text-sm leading-relaxed tracking-[0.15em] font-orbitron uppercase">
                APEX was born from a singular obsession — the relentless pursuit of automotive perfection. We curate only the most exceptional machines ever engineered, bringing together the world's most revered marques under one roof.
              </p>
              <p className="text-white/30 text-sm leading-relaxed tracking-[0.15em] font-orbitron uppercase">
                Every vehicle in our collection is hand-selected by a team of seasoned connoisseurs who understand that true luxury is not merely about price — it is about the story, the engineering, and the emotion that a machine can evoke.
              </p>
              <p className="text-white/20 text-sm leading-relaxed tracking-[0.15em] font-orbitron uppercase">
                From the thunder of a Lamborghini V12 to the whispered elegance of a Rolls-Royce, APEX is the definitive destination for those who refuse to compromise.
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="pt-4"
              >
                <button
                  onClick={() => setOpen(true)}
                  className="px-8 py-4 border border-white/20 text-white text-[9px] font-orbitron uppercase tracking-[0.5em] hover:bg-white hover:text-black transition-all duration-500"
                >
                  Our Manifesto →
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="absolute bottom-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent origin-left"
        />
      </section>

      {/* ── Manifesto Modal ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="manifesto-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            onClick={() => setOpen(false)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-3xl mx-6 max-h-[85vh] overflow-y-auto bg-[#0a0a0a] border border-white/10"
              style={{ scrollbarWidth: "thin", scrollbarColor: "#222 transparent" }}
            >
              {/* Close */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-6 right-6 text-white/30 hover:text-white transition-colors font-orbitron text-[9px] tracking-[0.4em] uppercase"
              >
                Close ✕
              </button>

              <div className="px-10 py-14 space-y-8">
                {manifestoParagraphs.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.6 }}
                  >
                    {p.heading && (
                      <h3
                        className={`font-orbitron uppercase tracking-[0.15em] text-white mb-3 ${
                          i === 0
                            ? "text-2xl md:text-3xl font-black"
                            : "text-base font-bold text-white/80"
                        }`}
                      >
                        {p.heading}
                      </h3>
                    )}
                    {p.body && (
                      <p className="text-white/50 text-sm leading-relaxed tracking-[0.1em] font-orbitron uppercase">
                        {p.body}
                      </p>
                    )}
                    {p.bullets && (
                      <ul className="space-y-3 mt-2">
                        {p.bullets.map((b, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-3 text-white/40 text-sm font-orbitron uppercase tracking-[0.1em] leading-relaxed"
                          >
                            <span className="mt-1 shrink-0 w-1 h-1 rounded-full bg-white/30" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}

                {/* Bottom rule in modal */}
                <div className="pt-6 border-t border-white/10">
                  <span className="text-[9px] tracking-[0.8em] uppercase font-orbitron text-white/15">
                    APEX · The Drive Manifesto
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
