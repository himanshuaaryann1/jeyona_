import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Check, MapPin, Mail } from 'lucide-react';

const projectTypes = [
  'Collaboration', 'Booking', 'Press / Interview', 'Sync Licensing', 'Partnership', 'Other'
];

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 bg-[#080d1a] relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-6 block"
            >
              Get In Touch
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl text-white tracking-wider mb-6 leading-none"
            >
              Let's Create
              <span className="block text-gradient">Something</span>
              <span className="block text-white">Legendary</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-white/50 text-base leading-relaxed mb-12"
            >
              Whether you're looking to collaborate, book, feature, or simply connect — reach out and let's start the conversation.
            </motion.p>

            {/* Contact Info */}
            <div className="space-y-5">
              {[
                {
                  icon: <MapPin size={18} />,
                  label: 'Location',
                  value: 'Punjab, India',
                },
                {
                  icon: <Mail size={18} />,
                  label: 'Business',
                  value: 'Via Contact Form',
                },
                {
                  icon: <span className="text-sm">📸</span>,
                  label: 'Instagram',
                  value: '@jeyonamusic',
                  href: 'https://www.instagram.com/jeyonamusic/',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/30 text-xs tracking-widest uppercase">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer"
                        className="text-white/70 text-sm hover:text-blue-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white/70 text-sm">{item.value}</div>
                    )}
                  </div>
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
            <div className="p-8 md:p-10 rounded-3xl glass border border-white/5 relative overflow-hidden">
              <div className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse at top, rgba(59,130,246,0.04), transparent 60%)' }} />

              <div className="relative z-10">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs font-semibold tracking-widest text-white/40 uppercase block mb-2">Name</label>
                        <input
                          type="text"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/20 text-sm focus:outline-none focus:border-blue-500/40 transition-all"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold tracking-widest text-white/40 uppercase block mb-2">Email</label>
                        <input
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/20 text-sm focus:outline-none focus:border-blue-500/40 transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold tracking-widest text-white/40 uppercase block mb-2">Project Type</label>
                      <select
                        value={form.project}
                        onChange={(e) => setForm({ ...form, project: e.target.value })}
                        className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/8 text-white text-sm focus:outline-none focus:border-blue-500/40 transition-all appearance-none cursor-pointer"
                        style={{ colorScheme: 'dark' }}
                        required
                      >
                        <option value="" className="bg-[#0B1020]">Select project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-[#0B1020]">{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold tracking-widest text-white/40 uppercase block mb-2">Message</label>
                      <textarea
                        placeholder="Tell me about your project or idea..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={5}
                        className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/8 text-white placeholder-white/20 text-sm focus:outline-none focus:border-blue-500/40 transition-all resize-none"
                        required
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-colors"
                    >
                      Send Inquiry
                      <Send size={16} />
                    </motion.button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-20 h-20 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center mx-auto mb-6"
                    >
                      <Check size={36} className="text-blue-400" />
                    </motion.div>
                    <h3 className="font-display text-3xl text-white tracking-wider mb-3">Message Sent</h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      Thank you for reaching out. I'll get back to you soon.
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
