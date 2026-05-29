import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';

export default function CinematicQuote() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.0]);

  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const words = ['Built', 'Independently.', 'Driven', 'By', 'Vision.', 'Defined', 'By', 'Sound.'];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: bgScale }}
      >
        <div className="absolute inset-0 bg-[#050505]" />
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 60%)' }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08), transparent)' }}
          animate={{ x: [0, 80, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(147,197,253,0.06), transparent)' }}
          animate={{ x: [0, -60, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </motion.div>

      {/* Horizontal Scan Line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-5">
        <motion.div
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-400/20 to-transparent"
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Content */}
      <div ref={ref} className="relative z-20 max-w-6xl mx-auto px-6 lg:px-12 text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-blue-400/50" />
          <span className="text-xs font-semibold tracking-[0.4em] text-blue-400 uppercase">The Statement</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-blue-400/50" />
        </motion.div>

        {/* Quote - Word by word reveal */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-16">
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 80, rotateX: -30 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                duration: 0.9,
                delay: 0.2 + i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`font-display leading-none tracking-wider block ${
                word === 'Independently.' || word === 'Vision.' || word === 'Sound.'
                  ? 'text-gradient text-[clamp(3rem,8vw,7rem)]'
                  : 'text-white text-[clamp(3rem,8vw,7rem)]'
              }`}
              style={{
                textShadow: '0 0 80px rgba(59,130,246,0.15)',
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-10"
        />

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
          className="text-white/30 text-sm tracking-[0.3em] uppercase font-semibold"
        >
          JEYONA • Music Beyond Boundaries • Punjab, India
        </motion.p>
      </div>
    </section>
  );
}
