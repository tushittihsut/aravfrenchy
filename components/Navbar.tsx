"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.8)"]
  );

  const navBackdropFilter = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  return (
    <motion.header
      style={{
        backgroundColor: navBackground,
        backdropFilter: navBackdropFilter,
      }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/0"
      animate={{
        borderBottomColor: isScrolled ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-between">
        <Link href="/" className="text-white text-xl md:text-2xl font-light tracking-[0.2em] uppercase">
          FRENCHY
        </Link>
        <nav className="flex gap-6 md:gap-12">
          <Link href="/menu" className="text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px] md:text-sm font-light">
            Menu
          </Link>
          <Link href="/about" className="text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px] md:text-sm font-light">
            Our Story
          </Link>
        </nav>
      </div>
    </motion.header>
  );
}
