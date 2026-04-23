"use client";

import React, { useRef } from "react";
import FrenchyScene from "@/components/FrenchyScene";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

function ScrollText({
  start,
  end,
  title,
  subtitle,
  scrollYProgress,
}: {
  start: number;
  end: number;
  title: string;
  subtitle: string;
  scrollYProgress: MotionValue<number>;
}) {
  const fadeInStart = start;
  const fadeInEnd = start + 0.05;
  const fadeOutStart = end - 0.05;
  const fadeOutEnd = end;

  const opacity = useTransform(
    scrollYProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [20, 0, 0, -20]
  );

  return (
    <motion.div
      className="fixed top-1/2 left-0 w-full -translate-y-1/2 flex flex-col items-center justify-center text-center px-4 pointer-events-none z-10"
      style={{ opacity, y }}
    >
      <h2 className="text-7xl md:text-9xl font-light tracking-tight text-white/90 mb-6 drop-shadow-2xl">
        {title}
      </h2>
      <p className="text-xl md:text-2xl text-white/60 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
        {subtitle}
      </p>
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main ref={containerRef} className="relative bg-[#050505]">
      <FrenchyScene />
      
      {/* Beat A — 0–20% */}
      <ScrollText
        start={0}
        end={0.2}
        title="FRENCHY"
        subtitle="Where Every Layer Tells a Story"
        scrollYProgress={scrollYProgress}
      />

      {/* Beat B — 25–45% */}
      <ScrollText
        start={0.25}
        end={0.45}
        title="Crafted in Layers"
        subtitle="Flaky, buttery croissants baked to perfection"
        scrollYProgress={scrollYProgress}
      />

      {/* Beat C — 50–70% */}
      <ScrollText
        start={0.5}
        end={0.7}
        title="Indulgence Inside"
        subtitle="Rich vanilla ice cream, smooth and melting"
        scrollYProgress={scrollYProgress}
      />

      {/* Beat D — 75–95% */}
      <ScrollText
        start={0.75}
        end={0.95}
        title="Visit Frenchy"
        subtitle="Taste the Art"
        scrollYProgress={scrollYProgress}
      />
    </main>
  );
}
