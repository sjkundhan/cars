"use client";

const brands = [
  {
    name: "Aston Martin",
    svg: (
      <svg viewBox="0 0 160 70" className="h-10 w-auto" fill="currentColor">
        {/* Wings shape */}
        <path d="M80 20 C60 20 35 28 15 38 C35 32 58 30 80 30 C102 30 125 32 145 38 C125 28 100 20 80 20Z" opacity="0.8"/>
        <path d="M80 30 C58 30 35 32 15 38 C35 42 58 44 80 44 C102 44 125 42 145 38 C125 34 102 30 80 30Z" opacity="0.4"/>
        <text x="80" y="60" textAnchor="middle" fontSize="8" letterSpacing="3" fontWeight="700" fill="currentColor" opacity="0.9">ASTON MARTIN</text>
      </svg>
    ),
  },
  {
    name: "Jaguar",
    svg: (
      <svg viewBox="0 0 120 70" className="h-10 w-auto" fill="currentColor">
        {/* Leaping jaguar silhouette */}
        <path d="M30 40 Q40 20 60 18 Q80 16 90 28 Q85 22 75 24 Q65 20 55 25 Q42 32 38 45 Q35 50 30 40Z" opacity="0.8"/>
        <path d="M38 45 Q50 55 65 50 Q80 45 88 35 Q92 42 85 48 Q70 58 52 55 Q40 52 38 45Z" opacity="0.5"/>
        <text x="60" y="65" textAnchor="middle" fontSize="9" letterSpacing="4" fontWeight="700" fill="currentColor" opacity="0.9">JAGUAR</text>
      </svg>
    ),
  },
  {
    name: "Land Rover",
    svg: (
      <svg viewBox="0 0 140 70" className="h-10 w-auto" fill="currentColor">
        {/* Simple rectangle representing a Land Rover */}
        <rect x="20" y="18" width="100" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
        <rect x="28" y="24" width="84" height="14" rx="2" opacity="0.25"/>
        <text x="70" y="60" textAnchor="middle" fontSize="8" letterSpacing="3" fontWeight="700" fill="currentColor" opacity="0.9">LAND ROVER</text>
      </svg>
    ),
  },
  {
    name: "Lexus",
    svg: (
      <svg viewBox="0 0 110 70" className="h-10 w-auto" fill="currentColor">
        {/* Stylized L emblem */}
        <ellipse cx="55" cy="28" rx="26" ry="20" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
        <path d="M42 20 L42 36 L60 36" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
        <text x="55" y="60" textAnchor="middle" fontSize="9" letterSpacing="4" fontWeight="700" fill="currentColor" opacity="0.9">LEXUS</text>
      </svg>
    ),
  },
  {
    name: "Porsche",
    svg: (
      <svg viewBox="0 0 110 70" className="h-10 w-auto" fill="currentColor">
        {/* Porsche crest outline */}
        <path d="M55 8 L70 16 L70 38 L55 46 L40 38 L40 16 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
        <path d="M40 27 L70 27" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <path d="M55 16 L55 27" stroke="currentColor" strokeWidth="1" opacity="0.4"/>
        <text x="55" y="62" textAnchor="middle" fontSize="9" letterSpacing="3" fontWeight="700" fill="currentColor" opacity="0.9">PORSCHE</text>
      </svg>
    ),
  },
  {
    name: "Audi",
    svg: (
      <svg viewBox="0 0 160 70" className="h-10 w-auto" fill="currentColor">
        {/* Four rings */}
        <circle cx="38" cy="30" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8"/>
        <circle cx="64" cy="30" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8"/>
        <circle cx="90" cy="30" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8"/>
        <circle cx="116" cy="30" r="16" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8"/>
        <text x="77" y="62" textAnchor="middle" fontSize="9" letterSpacing="4" fontWeight="700" fill="currentColor" opacity="0.9">AUDI</text>
      </svg>
    ),
  },
  {
    name: "BMW",
    svg: (
      <svg viewBox="0 0 110 70" className="h-10 w-auto" fill="currentColor">
        {/* BMW roundel */}
        <circle cx="55" cy="28" r="22" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8"/>
        <circle cx="55" cy="28" r="16" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4"/>
        <path d="M55 12 L55 28 M39 28 L55 28" stroke="currentColor" strokeWidth="2" opacity="0.6"/>
        <path d="M55 28 L71 28 M55 28 L55 44" stroke="currentColor" strokeWidth="0.5" opacity="0.2"/>
        <text x="55" y="62" textAnchor="middle" fontSize="9" letterSpacing="4" fontWeight="700" fill="currentColor" opacity="0.9">BMW</text>
      </svg>
    ),
  },
  {
    name: "Bentley",
    svg: (
      <svg viewBox="0 0 130 70" className="h-10 w-auto" fill="currentColor">
        {/* Bentley wings */}
        <path d="M65 24 C50 24 30 30 15 38 C30 34 50 32 65 32 C80 32 100 34 115 38 C100 30 80 24 65 24Z" opacity="0.8"/>
        <path d="M65 32 C50 32 30 34 15 38 C30 42 50 44 65 44 C80 44 100 42 115 38 C100 36 80 32 65 32Z" opacity="0.4"/>
        <circle cx="65" cy="32" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
        <text x="65" y="62" textAnchor="middle" fontSize="9" letterSpacing="3" fontWeight="700" fill="currentColor" opacity="0.9">BENTLEY</text>
      </svg>
    ),
  },
  {
    name: "Rolls-Royce",
    svg: (
      <svg viewBox="0 0 140 70" className="h-10 w-auto" fill="currentColor">
        {/* Spirit of Ecstasy silhouette */}
        <path d="M70 8 L70 36 M62 16 Q70 10 78 16 M60 24 Q70 14 80 24" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.8" strokeLinecap="round"/>
        <path d="M62 34 Q70 38 78 34" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" strokeLinecap="round"/>
        <text x="70" y="58" textAnchor="middle" fontSize="7.5" letterSpacing="2.5" fontWeight="700" fill="currentColor" opacity="0.9">ROLLS-ROYCE</text>
      </svg>
    ),
  },
  {
    name: "Mercedes-Benz",
    svg: (
      <svg viewBox="0 0 140 70" className="h-10 w-auto" fill="currentColor">
        {/* Three-pointed star */}
        <circle cx="70" cy="28" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
        {/* Star points */}
        <path d="M70 6 L70 28 M70 28 L51 39 M70 28 L89 39" stroke="currentColor" strokeWidth="2" opacity="0.9" strokeLinecap="round"/>
        <text x="70" y="62" textAnchor="middle" fontSize="7.5" letterSpacing="2" fontWeight="700" fill="currentColor" opacity="0.9">MERCEDES-BENZ</text>
      </svg>
    ),
  },
  {
    name: "Lamborghini",
    svg: (
      <svg viewBox="0 0 140 70" className="h-10 w-auto" fill="currentColor">
        {/* Bull silhouette */}
        <path d="M50 30 Q46 22 52 18 Q58 14 62 18 Q60 22 58 26 L70 20 L82 26 Q80 22 78 18 Q82 14 88 18 Q94 22 90 30 Q86 36 80 34 Q76 38 70 38 Q64 38 60 34 Q54 36 50 30Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
        <text x="70" y="58" textAnchor="middle" fontSize="8" letterSpacing="2" fontWeight="700" fill="currentColor" opacity="0.9">LAMBORGHINI</text>
      </svg>
    ),
  },
  {
    name: "Koenigsegg",
    svg: (
      <svg viewBox="0 0 140 70" className="h-10 w-auto" fill="currentColor">
        {/* Ghost logo / stylized K */}
        <circle cx="70" cy="26" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
        <path d="M63 16 L63 36 M63 26 L77 16 M63 26 L77 36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
        <text x="70" y="60" textAnchor="middle" fontSize="7.5" letterSpacing="2" fontWeight="700" fill="currentColor" opacity="0.9">KOENIGSEGG</text>
      </svg>
    ),
  },
];

// Duplicate for seamless infinite loop
const allBrands = [...brands, ...brands];

export default function BrandScroller() {
  return (
    <section className="relative py-14 bg-[#050505] overflow-hidden select-none">
      {/* Fade edge masks — no borders */}
      <div className="absolute left-0 top-0 bottom-0 w-40 z-10 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-40 z-10 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />

      {/* Label */}
      <div className="mb-8 text-center">
        <span className="text-[9px] tracking-[1em] uppercase font-orbitron text-white/15">
          Our Partners
        </span>
      </div>

      {/* Scrolling strip */}
      <div className="flex overflow-hidden">
        <div
          className="flex gap-24 items-center"
          style={{
            animation: "brand-marquee 36s linear infinite",
            willChange: "transform",
          }}
        >
          {allBrands.map((brand, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1 text-white/25 hover:text-white/60 transition-all duration-500 group cursor-default shrink-0"
            >
              <div className="group-hover:scale-110 transition-transform duration-500">
                {brand.svg}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes brand-marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        div:hover > div {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
