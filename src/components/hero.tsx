"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence, animate } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight } from "@/components/icons";
import { LoadingScreen } from "@/components/loading-screen";

// ----------------------------------------------------------------------
// GIANT INTERACTIVE 3D SOLAR ARRAY
// ----------------------------------------------------------------------

function SolarPanel({ i, scrollY, glareX }: { i: number, scrollY: any, glareX: any }) {
  const row = Math.floor(i / 5);
  const col = i % 5;
  // Distance from the center panel (2,2)
  const distFromCenter = Math.sqrt(Math.pow(row - 2, 2) + Math.pow(col - 2, 2));
  
  // Predictable pseudo-random height for hydration-safe entrance
  const initialZ = 600 + ((i * 37) % 600);
  
  // Scroll explosion effect: outer panels lift up further in Z-space as user scrolls down
  const scrollZ = useTransform(scrollY, [0, 0.4], [0, distFromCenter * 300]);
  const scrollOpacity = useTransform(scrollY, [0.2, 0.5], [1, 0]);

  return (
    <motion.div 
      style={{ z: scrollZ, opacity: scrollOpacity, transformStyle: "preserve-3d" }}
      className="relative"
    >
      <motion.div
         initial={{ z: initialZ, opacity: 0, rotateX: 20 }}
         animate={{ z: 0, opacity: 1, rotateX: 0 }}
         transition={{ delay: 0.1 + (i * 0.02) + (distFromCenter * 0.1), duration: 1.2, ease: "circOut" }}
         className="relative w-12 sm:w-16 md:w-16 lg:w-20 xl:w-24 aspect-[4/5] bg-ink rounded-lg md:rounded-xl shadow-[inset_0_2px_4px_rgba(255,255,255,0.2),0_10px_20px_rgba(0,0,0,0.5)] overflow-hidden border border-white/10"
      >
        {/* Detailed Grid Lines */}
        <div className="absolute inset-x-0 top-1/3 h-[1px] bg-white/20" />
        <div className="absolute inset-x-0 top-2/3 h-[1px] bg-white/20" />
        <div className="absolute inset-y-0 left-1/3 w-[1px] bg-white/10" />
        <div className="absolute inset-y-0 left-2/3 w-[1px] bg-white/10" />
        
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20" />
        
        {/* Dynamic Sunlight Glare tracking the mouse */}
        <motion.div 
           className="absolute inset-0 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-accent/30 to-transparent -rotate-45" 
           style={{ x: glareX }} 
        />
      </motion.div>
    </motion.div>
  );
}

function InteractiveGiantSolarArray({ smoothX, smoothY, scrollY }: { smoothX: any, smoothY: any, scrollY: any }) {
  // Map global mouse movement to 3D rotation
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [60, 45]);
  const rotateZ = useTransform(smoothX, [-0.5, 0.5], [-25, -45]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["-100%", "200%"]);

  return (
    <div className="absolute inset-0 flex items-center justify-center perspective-[1500px] pointer-events-none mt-12 md:mt-20">
       <motion.div
         className="grid grid-cols-5 gap-1.5 p-3 md:p-5 bg-surface/50 backdrop-blur-md rounded-[24px] md:rounded-[40px] border border-line shadow-[0_40px_80px_rgba(0,0,0,0.05)] transform-gpu"
         style={{ rotateX, rotateZ, transformStyle: "preserve-3d" }}
       >
         {Array.from({ length: 25 }).map((_, i) => (
            <SolarPanel key={i} i={i} scrollY={scrollY} glareX={glareX} />
         ))}
       </motion.div>
    </div>
  );
}

// ----------------------------------------------------------------------
// TECHNICAL BLUEPRINT CALLOUTS
// ----------------------------------------------------------------------

function TechnicalCallout({ 
  x, y, title, metric, desc, lineDirection = "left", delay = 0 
}: { 
  x: string, y: string, title: string, metric: string, desc: string, lineDirection?: "left" | "right", delay?: number 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ delay, duration: 1 }}
      className="absolute z-30 flex items-center pointer-events-auto" 
      style={{ 
         left: x, 
         top: y, 
         // Shift left by 100% so the dot perfectly hits the (x,y) coordinate if line draws left
         transform: lineDirection === "left" ? "translate(-100%, -50%)" : "translate(0, -50%)" 
      }}
    >
       {/* LEFT DIRECTION: Card -> Line -> Dot */}
       {lineDirection === "left" && (
         <>
           <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: delay + 0.5 }} className="bg-white/80 backdrop-blur-xl border border-line p-5 rounded-2xl shadow-card min-w-[220px] max-w-[240px] transition-transform hover:-translate-y-1 cursor-default">
              <div className="text-[10px] text-muted-2 uppercase tracking-widest font-mono font-medium mb-1">{title}</div>
              <div className="text-2xl lg:text-3xl font-display font-semibold text-ink tracking-tight mb-1">{metric}</div>
              <div className="text-xs text-muted leading-relaxed">{desc}</div>
           </motion.div>
           <div className="relative flex items-center">
              <svg className="w-12 sm:w-20 lg:w-32 h-2 overflow-visible mr-[-2px] z-0" viewBox="0 0 100 2" preserveAspectRatio="none">
                 <motion.line x1="100" y1="1" x2="0" y2="1" stroke="#1e7f5c" strokeWidth="1.5" strokeDasharray="4 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: delay + 0.2, duration: 1, ease: "easeOut" }} />
              </svg>
              {/* Target Dot */}
              <div className="absolute right-0 translate-x-1/2 size-3 flex items-center justify-center z-10">
                 <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40" />
                 <div className="size-1.5 bg-accent rounded-full shadow-[0_0_8px_#1e7f5c]" />
              </div>
           </div>
         </>
       )}

       {/* RIGHT DIRECTION: Dot -> Line -> Card */}
       {lineDirection === "right" && (
         <>
           <div className="relative flex items-center">
              {/* Target Dot */}
              <div className="absolute left-0 -translate-x-1/2 size-3 flex items-center justify-center z-10">
                 <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40" />
                 <div className="size-1.5 bg-accent rounded-full shadow-[0_0_8px_#1e7f5c]" />
              </div>
              <svg className="w-12 sm:w-20 lg:w-32 h-2 overflow-visible ml-[-2px] z-0" viewBox="0 0 100 2" preserveAspectRatio="none">
                 <motion.line x1="0" y1="1" x2="100" y2="1" stroke="#1e7f5c" strokeWidth="1.5" strokeDasharray="4 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: delay + 0.2, duration: 1, ease: "easeOut" }} />
              </svg>
           </div>
           <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: delay + 0.5 }} className="bg-white/80 backdrop-blur-xl border border-line p-5 rounded-2xl shadow-card min-w-[220px] max-w-[240px] transition-transform hover:-translate-y-1 cursor-default">
              <div className="text-[10px] text-muted-2 uppercase tracking-widest font-mono font-medium mb-1">{title}</div>
              <div className="text-2xl lg:text-3xl font-display font-semibold text-ink tracking-tight mb-1">{metric}</div>
              <div className="text-xs text-muted leading-relaxed">{desc}</div>
           </motion.div>
         </>
       )}
    </motion.div>
  );
}

// ----------------------------------------------------------------------
// MAIN HERO COMPONENT
// ----------------------------------------------------------------------

export function DesktopHero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  // Global Mouse tracking for the entire section
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set((e.clientX / innerWidth) - 0.5);
    mouseY.set((e.clientY / innerHeight) - 0.5);
  };

  return (
    <section 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[calc(100vh-48px)] bg-bg flex flex-col pt-20 lg:pt-24 z-10 overflow-hidden"
    >
       {/* Subtle Blueprint Grid Background */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

       {/* 1. Minimal Authoritative Header */}
       <motion.div 
         style={{ y }}
         className="relative z-40 flex flex-col items-center text-center px-6 mt-8 pointer-events-none"
       >
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-line bg-white/80 backdrop-blur-md text-[10px] sm:text-xs font-mono font-medium tracking-[0.2em] text-ink uppercase shadow-soft mb-6"
          >
             <span className="size-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_#1e7f5c]" />
             Visual-First Engineering
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
            className="text-[44px] sm:text-[64px] md:text-[80px] lg:text-[90px] font-display font-semibold tracking-tighter leading-[0.95] text-ink text-balance drop-shadow-sm"
          >
             Solar infrastructure, <br className="hidden sm:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-ink via-accent to-accent-3">engineered.</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="mt-8 pointer-events-auto"
          >
            <button className="flex items-center gap-2 h-14 px-8 rounded-full bg-ink text-white font-medium hover:bg-ink/90 hover:-translate-y-0.5 transition-all shadow-button group">
              Explore Our Hardware
              <ArrowUpRight className="size-4 text-white/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
       </motion.div>

       {/* 2. The Massive Interactive Visual Area */}
       <div className="relative w-full flex-grow mt-12 flex items-center justify-center pointer-events-none">
          
          {/* The 3D Component */}
          <InteractiveGiantSolarArray smoothX={smoothX} smoothY={smoothY} scrollY={scrollYProgress} />
          
          {/* Desktop HUD Callouts */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="relative w-0 h-0">
               {/* Left Callout (Pointing to inner left panels) */}
               <TechnicalCallout 
                  x="-120px" y="-20px" 
                  title="Cell Architecture" 
                  metric="Tier-1 Mono" 
                  desc="Sustained conversion efficiency across 25+ year lifespans." 
                  lineDirection="left" 
                  delay={0.8} 
               />
               
               {/* Right Top Callout (Pointing to inner top-right panels) */}
               <TechnicalCallout 
                  x="80px" y="-120px" 
                  title="Scale Deployed" 
                  metric="1.5 GW+" 
                  desc="Active deployment footprint across commercial sectors." 
                  lineDirection="right" 
                  delay={1.0} 
               />

               {/* Right Bottom Callout (Pointing to inner bottom-right panels) */}
               <TechnicalCallout 
                  x="180px" y="40px" 
                  title="Live Telemetry" 
                  metric="94.2%" 
                  desc="Real-time output and grid synchronization metrics." 
                  lineDirection="right" 
                  delay={1.2} 
               />
             </div>
          </div>
       </div>
    </section>
  );
}

function MobilePanel({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="relative w-16 aspect-[4/5] bg-ink rounded-lg shadow-[inset_0_2px_4px_rgba(255,255,255,0.2),0_10px_20px_rgba(0,0,0,0.5)] overflow-hidden border border-white/10"
    >
      <div className="absolute inset-x-0 top-1/3 h-[1px] bg-white/20" />
      <div className="absolute inset-x-0 top-2/3 h-[1px] bg-white/20" />
      <div className="absolute inset-y-0 left-1/3 w-[1px] bg-white/10" />
      <div className="absolute inset-y-0 left-2/3 w-[1px] bg-white/10" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20" />
    </motion.div>
  )
}

function Counter({ value, decimals = 0, duration = 1.5 }: { value: number, decimals?: number, duration?: number }) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v.toFixed(decimals))
    });
    return controls.stop;
  }, [value, decimals, duration, motionValue]);

  return <span>{display}</span>;
}

const PHASE_MESSAGES = [
  { title: "LET'S BUILD A SOLAR FARM", desc: "Welcome to the interactive commercial deployment simulator.", btn: "TAP TO START", dataLabel: "SYSTEM", dataValue: 0, decimals: 0 },
  { title: "LAYING THE GROUNDWORK", desc: "Setting up heavy structural mounts across the site.", btn: "TAP TO DROP PANELS", dataLabel: "SCANNED ZONES", dataValue: 84, decimals: 0 },
  { title: "INSTALLING SOLAR PANELS", desc: "Adding Tier-1 Monocrystalline solar cells.", btn: "TAP TO ANGLE TO SUN", dataLabel: "MODULES INSTALLED", dataValue: 450000, decimals: 0 },
  { title: "CONNECTING TO THE GRID", desc: "Maximizing solar absorption angles.", btn: "TAP TO POWER UP", dataLabel: "GIGAWATTS (GW)", dataValue: 1.5, decimals: 1 },
  { title: "SYSTEM ONLINE!", desc: "The solar farm is fully operational and generating power.", btn: "ENTER SITE", dataLabel: "EFFICIENCY (%)", dataValue: 94.2, decimals: 1 }
];

function CinematicMobileAssembly() {
  const [phase, setPhase] = useState(0);
  
  const rotateX = useMotionValue(55);
  const rotateZ = useMotionValue(-35);
  const ringRotateZ = useTransform(rotateZ, (z) => -z * 1.2);
  const ringRotateZ2 = useTransform(rotateZ, (z) => z * 1.5);
  
  // Drag physics (only active in Phase 4)
  const handleDrag = (event: any, info: any) => {
    if (phase < 4) return;
    rotateZ.set(rotateZ.get() + info.delta.x * 0.5);
    rotateX.set(Math.max(20, Math.min(80, rotateX.get() - info.delta.y * 0.5)));
  };

  const handleNextPhase = () => {
    if (phase < 4) setPhase(p => p + 1);
  };

  return (
    <section className="relative w-full h-[100dvh] bg-ink flex flex-col z-50 overflow-hidden text-white font-mono">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

       {/* Corner Reticles */}
       <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-accent/50 pointer-events-none z-10" />
       <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent/50 pointer-events-none z-10" />
       <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent/50 pointer-events-none z-10" />
       <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-accent/50 pointer-events-none z-10" />

       {/* Top Header - Kept small to focus on 3D */}
       <div className="relative z-40 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
          <div className="flex items-center gap-3">
             <div className="relative size-6 flex items-center justify-center">
                <img 
                  src="/images/gogreen-icon.png" 
                  alt="GoGreen" 
                  className={`relative z-10 w-full h-full object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] transition-all duration-500 ${phase === 4 ? 'brightness-125' : 'brightness-0 invert opacity-80'}`} 
                />
                {phase === 4 && <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-40 shadow-[0_0_15px_#1e7f5c]" />}
             </div>
             <div>
               <div className="text-[10px] font-bold tracking-[0.2em] text-white">GOGREEN OS</div>
               <div className="text-[8px] tracking-widest text-white/50">CINEMATIC ASSEMBLY</div>
             </div>
          </div>
       </div>

       {/* 3D Canvas */}
       <motion.div 
         className="relative flex-grow flex items-center justify-center perspective-[1200px] mt-4"
         animate={{ 
           y: phase === 4 ? "25vh" : "0vh", 
           scale: phase === 4 ? 0.8 : 1,
           opacity: phase === 4 ? 0.6 : 1
         }}
         transition={{ duration: 1.5, ease: "easeInOut" }}
       >
          {/* Drag Overlay (Only grabbable in Phase 4) */}
          <motion.div 
            className={`absolute inset-0 z-30 touch-none ${phase === 4 ? 'cursor-grab active:cursor-grabbing' : ''}`}
            drag={phase === 4}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0}
            onDrag={handleDrag}
          />

          {/* Gyroscope Rings */}
          <motion.div style={{ rotateX, rotateZ: ringRotateZ, transformStyle: "preserve-3d" }} className={`absolute z-0 w-[350px] h-[350px] rounded-full border border-dashed transition-colors duration-1000 pointer-events-none ${phase >= 1 ? 'border-accent/30' : 'border-white/5'}`} />
          <motion.div style={{ rotateX, rotateZ: ringRotateZ2, transformStyle: "preserve-3d" }} className={`absolute z-0 w-[450px] h-[450px] rounded-full border transition-colors duration-1000 pointer-events-none ${phase >= 4 ? 'border-accent/20' : 'border-white/5'}`} />
          
          {/* Base Isometric Floor */}
          <motion.div style={{ rotateX, rotateZ, transformStyle: "preserve-3d" }} className="absolute z-0 w-80 h-80 bg-[linear-gradient(rgba(30,127,92,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(30,127,92,0.1)_1px,transparent_1px)] bg-[size:20px_20px] border border-accent/20 rounded-full shadow-[0_0_50px_rgba(0,0,0,0.8)] pointer-events-none">
             <div className={`absolute inset-0 rounded-full bg-accent/5 transition-opacity duration-1000 ${phase === 4 ? 'opacity-100' : 'opacity-0'}`} />
          </motion.div>

          {/* 3D Holographic Data (Hovering over the grid) */}
          <motion.div 
            style={{ rotateX, rotateZ, transformStyle: "preserve-3d" }}
            className="absolute z-20 pointer-events-none"
          >
             <AnimatePresence>
                {phase > 0 && phase < 4 && (
                   <motion.div 
                     initial={{ opacity: 0, z: 100, scale: 0.5 }}
                     animate={{ opacity: 1, z: 150, scale: 1 }}
                     exit={{ opacity: 0, z: 200, scale: 0 }}
                     transition={{ type: "spring", bounce: 0.4 }}
                     className="absolute -top-32 -left-20 flex flex-col items-center drop-shadow-[0_0_15px_rgba(30,127,92,0.8)]"
                     style={{ transform: "rotateX(-90deg) rotateY(0deg)" }}
                   >
                      <div className="text-[10px] text-accent font-bold tracking-[0.3em] uppercase bg-black/50 px-3 py-1 border border-accent/50 rounded-full backdrop-blur-md mb-2">
                        {PHASE_MESSAGES[phase].dataLabel}
                      </div>
                      <div className="text-6xl font-display font-bold text-white tracking-tighter drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                         <Counter value={PHASE_MESSAGES[phase].dataValue!} decimals={PHASE_MESSAGES[phase].decimals} />
                      </div>
                   </motion.div>
                )}
             </AnimatePresence>
          </motion.div>

          {/* The Array Grid */}
          <motion.div
             style={{ rotateX, rotateZ, transformStyle: "preserve-3d" }}
             className={`relative z-10 grid grid-cols-4 gap-3 p-4 rounded-3xl border transition-all duration-1000 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-none ${phase >= 3 ? 'bg-black/60 border-white/10 backdrop-blur-md' : 'bg-transparent border-transparent'}`}
          >
             {Array.from({ length: 16 }).map((_, i) => (
                <motion.div 
                  key={i} 
                  initial={false}
                  animate={{
                     opacity: phase >= 1 ? 1 : 0,
                     scale: phase >= 1 ? 1 : 0.5,
                     z: phase >= 2 ? 0 : 100,
                     rotateX: phase >= 3 ? 25 : 0
                  }}
                  transition={{ 
                     type: "spring", 
                     stiffness: 150, 
                     damping: 15, 
                     delay: phase >= 2 ? (i % 4) * 0.08 : 0 
                  }}
                  className={`relative w-14 sm:w-16 aspect-[4/5] rounded-lg transition-colors duration-500 transform-style-3d ${phase >= 4 ? 'shadow-[0_0_20px_rgba(30,127,92,0.4)]' : ''}`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                   <div className={`absolute inset-0 border-2 border-white/20 rounded-lg transition-opacity ${phase >= 1 && phase < 2 ? 'opacity-100' : 'opacity-0'}`} />
                   <div className={`absolute inset-0 rounded-lg overflow-hidden border transition-all duration-1000 ${phase >= 2 ? 'opacity-100' : 'opacity-0'} ${phase === 4 ? 'border-accent/50 shadow-[inset_0_0_20px_rgba(30,127,92,0.5)] bg-gradient-to-b from-gray-700 to-gray-900' : 'border-white/10 bg-gradient-to-b from-gray-800 to-black'}`}>
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50" />
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                         <defs>
                            <pattern id={`grid-${i}`} width="8" height="8" patternUnits="userSpaceOnUse">
                               <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
                            </pattern>
                         </defs>
                         <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                      </svg>
                      {phase === 4 && (
                        <motion.div 
                          className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-accent/30 to-transparent"
                          animate={{ y: ["-100%", "100%"] }}
                          transition={{ duration: 1.5 + (i % 3) * 0.5, repeat: Infinity, ease: "linear" }}
                        />
                      )}
                   </div>
                   <div className={`absolute -bottom-1 inset-x-0 h-1 bg-white/20 rounded-b-lg transform origin-bottom rotate-x-90 transition-opacity ${phase >= 2 ? 'opacity-100' : 'opacity-0'}`} />
                </motion.div>
             ))}
          </motion.div>
       </motion.div>

       {/* The Hero Copy Reveal (Phase 4 only) */}
       <AnimatePresence>
          {phase === 4 && (
             <motion.div 
               initial={{ opacity: 0, y: -50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5, duration: 1 }}
               className="absolute top-24 sm:top-32 inset-x-0 z-50 flex flex-col items-center text-center px-6 pointer-events-auto"
             >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-line bg-white/10 backdrop-blur-md text-[10px] font-mono font-medium tracking-[0.2em] text-white uppercase shadow-soft mb-6">
                   <span className="size-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_#1e7f5c]" />
                   Visual-First Engineering
                </div>
                <h1 className="text-5xl font-display font-semibold tracking-tighter leading-[1] text-white text-balance drop-shadow-sm mb-4">
                   Solar infrastructure, <br/> <span className="text-accent">engineered.</span>
                </h1>
                <p className="text-xs text-white/60 mb-8 max-w-xs leading-relaxed">
                   We design, procure, and construct premium utility-scale solar farms. Swipe down to explore our capabilities.
                </p>
                <button className="flex items-center gap-2 h-14 px-8 rounded-full bg-white text-ink font-bold hover:bg-white/90 hover:-translate-y-0.5 transition-all shadow-button group text-sm">
                   Explore Our Hardware
                   <ArrowUpRight className="size-4 text-ink/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
             </motion.div>
          )}
       </AnimatePresence>

       {/* Main Action Console */}
       <AnimatePresence>
         {phase < 4 && (
           <motion.div 
             exit={{ opacity: 0, y: 50 }}
             className="absolute bottom-0 inset-x-0 z-40 p-6 flex flex-col items-center bg-gradient-to-t from-black via-black/90 to-transparent pb-8 border-t border-white/5"
           >
              <AnimatePresence mode="wait">
                <motion.div 
                  key={phase}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="w-full max-w-sm mb-4 text-center"
                >
                   <h3 className="text-xs font-bold text-white tracking-[0.2em] mb-1">{PHASE_MESSAGES[phase].title}</h3>
                   <p className="text-[10px] text-white/50">{PHASE_MESSAGES[phase].desc}</p>
                </motion.div>
              </AnimatePresence>

              <button 
                onClick={handleNextPhase} 
                className="w-full max-w-sm h-14 bg-accent hover:bg-accent-2 active:scale-95 transition-all text-white font-bold tracking-[0.2em] rounded-xl flex items-center justify-center border border-accent shadow-[0_0_20px_rgba(30,127,92,0.3)] relative overflow-hidden group text-sm"
              >
                 <span className="relative z-10">{PHASE_MESSAGES[phase].btn}</span>
                 <div className="absolute inset-0 bg-white w-0 group-active:w-full transition-all duration-300 opacity-20" />
              </button>
           </motion.div>
         )}
       </AnimatePresence>
    </section>
  )
}

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      
      {/* Hide hero entirely while loading to prevent flashes */}
      <div className={!isLoaded ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}>
        <div className="hidden lg:block"><DesktopHero /></div>
        <div className="block lg:hidden"><CinematicMobileAssembly /></div>
      </div>
    </>
  )
}
