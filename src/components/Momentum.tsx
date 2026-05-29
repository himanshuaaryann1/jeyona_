import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StatProps {
  end: number;
  suffix: string;
  label: string;
  sublabel: string;
  delay: number;
  isYear?: boolean;
}

function AnimatedStat({ end, suffix, label, sublabel, delay, isYear }: StatProps) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const [count, setCount] = useState(isYear ? 2023 : 0);
  const animStarted = useRef(false);

  useEffect(() => {
    if (inView && !animStarted.current) {
      animStarted.current = true;
      const startVal = isYear ? 2020 : 0;
      const duration = 2000;
      const startTime = Date.now() + delay * 1000;

      const timer = setInterval(() => {
        const now = Date.now();
        if (now < startTime) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(startVal + (end - startVal) * eased);
        setCount(current);
        if (progress >= 1) clearInterval(timer);
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, end, delay, isYear]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: delay }}
      className="group relative p-8 rounded-3xl glass-blue border border-blue-500/10 hover:border-blue-400/30 transition-all duration-500 text-center overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle at center, rgba(59,130,246,0.06), transparent)' }} />

      {/* Number */}
      <div className="relative z-10">
        <div className="font-display text-5xl md:text-6xl text-white tracking-wider mb-2">
          <span className="text-gradient">
            {count.toLocaleString()}{suffix}
          </span>
        </div>
        <div className="font-heading text-lg font-600 text-white tracking-widest uppercase mb-1">
          {label}
        </div>
        <div className="text-white/30 text-xs tracking-widest">{sublabel}</div>
      </div>
    </motion.div>
  );
}

export default function Momentum() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const stats = [
    { end: 7708, suffix: '+', label: 'Monthly Listeners', sublabel: 'on Spotify alone', delay: 0.1 },
    { end: 100000, suffix: '+', label: 'Combined Streams', sublabel: 'across all platforms', delay: 0.2 },
    { end: 10, suffix: '+', label: 'Official Releases', sublabel: 'and counting', delay: 0.3 },
    { end: 2024, suffix: '', label: 'Journey Started', sublabel: 'independent since day one', delay: 0.4, isYear: true },
  ];

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4 block"
          >
            Growth
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl text-white tracking-wider mb-4"
          >
            Building
            <span className="block text-gradient">Momentum</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Starting from zero. Growing through pure artistry.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>

        {/* Progress Bar Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 p-8 rounded-3xl glass border border-white/5"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/60 text-sm font-semibold tracking-widest uppercase">Growth Trajectory</span>
            <span className="text-blue-400 text-xs tracking-wider">2024 → Present</span>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Monthly Listeners', pct: 77 },
              { label: 'Stream Engagement', pct: 64 },
              { label: 'Platform Reach', pct: 85 },
            ].map((item, i) => (
              <div key={item.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-white/50 text-xs tracking-wider">{item.label}</span>
                  <span className="text-white/40 text-xs">{item.pct}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg, #3b82f6, #6366f1)' }}
                    initial={{ width: '0%' }}
                    animate={inView ? { width: `${item.pct}%` } : {}}
                    transition={{ duration: 1.5, delay: 0.9 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
