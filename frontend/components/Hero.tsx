"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const slides = [
  {
    id: 1,
    subtitle: "The original",
    title: "Shine bright",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000",
    categories: ["Ring & Earring", "Bangles & Bracelets", "Drop Necklaces"]
  },
  {
    id: 2,
    subtitle: "Watch our",
    title: "Creative Design",
    img: "https://images.unsplash.com/photo-1599643478123-53d34039722a?auto=format&fit=crop&q=80&w=2000",
    categories: ["Bangles & Bracelets", "Drop Necklaces", "Diamond Necklaces"]
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#b9a68d]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/20 z-10" />
          <img src={slides[current].img} className="w-full h-full object-cover" alt="Luxury Jewelry" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 h-full flex items-center px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 w-full items-center">
          
          {/* Text Content */}
          <div className="text-white">
            <motion.span
              key={`sub-${current}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-2xl font-serif italic block mb-2"
            >
              {slides[current].subtitle}
            </motion.span>
            <motion.h1
              key={`title-${current}`}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-light mb-8"
            >
              {slides[current].title}
            </motion.h1>
            
            <button className="border border-white/40 px-10 py-4 uppercase text-xs tracking-[3px] hover:bg-white hover:text-black transition-all">
              Discover Now
            </button>

            {/* Category Links */}
            <div className="mt-16 space-y-4">
              {slides[current].categories.map((cat, i) => (
                <motion.div 
                    key={cat} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition">
                    <span className="text-[10px]">{i + 1}</span>
                  </div>
                  <span className="text-sm uppercase tracking-widest">{cat}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Rotating History Button */}
          <div className="hidden lg:flex justify-end pr-20 relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="relative w-40 h-40"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                <text className="fill-white text-[7px] uppercase tracking-[4.5px] font-medium">
                  <textPath xlinkHref="#circlePath">Watch Our History • Watch Our History •</textPath>
                </text>
              </svg>
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm cursor-pointer border border-white/20">
              <Play className="fill-white text-white ml-1" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-12 right-12 z-30 flex gap-4">
        <button onClick={prev} className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-black transition">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-black transition">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}