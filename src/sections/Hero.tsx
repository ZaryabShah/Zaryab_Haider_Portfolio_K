import { useRef } from 'react';
import { motion } from 'framer-motion';
import GlyphScramble from '@/components/GlyphScramble';
import { Award, Database, TrendingUp } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#05050A' }}
    >
      {/* Radial glow behind text */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(42,10,42,0.6) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Sub-header with scramble effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <p className="text-sm md:text-base lg:text-lg text-slate-gray max-w-3xl mx-auto leading-relaxed">
            <GlyphScramble
              text="Large-scale web scraping & API reverse engineering that works even when the site doesn't want to be scraped."
              className="text-sm md:text-base lg:text-lg"
            />
          </p>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight text-off-white mb-10"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          ZARYAB HAIDER
        </motion.h1>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan/40 text-cyan text-xs md:text-sm font-mono backdrop-blur-sm">
            <Award className="w-3.5 h-3.5 md:w-4 md:h-4" />
            Top-Rated on Upwork
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-magenta/40 text-magenta text-xs md:text-sm font-mono backdrop-blur-sm">
            <Database className="w-3.5 h-3.5 md:w-4 md:h-4" />
            20M+ Records Daily
          </span>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan/40 text-cyan text-xs md:text-sm font-mono backdrop-blur-sm">
            <TrendingUp className="w-3.5 h-3.5 md:w-4 md:h-4" />
            99%+ Success Rate
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border-2 border-slate-gray/40 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-magenta" />
        </motion.div>
      </motion.div>
    </section>
  );
}
