"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useSpring, useTransform, motion, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 120;

export default function FrenchyScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      
      const handleLoadOrError = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = images;
          setIsReady(true);
        }
      };

      img.onload = handleLoadOrError;
      img.onerror = handleLoadOrError;
      
      // Using the copied and renamed jpg files
      img.src = `/sequence/frame_${i}.jpg`;
      
      images.push(img);
    }
  }, []);

  const renderFrame = useCallback((index: number) => {
    if (!canvasRef.current || !imagesRef.current[index]) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // object-fit contain logic
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.min(hRatio, vRatio);

    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }, []);

  // Handle canvas sizing and initial render
  useEffect(() => {
    if (!isReady || !canvasRef.current) return;

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.floor(smoothProgress.get() * (FRAME_COUNT - 1)));
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initial sizing

    return () => window.removeEventListener("resize", handleResize);
  }, [isReady, smoothProgress, renderFrame]);



  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (isReady) {
      const frameIndex = Math.floor(latest * (FRAME_COUNT - 1));
      renderFrame(Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex)));
    }
  });

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "400vh" }}>
      {!isReady && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]">
          <div className="text-white/60 uppercase tracking-[0.2em] mb-4 text-sm font-light">
            Preparing the Experience
          </div>
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-white/60"
              initial={{ width: "0%" }}
              animate={{ width: `${(imagesLoaded / FRAME_COUNT) * 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>
      )}

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        
        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: useTransform(smoothProgress, [0, 0.1], [1, 0]) }}
        >
          <div className="text-white/50 text-xs uppercase tracking-[0.3em]">Scroll to Explore</div>
          <motion.div 
            className="w-[1px] h-12 bg-white/30 origin-top"
            animate={{ scaleY: [0, 1, 0], translateY: [0, 0, 20] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
