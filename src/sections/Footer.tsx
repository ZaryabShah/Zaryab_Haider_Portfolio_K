import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Matter from 'matter-js';
import { Mail, Linkedin, Github } from 'lucide-react';

const FOOTER_TEXT = 'ZARYAB-HAIDER';

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let animId: number;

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

    // Stars
    const stars: { x: number; y: number; r: number; speed: number; opacity: number }[] = [];
    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.3 + 0.05,
        opacity: Math.random() * 0.8 + 0.2,
      });
    }

    // Shooting stars
    const shootingStars: { x: number; y: number; len: number; speed: number; life: number; maxLife: number }[] = [];

    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      time += 0.016;

      // Draw nebula glows
      const glow1X = w * 0.3 + Math.sin(time * 0.3) * 50;
      const glow1Y = h * 0.4 + Math.cos(time * 0.2) * 30;
      const gradient1 = ctx.createRadialGradient(glow1X, glow1Y, 0, glow1X, glow1Y, 150);
      gradient1.addColorStop(0, 'rgba(255, 46, 204, 0.06)');
      gradient1.addColorStop(1, 'rgba(255, 46, 204, 0)');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, w, h);

      const glow2X = w * 0.7 + Math.cos(time * 0.25) * 40;
      const glow2Y = h * 0.5 + Math.sin(time * 0.35) * 25;
      const gradient2 = ctx.createRadialGradient(glow2X, glow2Y, 0, glow2X, glow2Y, 120);
      gradient2.addColorStop(0, 'rgba(0, 229, 255, 0.05)');
      gradient2.addColorStop(1, 'rgba(0, 229, 255, 0)');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, w, h);

      // Draw stars
      stars.forEach((star) => {
        star.y += star.speed;
        if (star.y > h) {
          star.y = -2;
          star.x = Math.random() * w;
        }
        const twinkle = 0.5 + 0.5 * Math.sin(time * 3 + star.x * 0.01);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
        ctx.fill();
      });

      // Spawn shooting stars randomly
      if (Math.random() < 0.008) {
        shootingStars.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.3,
          len: Math.random() * 60 + 40,
          speed: Math.random() * 4 + 3,
          life: 0,
          maxLife: Math.random() * 30 + 20,
        });
      }

      // Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.life++;
        s.x += s.speed;
        s.y += s.speed * 0.4;

        const fade = s.life < 5 ? s.life / 5 : s.life > s.maxLife - 5 ? (s.maxLife - s.life) / 5 : 1;

        if (s.life >= s.maxLife || s.x > w + s.len || s.y > h + s.len) {
          shootingStars.splice(i, 1);
          continue;
        }

        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y - s.len * 0.4);
        grad.addColorStop(0, `rgba(255, 255, 255, ${fade * 0.8})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y - s.len * 0.4);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      const offset = (time * 5) % gridSize;
      for (let x = offset; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = offset; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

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

export default function Footer() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const charElemsRef = useRef<HTMLSpanElement[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const engineRef = useRef<any>(null);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const width = container.offsetWidth || window.innerWidth;
    const height = container.offsetHeight || window.innerHeight;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.5 },
    });
    engineRef.current = engine;

    const wallThickness = 60;
    const walls = [
      Matter.Bodies.rectangle(width / 2, -wallThickness / 2, width, wallThickness, {
        isStatic: true, render: { visible: false },
      }),
      Matter.Bodies.rectangle(width / 2, height + wallThickness / 2, width, wallThickness, {
        isStatic: true, render: { visible: false },
      }),
      Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true, render: { visible: false },
      }),
      Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true, render: { visible: false },
      }),
    ];
    Matter.Composite.add(engine.world, walls);

    // Create physics letters
    const chars = FOOTER_TEXT.split('');
    const bodies: any[] = [];
    const letterSize = 22;

    chars.forEach((_c: string, i: number) => {
      const spacing = width / (chars.length + 4);
      const x = spacing * (i + 2) + (Math.random() - 0.5) * 30;
      const y = -20 - i * 8;
      const body = Matter.Bodies.rectangle(x, y, letterSize, letterSize, {
        restitution: 0.4,
        friction: 0.3,
        frictionAir: 0.03,
        density: 0.001,
        chamfer: { radius: 3 },
        render: { visible: false },
      });
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 3,
        y: Math.random() * 2,
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.1);
      bodies.push(body);
    });

    Matter.Composite.add(engine.world, bodies);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };
    container.addEventListener('mousemove', handleMouseMove);

    Matter.Events.on(engine, 'beforeUpdate', () => {
      const allBodies = Matter.Composite.allBodies(engine.world);
      allBodies.forEach((body: any) => {
        if (!body.isStatic) {
          const forceMagnitude = 0.0006 * body.mass;
          let attractToX = width / 2;
          let attractToY = height * 0.6;

          const distToMouse = Matter.Vector.magnitude(
            Matter.Vector.sub(body.position, mouseRef.current)
          );

          if (distToMouse < 120) {
            const repelStrength = -0.0025;
            const repelX = (body.position.x - mouseRef.current.x) * repelStrength;
            const repelY = (body.position.y - mouseRef.current.y) * repelStrength;
            Matter.Body.applyForce(body, body.position, {
              x: repelX * body.mass,
              y: repelY * body.mass,
            });
            return;
          }

          Matter.Body.applyForce(body, body.position, {
            x: (attractToX - body.position.x) * forceMagnitude,
            y: (attractToY - body.position.y) * forceMagnitude * 0.4,
          });
        }
      });
    });

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    let animId: number;
    const updatePositions = () => {
      charElemsRef.current.forEach((elem, i) => {
        const body = bodies[i];
        if (elem && body) {
          const x = body.position.x - letterSize / 2;
          const y = body.position.y - letterSize / 2;
          elem.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
        }
      });
      animId = requestAnimationFrame(updatePositions);
    };
    updatePositions();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', handleMouseMove);
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
    };
  }, []);

  const chars = FOOTER_TEXT.split('');

  return (
    <footer
      id="footer"
      className="relative overflow-hidden"
      style={{ background: '#05050A', minHeight: '50vh' }}
    >
      {/* Starfield canvas background */}
      <div className="absolute inset-0">
        <Starfield />
      </div>

      {/* Top gradient fade from CTA section */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none z-10"
        style={{ background: 'linear-gradient(to bottom, #05050A, transparent)' }}
      />

      {/* Physics letter container */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0 z-[1]"
        style={{ minHeight: '50vh' }}
      >
        {chars.map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              if (el) charElemsRef.current[i] = el;
            }}
            className="absolute font-mono font-bold select-none pointer-events-none"
            style={{
              color: i % 2 === 0 ? '#FF2ECC' : '#00E5FF',
              fontSize: '18px',
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              willChange: 'transform',
              opacity: 0.85,
              textShadow: i % 2 === 0
                ? '0 0 12px rgba(255,46,204,0.6), 0 0 24px rgba(255,46,204,0.3)'
                : '0 0 12px rgba(0,229,255,0.6), 0 0 24px rgba(0,229,255,0.3)',
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Decorative corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-magenta/20 pointer-events-none z-[2]" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-cyan/20 pointer-events-none z-[2]" />

      {/* Footer content */}
      <div className="relative z-[3] flex flex-col justify-end" style={{ minHeight: '50vh' }}>
        {/* Large decorative name */}
        <div className="px-4 sm:px-8 pt-16 pb-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="text-center text-[10px] md:text-xs font-mono text-slate-gray/30 tracking-[0.5em] uppercase"
          >
            Web Scraping & API Reverse Engineering
          </motion.p>
        </div>

        {/* Bottom bar */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-between gap-5 py-5 border-t border-white/10"
          >
            <a
              href="mailto:zaryabhaider888@gmail.com"
              className="inline-flex items-center gap-2 text-slate-gray hover:text-cyan transition-colors duration-300 text-sm font-mono"
            >
              <Mail className="w-4 h-4" />
              zaryabhaider888@gmail.com
            </a>

            <div className="flex items-center gap-6">
              <a
                href="https://www.upwork.com/freelancers/~01a21d5c58f0c832d8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-gray hover:text-magenta transition-colors duration-300 text-sm font-mono"
              >
                Upwork
              </a>
              <a
                href="https://www.linkedin.com/in/zaryab-haider-8b7442372/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-gray hover:text-cyan transition-colors duration-300 text-sm font-mono"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/zaryabshah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-gray hover:text-off-white transition-colors duration-300 text-sm font-mono"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>

            <p className="text-xs text-slate-gray/60 font-mono">
              &copy; 2025 Zaryab Haider
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
