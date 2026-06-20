import { useEffect, useRef, useState } from 'react';
import Hero from '@/sections/Hero';
import Manifesto from '@/sections/Manifesto';
import Metrics from '@/sections/Metrics';
import CaseStudies from '@/sections/CaseStudies';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';
import { Mail, Calendar } from 'lucide-react';

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    let animId: number;
    const animate = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.15;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${posRef.current.x - 20}px, ${posRef.current.y - 20}px)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetRef.current.x - 4}px, ${targetRef.current.y - 4}px)`;
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Hide on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null;
  }

  return (
    <>
      {/* Outer ring */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-10 h-10 rounded-full border pointer-events-none z-[9999] transition-all duration-300 hidden md:block ${
          isHovering
            ? 'border-cyan scale-150 opacity-60'
            : 'border-cyan/40 scale-100 opacity-40'
        }`}
        style={{ willChange: 'transform' }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-cyan pointer-events-none z-[9999] hidden md:block"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-void/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="group flex items-center gap-2 hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="relative text-off-white font-bold text-sm md:text-base tracking-wider">
              <span className="text-magenta">Z</span>aryab
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
          </button>

          {/* Center nav links */}
          <div className="hidden sm:flex items-center gap-4 md:gap-8">
            <button
              onClick={() => scrollTo('about')}
              className="text-slate-gray hover:text-off-white transition-colors text-xs md:text-sm font-mono uppercase tracking-wider"
            >
              About
            </button>
            <button
              onClick={() => scrollTo('case-studies')}
              className="text-slate-gray hover:text-off-white transition-colors text-xs md:text-sm font-mono uppercase tracking-wider"
            >
              Work
            </button>
            <button
              onClick={() => scrollTo('cta')}
              className="text-slate-gray hover:text-off-white transition-colors text-xs md:text-sm font-mono uppercase tracking-wider"
            >
              Contact
            </button>
          </div>

          {/* Right side CTAs */}
          <div className="flex items-center gap-2 md:gap-3">
            <a
              href="mailto:zaryabhaider888@gmail.com"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 text-slate-gray hover:text-cyan hover:border-cyan/30 transition-all text-xs font-mono"
            >
              <Mail className="w-3 h-3" />
              Email
            </a>
            <a
              href="http://calendly.com/zaryabhaider888"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan text-void text-xs font-bold font-mono hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-all"
            >
              <Calendar className="w-3 h-3" />
              <span className="hidden sm:inline">Book Call</span>
              <span className="sm:hidden">Book</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <div className="relative" style={{ cursor: 'none' }}>
      <CustomCursor />
      <Navigation />
      <Hero />
      <Manifesto />
      <Metrics />
      <CaseStudies />
      <CTA />
      <Footer />
    </div>
  );
}
