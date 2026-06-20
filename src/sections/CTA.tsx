import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Rocket } from 'lucide-react';

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative py-24 md:py-32 lg:py-40"
      style={{ background: '#05050A' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,229,255,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-off-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Ready to Extract Data at Scale?
          </h2>

          <p className="text-base md:text-lg text-slate-gray max-w-2xl mx-auto">
            Book a free 15-minute scraping assessment and let's discuss how I can build a custom
            data pipeline for your business.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="http://calendly.com/zaryabhaider888"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-cyan text-void font-bold text-base md:text-lg transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] hover:scale-105"
            >
              <Rocket className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              Book a Free 15-Minute Scraping Assessment
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
