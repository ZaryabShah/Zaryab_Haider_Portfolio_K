import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Line {
  points: { x: number; y: number }[];
  color: string;
  speed: number;
  offset: number;
  opacity: number;
}

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = parent.offsetWidth;
      h = parent.offsetHeight;
      canvas.width = w * window.devicePixelRatio;
      canvas.height = h * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resize();
    window.addEventListener('resize', resize);

    const lines: Line[] = [];
    for (let i = 0; i < 30; i++) {
      const points: { x: number; y: number }[] = [];
      const startX = Math.random() * w;
      const startY = Math.random() * h;
      for (let j = 0; j < 5; j++) {
        points.push({
          x: startX + (Math.random() - 0.5) * 300,
          y: startY + (Math.random() - 0.5) * 300,
        });
      }
      lines.push({
        points,
        color: i % 2 === 0 ? '#FF2ECC' : '#00E5FF',
        speed: 0.002 + Math.random() * 0.003,
        offset: Math.random() * Math.PI * 2,
        opacity: 0.15 + Math.random() * 0.25,
      });
    }

    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      time += 0.01;

      lines.forEach((line) => {
        ctx.beginPath();
        ctx.strokeStyle = line.color;
        ctx.globalAlpha = line.opacity * (0.5 + 0.5 * Math.sin(time * 2 + line.offset));
        ctx.lineWidth = 1.5;

        const cx = w / 2 + Math.sin(time + line.offset) * 100;
        const cy = h / 2 + Math.cos(time * 0.7 + line.offset) * 80;

        line.points.forEach((p, i) => {
          const px = p.x + Math.sin(time + i + line.offset) * 40;
          const py = p.y + Math.cos(time * 0.8 + i + line.offset) * 40;
          const dx = cx - px;
          const dy = cy - py;
          const pull = 0.3;
          const fx = px + dx * pull * (i / line.points.length);
          const fy = py + dy * pull * (i / line.points.length);

          if (i === 0) {
            ctx.moveTo(fx, fy);
          } else {
            const prevX = line.points[i - 1].x + Math.sin(time + i - 1 + line.offset) * 40;
            const prevY = line.points[i - 1].y + Math.cos(time * 0.8 + i - 1 + line.offset) * 40;
            const cpx = (prevX + fx) / 2;
            const cpy = (prevY + fy) / 2;
            ctx.quadraticCurveTo(prevX, prevY, cpx, cpy);
          }
        });
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
      style={{ background: '#05050A' }}
    >
      <AnimatedBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-off-white mb-8 leading-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            What I Do
          </h2>

          <p className="text-base md:text-lg lg:text-xl text-slate-gray leading-relaxed">
            I build data pipelines that collect millions of records daily from heavily protected
            websites (Cloudflare, DataDome, Akamai) and reverse engineer private/mobile APIs to
            deliver clean, structured data — on time, every time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
