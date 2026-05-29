import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, Mail, FileText, Camera, Music, Globe, Users, Mic } from 'lucide-react';

const kitItems = [
  {
    icon: <FileText size={20} />,
    title: 'Artist Biography',
    desc: 'Full press-ready biography available in short, medium and long formats.',
  },
  {
    icon: <Camera size={20} />,
    title: 'Press Photos',
    desc: 'High-resolution professional artist photography for editorial use.',
  },
  {
    icon: <Music size={20} />,
    title: 'Latest Releases',
    desc: 'Complete discography with artwork, metadata, and streaming links.',
  },
  {
    icon: <Globe size={20} />,
    title: 'Streaming Platforms',
    desc: 'All platform links, embeds, and streaming analytics overview.',
  },
  {
    icon: <Users size={20} />,
    title: 'Social Profiles',
    desc: 'All verified social media accounts and community links.',
  },
  {
    icon: <Mic size={20} />,
    title: 'Booking Information',
    desc: 'Booking rider, technical requirements, and availability calendar.',
  },
];

const audienceItems = [
  { label: 'Promoters', icon: '🎪' },
  { label: 'Journalists', icon: '📰' },
  { label: 'Festival Organizers', icon: '🎭' },
  { label: 'Record Labels', icon: '💿' },
  { label: 'Managers', icon: '🤝' },
  { label: 'Collaborators', icon: '🎵' },
];

export default function MediaKit() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="py-32 bg-[#060a14] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.4), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4 block"
          >
            For Industry Professionals
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl text-white tracking-wider mb-4"
          >
            Media
            <span className="block text-gradient">Press Kit</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Everything you need to cover, book, or work with JEYONA.
          </motion.p>
        </div>

        {/* Audience Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {audienceItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + i * 0.07 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/8 text-white/60 text-sm"
            >
              <span>{item.icon}</span>
              <span className="tracking-wider">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Kit Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {kitItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl glass border border-white/5 hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-500/20 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-semibold text-white text-sm tracking-wider mb-2">{item.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Artist Bio Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="p-8 md:p-10 rounded-3xl glass border border-white/5 mb-10"
        >
          <div className="flex items-start justify-between gap-6 mb-6 flex-wrap">
            <div>
              <h3 className="font-display text-3xl text-white tracking-wider mb-1">JEYONA</h3>
              <p className="text-blue-400 text-xs tracking-widest uppercase font-semibold">
                Official Press Biography
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full glass text-white/50 text-xs tracking-widest">#HipHop</span>
              <span className="px-3 py-1 rounded-full glass text-white/50 text-xs tracking-widest">#RnB</span>
              <span className="px-3 py-1 rounded-full glass text-white/50 text-xs tracking-widest">#Punjab</span>
              <span className="px-3 py-1 rounded-full glass text-white/50 text-xs tracking-widest">#Independent</span>
            </div>
          </div>

          <p className="text-white/60 text-sm leading-relaxed mb-4">
            JEYONA is an independent artist, songwriter, and producer from Punjab, India. Emerging as a solo artist in 2024 after years of ghost-producing, he has rapidly built a following of 7,708+ monthly listeners on Spotify alone with over 10 official releases in his debut year.
          </p>
          <p className="text-white/40 text-sm leading-relaxed">
            His sound defies categorization — blending hip-hop, R&B, and futuristic melodies with lyrical depth rooted in real experience. With releases including "Nerhe Nerhe," "Overseas," "Retro Love," and "FUEGO," JEYONA has demonstrated an artistic range that positions him as one of Punjab's most exciting emerging voices in independent music.
          </p>

          <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Genre', value: 'Hip-Hop / R&B' },
              { label: 'Origin', value: 'Punjab, India' },
              { label: 'Label', value: 'Independent' },
              { label: 'Since', value: '2024' },
            ].map((info) => (
              <div key={info.label}>
                <div className="text-white/25 text-xs tracking-widest uppercase mb-1">{info.label}</div>
                <div className="text-white/70 text-sm font-semibold">{info.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.0 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase transition-all"
          >
            <Download size={18} />
            Download Press Kit
          </motion.button>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 px-8 py-4 rounded-full glass-blue border border-blue-500/30 hover:border-blue-400/60 text-white font-semibold text-sm tracking-widest uppercase transition-all"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Mail size={18} />
            Business Inquiry
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
