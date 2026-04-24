"use client";

import { motion } from "framer-motion";

const menuData = [
  {
    category: "Viennoiserie",
    items: [
      { name: "Signature Butter Croissant", price: "€4.50", desc: "Classic flaky pastry, meticulously laminated with Normandy butter." },
      { name: "Pain au Chocolat", price: "€5.00", desc: "Dark Valrhona chocolate batons encased in our signature dough." },
      { name: "Almond Croissant", price: "€6.50", desc: "Twice-baked, filled with rich frangipane and topped with toasted almonds." },
      { name: "Kouign-Amann", price: "€5.50", desc: "Caramelized layers of buttery dough with a touch of sea salt." },
    ]
  },
  {
    category: "Signature Ice Creams",
    items: [
      { name: "The Frenchy Croissant Swirl", price: "€9.00", desc: "Madagascar vanilla ice cream layered with actual buttery croissant flakes." },
      { name: "Café Noisette", price: "€8.00", desc: "Hazelnut praline infused with single-origin espresso." },
      { name: "Chocolat Noir 70%", price: "€8.50", desc: "Deep, intense dark chocolate sorbet, rich and dairy-free." },
    ]
  },
  {
    category: "Le Café",
    items: [
      { name: "Espresso", price: "€3.50", desc: "Single origin, roasted locally in Paris." },
      { name: "Café Crème", price: "€5.50", desc: "Double shot of espresso with perfectly textured microfoam." },
      { name: "Chocolat Chaud", price: "€7.00", desc: "Thick, luxurious Parisian hot chocolate served with a dollop of fresh cream." },
    ]
  }
];

export default function MenuPage() {
  return (
    <main className="pt-40 pb-32 px-6 max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-24 text-center">
          Our Menu
        </h1>

        <div className="space-y-32">
          {menuData.map((section, idx) => (
            <motion.section 
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <h2 className="text-2xl text-white/90 tracking-[0.2em] uppercase font-light border-b border-white/10 pb-6 mb-12">
                {section.category}
              </h2>
              
              <div className="space-y-12">
                {section.items.map((item) => (
                  <div key={item.name} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl md:text-2xl text-white font-light group-hover:text-white/80 transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex-grow border-b border-dashed border-white/20 mx-4 relative top-[-6px] group-hover:border-white/40 transition-colors"></div>
                      <span className="text-lg text-white/80 font-light">{item.price}</span>
                    </div>
                    <p className="text-white/50 font-light text-sm md:text-base pr-16 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
