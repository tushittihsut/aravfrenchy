"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="pt-40 pb-32 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-32">
        
        {/* The Brand Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <div className="mb-12">
            <span className="text-white/40 uppercase tracking-[0.3em] text-sm">The Vision</span>
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mt-4">
              FRENCHY
            </h1>
          </div>
          
          <div className="space-y-8 text-white/70 font-light text-lg md:text-xl leading-relaxed max-w-2xl mx-auto text-justify md:text-center">
            <p>
              Born from a desire to completely reimagine the traditional Parisian patisserie, FRENCHY is an intersection of time-honored craftsmanship and bold, modern indulgence.
            </p>
            <p>
              We believe that dessert should be an experience. It should be visually striking, texturally complex, and unapologetically rich. Our signature creation—the croissant ice cream—is the embodiment of this philosophy: contrasting the delicate, flaky warmth of a freshly baked croissant with the smooth, cold embrace of artisanal ice cream.
            </p>
          </div>
        </motion.section>

        {/* Divider */}
        <div className="w-full flex justify-center">
          <div className="w-[1px] h-24 bg-gradient-to-b from-white/0 via-white/20 to-white/0"></div>
        </div>

        {/* The Founder Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="aspect-[3/4] bg-[#0a0a0a] border border-white/5 relative overflow-hidden flex items-center justify-center">
              {/* Placeholder for founder image */}
              <div className="text-white/20 font-light tracking-widest uppercase text-sm">
                Arav
              </div>
              {/* Subtle grain overlay */}
              <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-cover"></div>
            </div>
            
            <div className="space-y-8">
              <div>
                <span className="text-white/40 uppercase tracking-[0.3em] text-sm">The Founder</span>
                <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mt-4">
                  Arav
                </h2>
              </div>
              
              <div className="space-y-6 text-white/60 font-light text-base md:text-lg leading-relaxed">
                <p>
                  Arav&apos;s journey began in the bustling kitchens of Lyon, where mastering the delicate art of lamination became an obsession. However, traditional pastry always felt like it was missing an element of temperature contrast.
                </p>
                <p>
                  Returning home, Arav spent two years perfecting the exact ratio of butter to flour that would allow a croissant to maintain its shattering crispness even when paired with frozen elements.
                </p>
                <p>
                  FRENCHY is the culmination of this obsessive pursuit—a space designed not just to serve coffee and pastries, but to elevate them into an art form.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

      </div>
    </main>
  );
}
