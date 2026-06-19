"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Adjusted timings to fit perfectly within the new 350vh scroll duration
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.3], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  const opacity2 = useTransform(scrollYProgress, [0.25, 0.4, 0.6, 0.75], [0, 1, 1, 0]);
  const x2 = useTransform(scrollYProgress, [0.25, 0.4, 0.75], [-100, 0, 0]);

  const opacity3 = useTransform(scrollYProgress, [0.7, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const x3 = useTransform(scrollYProgress, [0.7, 0.85, 1], [100, 0, 0]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10">
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden">
        
        {/* 0% Center */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute flex flex-col items-center text-center px-4"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl uppercase">
            Prashant<br />Sharma
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-white/90 max-w-lg mx-auto font-light">
            BCA Student @ Galgotias University
          </p>
          <p className="mt-2 text-md md:text-lg text-white/70 max-w-lg mx-auto font-light">
            Delhi, India
          </p>
        </motion.div>

        {/* Middle Left */}
        <motion.div 
          style={{ opacity: opacity2, x: x2 }}
          className="absolute left-[5%] md:left-[10%] max-w-md px-4"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-xl">
            BUILDING
          </h2>
          <p className="mt-4 text-lg md:text-xl text-white/80 font-light leading-relaxed">
            Actively upskilling in <strong>Python</strong> and <strong>Web Development</strong>. I believe technology can solve real problems, and I want to be someone who builds those solutions.
          </p>
        </motion.div>

        {/* End Right */}
        <motion.div 
          style={{ opacity: opacity3, x: x3 }}
          className="absolute right-[5%] md:right-[10%] max-w-md text-right px-4 pointer-events-auto"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-xl">
            GROWING
          </h2>
          <p className="mt-4 text-lg md:text-xl text-white/80 font-light leading-relaxed">
            Fast learner, dependable team player, and hungry for knowledge. Currently open to IT Internships.
          </p>
          <a href="mailto:prashantsharmalmp786@gmail.com" className="inline-block mt-6 px-6 py-3 border border-white/30 rounded-full text-white hover:bg-white/10 transition backdrop-blur-md">
            Let's Connect
          </a>
        </motion.div>

      </div>
    </div>
  );
}
