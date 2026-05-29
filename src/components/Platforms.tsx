import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink } from 'lucide-react';

const platforms = [
  {
    name: 'Spotify',
    description: 'Stream all releases. Follow for updates.',
    stats: '7,708+ Monthly Listeners',
    url: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4',
    color: '#1DB954',
    glowColor: 'rgba(29,185,84,0.25)',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
  },
  {
    name: 'Apple Music',
    description: 'Listen in premium lossless audio quality.',
    stats: 'Available Worldwide',
    url: 'https://music.apple.com/in/artist/jeyona/1727037942',
    color: '#fc3c44',
    glowColor: 'rgba(252,60,68,0.25)',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.064-2.31-2.16-3.09a5.33 5.33 0 00-1.64-.75 7.51 7.51 0 00-1.67-.28c-.065-.003-.13-.008-.195-.01H5.91c-.065.002-.13.007-.195.01-.57.02-1.14.09-1.69.28a5.33 5.33 0 00-1.64.75c-1.096.78-1.843 1.78-2.16 3.09a9.23 9.23 0 00-.24 2.19c-.007.065-.01.13-.012.195v11.75c.002.065.005.13.012.195.03.73.1 1.47.24 2.19.317 1.31 1.064 2.31 2.16 3.09a5.33 5.33 0 001.64.75 7.51 7.51 0 001.67.28c.065.003.13.008.195.01h12.18c.065-.002.13-.007.195-.01.57-.02 1.14-.09 1.69-.28a5.33 5.33 0 001.64-.75c1.096-.78 1.843-1.78 2.16-3.09a9.23 9.23 0 00.24-2.19c.007-.065.01-.13.012-.195V6.319c-.002-.065-.005-.13-.012-.195zm-6.977 7.776l-4.5 2.6a1 1 0 01-1.5-.87V8.37a1 1 0 011.5-.87l4.5 2.6a1 1 0 010 1.8z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    description: 'Watch official videos and performances.',
    stats: 'Official Channel',
    url: 'https://www.youtube.com/channel/UCWvBRLzKKkfrinxn-2DKr1g',
    color: '#FF0000',
    glowColor: 'rgba(255,0,0,0.2)',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    description: 'Behind-the-scenes. Updates. The journey.',
    stats: '@jeyonamusic',
    url: 'https://www.instagram.com/jeyonamusic/',
    color: '#E1306C',
    glowColor: 'rgba(225,48,108,0.2)',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
];

export default function Platforms() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="platforms" className="py-32 bg-[#080d1a] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4 block"
          >
            Listen Everywhere
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl text-white tracking-wider"
          >
            Stream
            <span className="block text-gradient">Everywhere</span>
          </motion.h2>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {platforms.map((platform, i) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative p-8 rounded-3xl glass border border-white/5 overflow-hidden flex items-center gap-6 transition-all duration-500"
              style={{ '--platform-color': platform.glowColor } as React.CSSProperties}
            >
              {/* Hover Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{ background: `radial-gradient(ellipse at center, ${platform.glowColor}, transparent 70%)` }}
              />

              {/* Border on hover */}
              <div
                className="absolute inset-0 rounded-3xl border opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ borderColor: `${platform.color}30` }}
              />

              {/* Icon */}
              <motion.div
                className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center relative z-10"
                style={{ background: `${platform.color}15`, color: platform.color }}
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
              >
                {platform.icon}
              </motion.div>

              {/* Content */}
              <div className="flex-1 relative z-10 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-display text-2xl text-white tracking-wider">{platform.name}</h3>
                  <ExternalLink size={14} className="text-white/30 group-hover:text-white/60 transition-colors" />
                </div>
                <p className="text-white/50 text-sm mb-2">{platform.description}</p>
                <span
                  className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{ color: platform.color, background: `${platform.color}15`, border: `1px solid ${platform.color}30` }}
                >
                  {platform.stats}
                </span>
              </div>

              {/* Arrow */}
              <motion.div
                className="flex-shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center relative z-10 group-hover:border-white/30 transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" opacity={0.5} className="group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
