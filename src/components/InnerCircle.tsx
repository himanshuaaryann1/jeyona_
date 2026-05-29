import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Check } from 'lucide-react';

export default function InnerCircle() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email) {
      setSubmitted(true);
    }
  };

  const perks = [
    { icon: '🎵', text: 'Early access to new releases' },
    { icon: '🎬', text: 'Behind-the-scenes content' },
    { icon: '⚡', text: 'Exclusive updates & announcements' },
    { icon: '💿', text: 'New music before anyone else' },
  ];

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.3), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Info */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-6 block"
            >
              Exclusive Access
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl text-white tracking-wider mb-6 leading-none"
            >
              Join The
              <span className="block text-gradient">Inner Circle</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-white/50 text-lg leading-relaxed mb-12"
            >
              Get early access to future releases, behind-the-scenes content, exclusive updates, and new music before anyone else.
            </motion.p>

            {/* Perks */}
            <div className="space-y-4">
              {perks.map((perk, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-lg group-hover:bg-blue-500/20 transition-colors">
                    {perk.icon}
                  </div>
                  <span className="text-white/60 text-sm group-hover:text-white/80 transition-colors">{perk.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <div className="relative p-8 md:p-10 rounded-3xl glass-blue border border-blue-500/15 overflow-hidden">
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl"
                style={{ background: 'radial-gradient(ellipse at top right, rgba(59,130,246,0.08), transparent 60%)' }} />

              <div className="relative z-10">
                {!submitted ? (
                  <>
                    <h3 className="font-display text-3xl text-white tracking-wider mb-2">Reserve Your Spot</h3>
                    <p className="text-white/40 text-sm mb-8">Be among the first to know everything.</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="text-xs font-semibold tracking-widest text-white/40 uppercase block mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="Enter your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/8 transition-all"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-xs font-semibold tracking-widest text-white/40 uppercase block mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="Enter your email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/8 transition-all"
                          required
                        />
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-colors mt-2"
                      >
                        <span>Join The Community</span>
                        <Send size={16} />
                      </motion.button>
                    </form>

                    <p className="text-white/25 text-xs text-center mt-5 tracking-wider">
                      No spam. Just real updates from Jeyona.
                    </p>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-20 h-20 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center mx-auto mb-6"
                    >
                      <Check size={36} className="text-blue-400" />
                    </motion.div>
                    <h3 className="font-display text-3xl text-white tracking-wider mb-3">
                      Welcome to the Circle
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      You're now part of something bigger. Exclusive updates coming your way.
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
