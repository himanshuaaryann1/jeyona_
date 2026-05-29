import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const lines = [
    'Not Following The Wave.',
    'Creating It.',
  ];

  return (
    <section ref={sectionRef} id="vision" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <img
          src="/images/vision-bg.jpg"
          alt=""
          className="w-full h-[130%] object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/40 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 to-[#050505]/80" />
      </motion.div>

      {/* Moving Light Effect */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div ref={ref} className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 py-32 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-8 block"
        >
          The Vision
        </motion.span>

        {/* Headline */}
        <div className="mb-12">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                className="font-display text-[clamp(3rem,8vw,7rem)] leading-none tracking-wider"
                style={{
                  color: i === 0 ? '#ffffff' : 'transparent',
                  WebkitTextStroke: i === 1 ? '1px rgba(59,130,246,0.8)' : undefined,
                  textShadow: i === 0 ? '0 0 60px rgba(59,130,246,0.2)' : undefined
                }}
              >
                {line}
              </h2>
            </motion.div>
          ))}
        </div>

        {/* Content Paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="max-w-2xl mx-auto space-y-6"
        >
          <p className="text-white/60 text-lg leading-relaxed">
            Every artist has influences. Few create something unmistakably their own.
          </p>
          <p className="text-white/50 text-base leading-relaxed">
            JEYONA combines emotion, atmosphere, and modern production into a sound that refuses to fit inside one category. His goal isn't simply releasing music — it's creating moments that stay with listeners long after the song ends.
          </p>
        </motion.div>

        {/* Three Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: '🎵', title: 'Emotion', desc: 'Every track built on raw, honest feeling.' },
            { icon: '🌊', title: 'Atmosphere', desc: 'Sonic worlds that pull you completely in.' },
            { icon: '⚡', title: 'Evolution', desc: 'Constantly pushing beyond what exists.' },
          ].map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 + i * 0.15 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-blue rounded-2xl p-8 text-center group cursor-default"
            >
              <div className="text-4xl mb-4">{pillar.icon}</div>
              <h3 className="font-display text-2xl text-blue-300 tracking-wider mb-3">{pillar.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
