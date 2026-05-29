import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play, ExternalLink } from 'lucide-react';

const releases = [
  {
    title: 'Nerhe Nerhe',
    type: 'Single',
    year: '2024',
    image: '/images/album-nerhe.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    gradient: 'from-blue-900/80 to-indigo-900/60',
    accentColor: '#3b82f6',
  },
  {
    title: 'Overseas',
    type: 'Single',
    year: '2024',
    image: '/images/album-overseas.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    gradient: 'from-slate-900/80 to-blue-900/60',
    accentColor: '#6366f1',
  },
  {
    title: 'Retro Love',
    type: 'Single',
    year: '2024',
    image: '/images/album-retro.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    gradient: 'from-purple-900/80 to-pink-900/60',
    accentColor: '#a855f7',
  },
  {
    title: 'Different',
    type: 'Single',
    year: '2024',
    image: '/images/album-different.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    gradient: 'from-cyan-900/80 to-blue-900/60',
    accentColor: '#06b6d4',
  },
  {
    title: 'FUEGO',
    type: 'Single',
    year: '2024',
    image: '/images/album-fuego.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    gradient: 'from-orange-900/60 to-red-900/60',
    accentColor: '#f97316',
  },
  {
    title: 'Commitment Issues',
    type: 'Single',
    year: '2024',
    image: '/images/album-commitment.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    gradient: 'from-violet-900/80 to-purple-900/60',
    accentColor: '#8b5cf6',
  },
];

function ReleaseCard({ release, index }: { release: typeof releases[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
      style={{ aspectRatio: '1/1' }}
    >
      {/* Album Art */}
      <div className="absolute inset-0">
        <img
          src={release.image}
          alt={release.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${release.gradient}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      </div>

      {/* Glow Effect on Hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ boxShadow: `0 0 40px ${release.accentColor}40, inset 0 0 40px ${release.accentColor}10` }}
      />

      {/* Border Glow */}
      <div
        className="absolute inset-0 rounded-2xl border opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{ borderColor: `${release.accentColor}50` }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
        {/* Top */}
        <div className="flex justify-between items-start">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ background: `${release.accentColor}30`, color: release.accentColor, border: `1px solid ${release.accentColor}40` }}
          >
            {release.type}
          </span>
          <span className="text-white/40 text-xs tracking-widest">{release.year}</span>
        </div>

        {/* Bottom */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-3xl text-white tracking-wider group-hover:text-white transition-colors">
              {release.title}
            </h3>
            {/* Play Button */}
            <motion.a
              href={release.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.15 }}
              className="w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
              style={{ background: release.accentColor }}
              onClick={(e) => e.stopPropagation()}
            >
              <Play size={18} fill="black" color="black" className="ml-0.5" />
            </motion.a>
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <a
              href={release.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors"
            >
              <ExternalLink size={12} />
              <span className="tracking-wider">Listen on Spotify</span>
            </a>
          </div>
        </div>
      </div>

      {/* Shimmer on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden rounded-2xl">
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>
    </motion.div>
  );
}

export default function FeaturedReleases() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="releases" className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse, #3b82f6, transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="mb-16">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4 block"
          >
            Discography
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl text-white tracking-wider mb-4"
          >
            Featured
            <span className="block text-gradient">Releases</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-white/40 text-lg max-w-xl"
          >
            Each track is a chapter. Each release is a statement.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {releases.map((release, i) => (
            <ReleaseCard key={release.title} release={release} index={i} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-14 flex justify-center"
        >
          <a
            href="https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-10 py-4 rounded-full glass-blue text-white font-semibold tracking-widest text-sm uppercase transition-all duration-300 hover:bg-blue-600/20 border border-blue-500/30 hover:border-blue-400/60"
          >
            View All Releases
            <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
