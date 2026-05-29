import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const storyPoints = [
  'Self-taught artist blending hip-hop, R&B, and futuristic melodies.',
  'Writing, recording, and producing independently since 2024.',
  'From ghost-producing to stepping into his own identity.',
  'Building a sound that feels both raw and forward-thinking.',
  'Every release is a chapter in a much larger story.',
];

export default function Story() {
  const { ref: headerRef, inView: headerInView } = useInView({ threshold: 0.2, triggerOnce: true });
  const { ref: contentRef, inView: contentInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="story" className="py-32 relative overflow-hidden bg-[#080d1a]">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12), transparent)' }} />
        <div className="absolute right-0 bottom-0 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15), transparent)' }} />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, x: -60 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <img
                src="/jeyonamusic_1736790339_3544776744259108426_64290825941.jpg"
                alt="JEYONA"
                className="w-full h-full object-cover object-center"
              />
              {/* Overlay gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 border border-white/10 rounded-3xl" />

              {/* Glow border */}
              <div className="absolute inset-0 rounded-3xl"
                style={{ boxShadow: 'inset 0 0 60px rgba(59,130,246,0.1)' }} />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={headerInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 glass-blue rounded-2xl p-5 backdrop-blur-xl"
            >
              <div className="font-display text-4xl text-blue-400 mb-1">2024</div>
              <div className="text-xs tracking-widest text-white/50 uppercase">Year of Independence</div>
            </motion.div>

            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={headerInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -top-4 -left-4 glass rounded-xl px-4 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">🇮🇳</span>
                <span className="text-xs font-semibold tracking-widest text-white/70 uppercase">Punjab, India</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <div ref={contentRef}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-6 block"
            >
              The Artist
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl text-white tracking-wider mb-8 leading-none"
            >
              A New Wave
              <span className="block text-gradient">From Punjab</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-white/60 text-lg leading-relaxed mb-8"
            >
              Jeyona is a self-taught artist from Punjab at the forefront of a new generation of independent music. Blending hip-hop, R&B, and futuristic melodies into a sound that feels both raw and forward-thinking.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-white/40 text-base leading-relaxed mb-12"
            >
              Writing, recording, and producing independently, his music reflects creative freedom, emotional honesty, and a relentless desire to evolve. Not chasing trends. Creating something uniquely his own.
            </motion.p>

            {/* Story Points */}
            <div className="space-y-4">
              {storyPoints.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={contentInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full border border-blue-500/30 bg-blue-500/10 flex items-center justify-center mt-0.5 group-hover:bg-blue-500/20 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
                    {point}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 }}
              className="mt-12 p-6 rounded-2xl glass border-l-2 border-blue-400"
            >
              <p className="text-white/70 italic text-sm leading-relaxed">
                "The day I recorded my first song, it felt like I had found my purpose. From that moment, music became more than just a passion — it was a calling."
              </p>
              <p className="text-blue-400 text-xs tracking-widest mt-3 uppercase font-semibold">— Jeyona</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
