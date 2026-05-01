"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const carData = [
  {
    name: "Koenigsegg Jesko", series: "Ultimate Hypercar", hp: "1600", engine: "5.0L Twin-Turbo V8",
    topSpeed: "300+ mph", accel: "2.5s", image: "/collection/car_1.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.5s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "5.0L V8", sub: "Twin-Turbo" },
      { icon: "💪", label: "Power", value: "1,600 hp", sub: "On E85 biofuel" },
      { icon: "🏁", label: "Top Speed", value: "300+ mph", sub: "Jesko Absolut" },
      { icon: "⚙️", label: "Gearbox", value: "9-Speed", sub: "Light Speed LST" },
    ],
    facts: [
      { label: "Engine", text: "5.0L twin-turbo V8 producing 1,280 hp on pump gas or 1,600 hp on E85 biofuel." },
      { label: "Transmission", text: "9-speed Light Speed Transmission (LST) — near-instant shifts from any gear to any other." },
      { label: "Chassis", text: "Carbon fiber monocoque so rigid it can support a truck despite weighing under 200 lbs." },
      { label: "World Record", text: "June 26, 2024 — Jesko Absolut set 0–400–0 km/h world record: 27.83 seconds." },
    ],
  },
  {
    name: "Bugatti Chiron", series: "Luxury Performance", hp: "1,500", engine: "8.0L Quad-Turbo W16",
    topSpeed: "261 mph", accel: "2.4s", image: "/collection/car_2.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.4s", sub: "0–100 km/h" },
      { icon: "🔧", label: "Engine", value: "8.0L W16", sub: "Quad-Turbocharged" },
      { icon: "💪", label: "Power", value: "1,500 PS", sub: "Up to 1,600 PS" },
      { icon: "🏁", label: "Top Speed", value: "261 mph", sub: "Electronic limit" },
      { icon: "🌬️", label: "Aero-Brake", value: "Active", sub: "Rear wing air brake" },
    ],
    facts: [
      { label: "Engine", text: "8.0L quad-turbocharged W16 delivering 1,500–1,600 PS depending on model." },
      { label: "Acceleration", text: "Launches 0 to 100 km/h in just 2.4 seconds." },
      { label: "Top Speed", text: "Electronically limited to 420 km/h for safety; variants have exceeded this." },
      { label: "Aero-Brake", text: "Active rear wing folds upward to act as a massive air brake at top speed." },
    ],
  },
  {
    name: "Hennessey Venom F5", series: "Speed Record Breaker", hp: "1,817", engine: "6.6L Fury V8",
    topSpeed: "311+ mph", accel: "2.6s", image: "/collection/car_3.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.6s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "6.6L V8", sub: "Fury Engine" },
      { icon: "💪", label: "Power", value: "1,817 hp", sub: "1,193 lb-ft torque" },
      { icon: "🏁", label: "Top Speed", value: "311+ mph", sub: "Claimed target" },
      { icon: "🏗️", label: "Chassis", value: "190 lbs", sub: "Carbon monocoque" },
    ],
    facts: [
      { label: "Power Output", text: "Fury V8 delivers 1,817 hp and 1,193 lb-ft of torque." },
      { label: "Acceleration", text: "0–100 km/h in 2.6s and 0–300 km/h in under 10 seconds." },
      { label: "Transmission", text: "7-speed single-clutch semi-auto; F5-M Roadster gets a 6-speed gated manual." },
      { label: "Chassis", text: "Bespoke carbon monocoque at 190 lbs — total curb weight under 3,000 lbs." },
    ],
  },
  {
    name: "Lamborghini Revuelto", series: "V12 Hybrid Era", hp: "1,001", engine: "6.5L V12 + 3 Motors",
    topSpeed: "217 mph", accel: "2.5s", image: "/collection/car_4.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.5s", sub: "0–100 km/h" },
      { icon: "🔧", label: "Engine", value: "6.5L V12", sub: "Naturally aspirated" },
      { icon: "💪", label: "Power", value: "1,001 hp", sub: "Combined output" },
      { icon: "🏁", label: "Top Speed", value: "217 mph", sub: "350+ km/h" },
      { icon: "🔋", label: "Hybrid", value: "3 Motors", sub: "AWD e-drive" },
    ],
    facts: [
      { label: "Engine", text: "Mid-mounted 6.5L V12 — lightest and most powerful V12 in Lamborghini history." },
      { label: "Hybrid System", text: "Three electric motors: two on the front axle, one integrated into the gearbox." },
      { label: "Total Output", text: "Combined 1,001 hp (1,015 PS)." },
      { label: "Transmission", text: "8-speed dual-clutch gearbox positioned transversely behind the engine." },
    ],
  },
  {
    name: "Lamborghini Huracan", series: "V10 Masterpiece", hp: "640", engine: "5.2L NA V10",
    topSpeed: "202 mph", accel: "3.2s", image: "/collection/car_5.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "3.2s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "5.2L V10", sub: "Naturally aspirated" },
      { icon: "💪", label: "Power", value: "640 hp", sub: "At peak RPM" },
      { icon: "🏁", label: "Top Speed", value: "202 mph", sub: "325 km/h" },
      { icon: "🎵", label: "Sound", value: "NA V10", sub: "Mechanical howl" },
    ],
    facts: [
      { label: "Engine", text: "5.2L naturally aspirated V10, shared architecture with the Audi R8." },
      { label: "Power", text: "580 hp (early RWD) to 640 hp (Performante / STO / Tecnica)." },
      { label: "Sound", text: "Famous high-pitched mechanical howl that modern turbo cars cannot replicate." },
      { label: "Drive Modes", text: "AWD for grip or RWD for a more tail-happy, engaging experience." },
    ],
  },
  {
    name: "Lamborghini Urus SE", series: "Super SUV Hybrid", hp: "800", engine: "4.0L V8 + Electric",
    topSpeed: "194 mph", accel: "3.4s", image: "/collection/car_6.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "3.4s", sub: "0–100 km/h" },
      { icon: "🔧", label: "Engine", value: "4.0L V8", sub: "Twin-Turbo + EV" },
      { icon: "💪", label: "Power", value: "800 PS", sub: "789 hp combined" },
      { icon: "🏁", label: "Top Speed", value: "194 mph", sub: "312 km/h" },
      { icon: "🔋", label: "EV Range", value: "37 mi", sub: "Pure electric mode" },
    ],
    facts: [
      { label: "Hybrid System", text: "PHEV: 4.0L twin-turbo V8 + 25.9 kWh battery + electric motor." },
      { label: "Total Power", text: "Combined 800 PS (789 hp) and 950 Nm of torque." },
      { label: "Electric Range", text: "Roughly 60 km (37 miles) in pure EV mode." },
      { label: "Performance", text: "0–100 km/h in 3.4 seconds, top speed of 312 km/h (194 mph)." },
    ],
  },
  {
    name: "Aventador SVJ", series: "Track Focused", hp: "770", engine: "6.5L NA V12",
    topSpeed: "217 mph", accel: "2.8s", image: "/collection/car_7.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.8s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "6.5L V12", sub: "Naturally aspirated" },
      { icon: "💪", label: "Power", value: "770 hp", sub: "720 Nm torque" },
      { icon: "🏁", label: "Top Speed", value: "217 mph", sub: "350+ km/h" },
      { icon: "🏗️", label: "Dry Weight", value: "1,525 kg", sub: "Carbon fiber body" },
    ],
    facts: [
      { label: "Engine", text: "6.5L naturally aspirated V12 — 770 hp and 720 Nm of torque." },
      { label: "Acceleration", text: "Blistering 0–100 km/h in 2.8 seconds." },
      { label: "Top Speed", text: "Over 350 km/h (217 mph)." },
      { label: "Weight", text: "Dry weight of 1,525 kg through extensive carbon fiber use." },
    ],
  },
  {
    name: "Huracan Performante", series: "Performance Unleashed", hp: "640", engine: "5.2L NA V10",
    topSpeed: "202 mph", accel: "2.9s", image: "/collection/car_8.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.9s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "5.2L V10", sub: "Naturally aspirated" },
      { icon: "💪", label: "Power", value: "640 hp", sub: "At 8,000 RPM" },
      { icon: "🏁", label: "Top Speed", value: "202 mph", sub: "325 km/h" },
      { icon: "🌀", label: "Aero", value: "ALA", sub: "Active Aero System" },
    ],
    facts: [
      { label: "Engine", text: "5.2L naturally aspirated V10 producing 640 hp." },
      { label: "Aerodynamics", text: "ALA (Aerodinamica Lamborghini Attiva) manages downforce dynamically." },
      { label: "Lap Record", text: "Set the Nürburgring production car lap record in its class." },
      { label: "Drive", text: "RWD layout sharpens response and maximizes driver engagement." },
    ],
  },
  {
    name: "Lamborghini Countach", series: "Retro Evolution", hp: "803", engine: "6.5L V12 + 48V",
    topSpeed: "221 mph", accel: "2.8s", image: "/collection/car_9.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.8s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "6.5L V12", sub: "48V mild hybrid" },
      { icon: "💪", label: "Power", value: "803 hp", sub: "Combined output" },
      { icon: "🏁", label: "Top Speed", value: "221 mph", sub: "355 km/h" },
      { icon: "🏆", label: "Units", value: "112", sub: "Worldwide only" },
    ],
    facts: [
      { label: "Engine", text: "6.5L V12 paired with a 48-volt mild-hybrid system producing 803 hp." },
      { label: "Heritage", text: "Homage to the 1970s icon with modern carbon fiber architecture." },
      { label: "Production", text: "Limited to just 112 units — one per original Countach produced." },
      { label: "Design", text: "Scissor doors, wedge bodywork, 7-element LED taillights echo the original." },
    ],
  },
  {
    name: "Essenza SCV12", series: "Pure Track Beast", hp: "830", engine: "6.5L NA V12",
    topSpeed: "217 mph", accel: "2.7s", image: "/collection/car_10.png",
    specs: [
      { icon: "⚡", label: "Acceleration", value: "2.7s", sub: "0–60 mph" },
      { icon: "🔧", label: "Engine", value: "6.5L V12", sub: "Naturally aspirated" },
      { icon: "💪", label: "Power", value: "830 hp", sub: "Track-only output" },
      { icon: "🏁", label: "Top Speed", value: "217 mph", sub: "Estimated" },
      { icon: "🏆", label: "Units", value: "40", sub: "Worldwide only" },
    ],
    facts: [
      { label: "Engine", text: "6.5L naturally aspirated V12 producing 830 hp — shared with Aventador SVJ." },
      { label: "Track Only", text: "No road registration — built exclusively for pure performance use." },
      { label: "Downforce", text: "Massive aero downforce via fixed rear wing and underbody diffuser." },
      { label: "Exclusivity", text: "Only 40 units worldwide, each paired with a simulator training program." },
    ],
  },
];

type Car = typeof carData[0];

function CarDetailOverlay({ car, onClose }: { car: Car; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-4xl bg-[#080808] my-8"
        style={{ boxShadow: "0 0 120px rgba(255,255,255,0.03), 0 40px 100px rgba(0,0,0,0.8)" }}
      >
        {/* ── TOP BAR ── */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/5">
          <div className="flex items-center gap-6">
            <button onClick={onClose} className="flex items-center gap-2 text-white/30 hover:text-white transition-colors duration-300 group">
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-[8px] font-orbitron uppercase tracking-[0.5em]">Back</span>
            </button>
            <div className="w-[1px] h-6 bg-white/10" />
            <div>
              <div className="font-orbitron font-black text-white text-xl uppercase tracking-[0.1em]">APEX</div>
              <div className="text-[8px] text-white/20 tracking-[0.5em] uppercase font-orbitron mt-0.5">Premium Collection</div>
            </div>
          </div>
          <button onClick={onClose} className="text-white/20 hover:text-white text-[9px] font-orbitron uppercase tracking-[0.5em] transition-colors duration-300">
            Close ✕
          </button>
        </div>

        {/* ── BODY ── */}
        <div className="flex flex-col md:flex-row">
          {/* Left — name + image */}
          <div className="flex-1 p-8">
            <div className="mb-2">
              <div className="font-orbitron font-black text-white text-3xl uppercase tracking-[0.05em] leading-none">{car.name}</div>
              <div className="text-white/30 text-[9px] uppercase tracking-[0.5em] font-orbitron mt-2">{car.series}</div>
            </div>
            <div className="text-white/15 text-[9px] tracking-[0.3em] uppercase font-orbitron mb-6">{car.engine} · {car.hp} hp</div>
            <div className="relative overflow-hidden" style={{ aspectRatio: "16/9", background: "radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, transparent 70%)" }}>
              <img src={car.image} alt={car.name} className="w-full h-full object-contain p-6" />
            </div>
          </div>

          {/* Right — quick specs list */}
          <div className="md:w-44 flex-shrink-0 border-l border-white/5 p-6">
            <div className="text-[8px] text-white/20 tracking-[0.6em] uppercase font-orbitron mb-4">Specs</div>
            <div className="flex flex-col gap-4">
              {car.specs.map((s, i) => (
                <div key={i} className="border-b border-white/5 pb-4 last:border-0">
                  <div className="font-orbitron font-black text-white text-base uppercase tracking-wider leading-none">{s.value}</div>
                  <div className="text-[8px] text-white/30 uppercase tracking-[0.4em] font-orbitron mt-1">{s.label}</div>
                  <div className="text-[8px] text-white/15 font-orbitron mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── GORGEOUS SPEC CARDS ── */}
        <div className="px-6 pt-2 pb-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-2 py-4 mb-2">
            <span className="text-[9px] text-white/25 tracking-[0.8em] uppercase font-orbitron">Performance</span>
            <div className="flex-1 h-[1px] bg-white/5" />
          </div>
          <div className="grid grid-cols-5 gap-2">
            {car.specs.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                className="relative group overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  padding: "18px 14px 16px",
                }}
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)" }} />

                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)" }} />

                <div className="text-xl mb-3">{s.icon}</div>
                <div className="font-orbitron font-black text-white leading-none uppercase tracking-tight"
                  style={{ fontSize: s.value.length > 6 ? "13px" : "18px" }}>
                  {s.value}
                </div>
                <div className="text-[7px] text-white/30 uppercase tracking-[0.5em] font-orbitron mt-2">{s.label}</div>
                <div className="text-[7px] text-white/15 font-orbitron mt-1 leading-relaxed">{s.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── KEY FACTS ── */}
        {car.facts?.length > 0 && (
          <div className="px-8 py-6 border-t border-white/5">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[9px] text-white/25 tracking-[0.8em] uppercase font-orbitron">Key Facts</span>
              <div className="flex-1 h-[1px] bg-white/5" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {car.facts.map((fact, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex gap-4 group"
                >
                  <div className="mt-1 w-[2px] min-h-[16px] bg-white/10 flex-shrink-0 group-hover:bg-white/40 transition-colors duration-400" />
                  <div>
                    <div className="text-[8px] text-white/20 uppercase tracking-[0.6em] font-orbitron mb-1">{fact.label}</div>
                    <div className="text-white/50 text-[11px] font-orbitron leading-relaxed tracking-wide uppercase">{fact.text}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Collection() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  return (
    <>
      <section className="py-24 px-6 bg-[#050505]" id="collection">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold tracking-[0.2em] text-white font-orbitron uppercase">
                OUR COLLECTION
              </motion.h2>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                className="text-white/40 mt-4 text-sm tracking-[0.5em] uppercase font-orbitron">
                Experience the evolution of performance
              </motion.p>
            </div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="flex items-center gap-4 text-white/20 text-[10px] font-orbitron uppercase tracking-[0.3em]">
              <span>Total Units: {carData.length}</span>
              <div className="w-12 h-[1px] bg-white/10" />
              <span>Vault Status: Clear</span>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {carData.map((car, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="group relative cursor-pointer" onClick={() => setSelectedCar(car)}>
                <div className="aspect-[16/10] overflow-hidden mb-5 relative"
                  style={{ background: "radial-gradient(ellipse at center, rgba(255,255,255,0.03) 0%, transparent 70%)" }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img src={car.image} alt={car.name}
                    className="w-full h-full object-contain p-6 transform group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-20">
                    <span className="text-white text-[8px] font-orbitron tracking-[0.5em] uppercase bg-black/60 px-4 py-2 backdrop-blur-sm">
                      View Details →
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg tracking-[0.1em] mb-1 font-orbitron uppercase">{car.name}</h3>
                  <p className="text-white/30 text-[9px] uppercase tracking-[0.4em] font-orbitron">{car.series}</p>
                  <div className="mt-3 flex gap-6 text-[9px] font-orbitron tracking-widest text-white/20">
                    <span>{car.hp} HP</span>
                    <span>{car.engine}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedCar && <CarDetailOverlay car={selectedCar} onClose={() => setSelectedCar(null)} />}
      </AnimatePresence>
    </>
  );
}
