import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, Globe, Zap } from 'lucide-react';

interface MetricItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

const metrics: MetricItem[] = [
  {
    value: '20M+',
    numericValue: 20,
    suffix: 'M+',
    label: 'records daily',
    icon: <Activity className="w-6 h-6 text-cyan" />,
  },
  {
    value: '50+',
    numericValue: 50,
    suffix: '+',
    label: 'complex sites',
    icon: <Globe className="w-6 h-6 text-magenta" />,
  },
  {
    value: '99.5%',
    numericValue: 99.5,
    suffix: '%',
    label: 'avg success rate',
    icon: <Zap className="w-6 h-6 text-cyan" />,
  },
];

function AnimatedCounter({
  target,
  suffix,
  isInView,
}: {
  target: number;
  suffix: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(target, increment * step);
      setCount(Number(current.toFixed(target % 1 !== 0 ? 1 : 0)));
      if (step >= steps) {
        clearInterval(timer);
        setCount(target);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  return (
    <section
      ref={sectionRef}
      id="metrics"
      className="relative py-20 md:py-28"
      style={{ background: '#05050A' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: 'easeOut',
              }}
              className="relative group"
            >
              <div
                className="relative p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-magenta/30"
                style={{ background: 'rgba(18, 18, 26, 0.8)' }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-magenta/5 to-cyan/5" />

                <div className="relative z-10">
                  <div className="mb-4">{metric.icon}</div>
                  <div
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-off-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <AnimatedCounter
                      target={metric.numericValue}
                      suffix={metric.suffix}
                      isInView={isInView}
                    />
                  </div>
                  <p className="text-sm md:text-base text-slate-gray font-mono uppercase tracking-wider">
                    {metric.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
