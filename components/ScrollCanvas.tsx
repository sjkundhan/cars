"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, motion, useTransform } from "framer-motion";
import Link from "next/link";

const FRAME_COUNT = 120;

export default function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Preload images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = `/sequence/frame_${i}.webp`;
        img.onload = () => {
          loadedCount++;
          setProgress(Math.floor((loadedCount / FRAME_COUNT) * 100));
          if (loadedCount === FRAME_COUNT) {
            setImages(loadedImages);
            setIsLoading(false);
          }
        };
        loadedImages[i] = img;
      }
    };

    loadImages();
  }, []);

  // Draw to canvas when smoothProgress changes
  useEffect(() => {
    if (images.length === 0 || !canvasRef.current) return;

    const render = (val: number) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(val * FRAME_COUNT))
      );
      const img = images[frameIndex];
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");

      if (canvas && context && img) {
        // Clear canvas with background color
        context.fillStyle = "#050505";
        context.fillRect(0, 0, canvas.width, canvas.height);

        // Responsive scaling (contain logic)
        const scale = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;

        context.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          x,
          y,
          img.width * scale,
          img.height * scale
        );
      }
    };

    // Use smoothProgress value
    const unsubscribe = smoothProgress.on("change", (latest) => {
      render(latest);
    });

    // Initial render
    render(smoothProgress.get());

    return () => unsubscribe();
  }, [images, smoothProgress]);

  // Handle canvas resize
  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-background">
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white/40 text-sm tracking-widest uppercase mb-8"
          >
            Initializing Experience
          </motion.div>
          <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-white/60"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="mt-4 text-white/20 text-[10px] font-mono">
            {progress}%
          </div>
        </div>
      )}

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain"
        />
        
        {/* Persistent CTA Button */}
        <div className="absolute top-8 right-8 z-40">
          <Link 
            href="/collection" 
            className="px-6 py-3 border border-white/20 bg-black/40 backdrop-blur-md text-white text-[10px] font-orbitron uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all duration-500 pointer-events-auto"
          >
            Our Collection
          </Link>
        </div>
        
        <ScrollIndicator progress={scrollYProgress} />
        
        <TextOverlays progress={smoothProgress} />
      </div>
    </div>
  );
}

function ScrollIndicator({ progress }: { progress: any }) {
  const opacity = useTransform(progress, [0, 0.05], [1, 0]);

  return (
    <motion.div 
      style={{ opacity }}
      className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/40"
    >
      <div className="text-[9px] tracking-[0.5em] uppercase font-orbitron">Scroll to explore</div>
      <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
    </motion.div>
  );
}

function TextOverlays({ progress }: { progress: any }) {
  // Beat A: 0-20%
  const beatAOpacity = useTransform(progress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const beatAY = useTransform(progress, [0, 0.05, 0.15, 0.2], [20, 0, 0, -20]);

  // Beat B: 25-45%
  const beatBOpacity = useTransform(progress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const beatBY = useTransform(progress, [0.25, 0.3, 0.4, 0.45], [20, 0, 0, -20]);

  // Beat C: 50-70%
  const beatCOpacity = useTransform(progress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
  const beatCY = useTransform(progress, [0.5, 0.55, 0.65, 0.7], [20, 0, 0, -20]);

  // Beat D: 75-95%
  const beatDOpacity = useTransform(progress, [0.75, 0.8, 0.9, 0.95], [0, 1, 1, 0]);
  const beatDY = useTransform(progress, [0.75, 0.8, 0.9, 0.95], [20, 0, 0, -20]);

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {/* Beat A */}
      <motion.div 
        style={{ opacity: beatAOpacity, y: beatAY }}
        className="text-center px-6"
      >
        <h1 className="text-7xl md:text-9xl font-bold tracking-[0.2em] text-white/90 font-orbitron">APEX</h1>
        <p className="text-white/60 text-sm md:text-base tracking-[0.5em] mt-8 uppercase font-orbitron">Redefining Aerodynamics</p>
      </motion.div>

      {/* Beat B */}
      <motion.div 
        style={{ opacity: beatBOpacity, y: beatBY }}
        className="absolute left-[10%] max-w-md"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-[0.2em] text-white/90 font-orbitron">PRECISION</h2>
        <p className="text-white/60 text-xs md:text-sm mt-6 leading-relaxed tracking-[0.2em] font-orbitron uppercase">
          Every curve engineered for maximum downforce. A symphony of carbon and glass.
        </p>
      </motion.div>

      {/* Beat C */}
      <motion.div 
        style={{ opacity: beatCOpacity, y: beatCY }}
        className="absolute right-[10%] max-w-md text-right"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-[0.2em] text-white/90 font-orbitron">EVOLUTION</h2>
        <p className="text-white/60 text-xs md:text-sm mt-6 leading-relaxed tracking-[0.2em] font-orbitron uppercase">
          From concept to concrete. Witness the transformation of performance.
        </p>
      </motion.div>

      {/* Beat D */}
      <motion.div 
        style={{ opacity: beatDOpacity, y: beatDY }}
        className="text-center px-6"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-[0.2em] text-white/90 font-orbitron">THE FUTURE</h2>
        <p className="text-white/60 text-sm md:text-base tracking-[0.5em] mt-8 uppercase font-orbitron">Join the Collective</p>
        <div className="mt-8">
          <Link 
            href="/collection"
            className="px-8 py-4 bg-white text-black text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-white/90 transition-colors pointer-events-auto font-orbitron inline-block"
          >
            Explore Collection
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
