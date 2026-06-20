import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

interface GlyphScrambleProps {
  text: string;
  className?: string;
}

export default function GlyphScramble({ text, className }: GlyphScrambleProps) {
  const [display, setDisplay] = useState('');
  const frameRef = useRef(0);
  const isActive = useRef(true);

  useEffect(() => {
    isActive.current = true;
    let iteration = 0;
    const totalIterations = text.length * 3;

    const animate = () => {
      if (!isActive.current) return;

      let result = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          result += ' ';
        } else if (i < iteration / 3) {
          result += text[i];
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      setDisplay(result);
      iteration++;

      if (iteration <= totalIterations) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          if (isActive.current) {
            iteration = 0;
            frameRef.current = requestAnimationFrame(animate);
          }
        }, 3000);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      isActive.current = false;
      cancelAnimationFrame(frameRef.current);
    };
  }, [text]);

  return (
    <span ref={useRef<HTMLSpanElement>(null)} className={cn('font-mono text-magenta', className)}>
      {display || text}
    </span>
  );
}
