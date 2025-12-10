import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax-like feel */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="Artistic Makeup Hero"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" /> {/* Darkened Overlay for text readability */}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block mb-4 text-sm md:text-base tracking-[0.3em] uppercase font-medium bg-white/10 backdrop-blur-sm px-4 py-1 rounded-full border border-white/20"
        >
          Professional Makeup Artist
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold mb-6 tracking-tight leading-tight text-white drop-shadow-xl"
        >
          VRUTI SONI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl font-light max-w-2xl mx-auto mb-10 text-white/95 drop-shadow-md"
        >
          Enhancing natural beauty with artistic precision and a touch of magic.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="/portfolio"
            className="inline-block bg-white text-black px-8 py-4 rounded-full font-medium tracking-wide hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
      >
        <ArrowDown className="w-6 h-6 opacity-70" />
      </motion.div>
    </section>
  );
}
