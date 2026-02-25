import heroImage from "@/assets/hero-image.png";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const LargeHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden selection:bg-white selection:text-black bg-black">
      {/* Background Cinematic Image with Parallax & Zoom */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          initial={{ scale: 1.15, filter: "blur(20px)", opacity: 0 }}
          animate={{ scale: 1, filter: "blur(0px)", opacity: 1 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <img
            src={heroImage}
            alt="Linea Premium Collection"
            className="w-full h-full object-cover brightness-[0.7] md:brightness-[0.8]"
          />
        </motion.div>

        {/* Advanced Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent hidden md:block" />
      </motion.div>

      {/* Floating Light Ambient Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[100%] h-[100%] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]"
        />
      </div>

      {/* Content Container - Better spacing from top to avoid navbar clash */}
      <div className="relative z-20 h-full flex flex-col justify-center px-responsive pt-24 md:pt-32">
        <motion.div
          style={{ opacity }}
          className="max-w-6xl"
        >
          {/* Elite Branding Label */}
          <div className="overflow-hidden mb-8 md:mb-10">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4"
            >
              <div className="w-8 h-[1px] bg-white/40" />
              <p className="text-[9px] md:text-[11px] uppercase tracking-[0.6em] text-white/60 font-bold">
                The Architectural Vision 2026
              </p>
            </motion.div>
          </div>

          {/* Cinematic Headline - Split line reveal with fluid typography */}
          <div className="mb-12 md:mb-20">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "150%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.4, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-fluid-h1 font-light text-white tracking-tighter leading-[0.8]"
              >
                Poetry of
              </motion.h1>
            </div>
            <div className="overflow-hidden mt-2 md:mt-3">
              <motion.h1
                initial={{ y: "150%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.4, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-fluid-h1 font-light text-white tracking-tighter leading-[0.8] italic pl-8 md:pl-24 lg:pl-36 opacity-90"
              >
                Structure.
              </motion.h1>
            </div>
          </div>

          {/* Description & Action Layer */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end gap-16 md:gap-32"
          >
            <div className="space-y-8 max-w-md">
              <p className="text-sm md:text-lg lg:text-xl font-light text-white/50 leading-relaxed italic">
                Designed in Manhattan. Refined over a lifetime. <br />
                Discover pieces that exist at the intersection of architecture and ornament.
              </p>
              <div className="w-20 h-[1px] bg-white/20" />
            </div>

            {/*
              Desktop vertical position tweak:
              The parent flex uses `md:items-end`, so the button aligns to the bottom by default.
              `md:mb-8` adds bottom margin, which pushes the button UP on desktop.
              → To move it HIGHER: increase the value (e.g. md:mb-12, md:mb-16, md:mb-24)
              → To move it LOWER (back toward bottom): decrease or remove md:mb-*
            */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-14 py-7 border border-white/20 text-white text-[10px] uppercase tracking-[0.5em] font-bold transition-all duration-700 overflow-hidden hover:border-white md:mb-12"
            >
              <span className="relative z-10  transition-colors duration-500 group-hover:text-black">Enter Collection</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Brand Stamps & Cues - Optimized for all screens 
            <div className="absolute bottom-12 left-responsive right-responsive z-20 flex items-end justify-between text-white/30 border-t border-white/5 pt-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="flex items-center gap-8"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-bold tracking-widest text-white/60">01</span>
            <div className="w-[1px] h-10 bg-white/10" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/40 mb-1">The New Anthology</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:flex flex-col items-center gap-4 absolute left-1/2 -translate-x-1/2"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>

        <div className="hidden xl:block mb-1">
          <span className="text-[9px] uppercase tracking-[1.2em] text-white/10 font-bold whitespace-nowrap">
            EST. 2026 · ATELIER LINEA
          </span>
        </div>
      </div>
      
      */}

      {/* Vignette effect */}
      <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_15vw_rgba(0,0,0,0.5)]" />
    </section>
  );
};

export default LargeHero;