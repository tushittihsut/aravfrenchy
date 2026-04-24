"use client";

import React from "react";
import FrenchyScene from "@/components/FrenchyScene";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative bg-[#050505]">
      {/* 400vh Scrollytelling Intro */}
      <FrenchyScene />
      
      {/* New Content Below the Scrollytelling */}
      <div className="relative z-20 bg-[#050505] w-full pt-16 md:pt-32 pb-24 md:pb-48 px-4 md:px-6 overflow-hidden">
        
        {/* Signature Items Section */}
        <section className="max-w-7xl mx-auto mb-32 md:mb-48">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-center mb-24"
          >
            <h2 className="text-3xl md:text-6xl font-light tracking-tight text-white px-2">
              Signature Creations
            </h2>
            <p className="text-white/50 mt-4 md:mt-6 max-w-2xl mx-auto font-light text-sm md:text-base px-4">
              Our bestselling masterpieces, crafted daily in limited quantities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "The Frenchy Croissant Swirl", desc: "Madagascar vanilla layered with buttery croissant flakes." },
              { name: "Pain au Chocolat Noir", desc: "Valrhona chocolate batons encased in signature dough." },
              { name: "Café Noisette Supreme", desc: "Hazelnut praline infused with single-origin espresso." }
            ].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative aspect-square md:aspect-[4/5] bg-white/5 border border-white/10 flex flex-col justify-end p-6 md:p-8 hover:bg-white/10 transition-colors cursor-pointer overflow-hidden"
              >
                {/* Subtle grain overlay */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-cover"></div>
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl text-white font-light mb-2 md:mb-3">{item.name}</h3>
                  <p className="text-white/60 font-light text-xs md:text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Founder Section */}
        <section className="max-w-7xl mx-auto mb-32 md:mb-48">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="space-y-8"
            >
              <div>
                <span className="text-white/40 uppercase tracking-[0.3em] text-xs md:text-sm">The Visionary</span>
                <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mt-2 md:mt-4">
                  Arav
                </h2>
              </div>
              <div className="space-y-4 md:space-y-6 text-white/60 font-light text-sm md:text-lg leading-relaxed">
                <p>
                  Arav's journey began in the bustling kitchens of Lyon, where mastering the delicate art of lamination became an obsession.
                </p>
                <p>
                  Returning home, Arav spent two years perfecting the exact ratio of butter to flour that would allow a croissant to maintain its shattering crispness even when paired with frozen elements. FRENCHY is the culmination of this obsessive pursuit.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="aspect-square bg-white/5 border border-white/10 relative flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-cover"></div>
              <div className="text-white/20 font-light tracking-widest uppercase text-sm">
                Arav in the Kitchen
              </div>
            </motion.div>
          </div>
        </section>

        {/* Interactive Map Section Placeholder */}
        <section className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
              Find Us
            </h2>
            <p className="text-white/50 mt-3 md:mt-4 max-w-xl mx-auto font-light text-sm md:text-base px-4">
              Visit our flagship store in the heart of the city.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5 }}
            className="w-full aspect-[4/3] md:aspect-[21/9] bg-white/5 border border-white/10 relative flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-cover"></div>
            <div className="text-white/30 font-light tracking-widest uppercase text-sm flex flex-col items-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Interactive Map View</span>
            </div>
          </motion.div>
        </section>

      </div>
    </main>
  );
}
