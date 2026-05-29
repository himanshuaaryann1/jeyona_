import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Play, Pause, ExternalLink } from 'lucide-react';

const tracks = [
  { id: 1, title: 'Nerhe Nerhe', duration: '3:24', plays: '2.1K', genre: 'Punjabi Hip-Hop' },
  { id: 2, title: 'Retro Love', duration: '3:48', plays: '1.8K', genre: 'R&B' },
  { id: 3, title: 'Different', duration: '3:12', plays: '1.5K', genre: 'Hip-Hop' },
  { id: 4, title: 'Overseas', duration: '3:56', plays: '1.3K', genre: 'Hip-Hop / R&B' },
  { id: 5, title: 'Magic', duration: '3:30', plays: '1.1K', genre: 'R&B' },
  { id: 6, title: 'Commitment Issues', duration: '3:18', plays: '980', genre: 'R&B' },
  { id: 7, title: 'FUEGO', duration: '2:58', plays: '870', genre: 'Hip-Hop' },
  { id: 8, title: 'TOP G', duration: '3:05', plays: '760', genre: 'Hip-Hop' },
  { id: 9, title: 'Gumrah', duration: '3:42', plays: '640', genre: 'Punjabi' },
  { id: 10, title: 'Shook', duration: '3:22', plays: '520', genre: 'Hip-Hop' },
];

function EqualizerBars({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-0.5 h-5">
      {[1, 2, 3, 4, 5].map((bar) => (
        <motion.div
          key={bar}
          className="w-1 rounded-full bg-blue-400"
          animate={active ? {
            height: ['4px', `${Math.random() * 16 + 8}px`, '4px'],
          } : { height: '4px' }}
          transition={active ? {
            duration: 0.6 + bar * 0.1,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: bar * 0.08,
          } : {}}
        />
      ))}
    </div>
  );
}

export default function MusicExperience() {
  const [playing, setPlaying] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const togglePlay = (id: number) => {
    setPlaying(playing === id ? null : id);
  };

  return (
    <section className="py-32 bg-[#060a14] relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-10"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className="mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-xs font-semibold tracking-[0.3em] text-blue-400 uppercase mb-4 block"
          >
            Full Catalog
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl text-white tracking-wider"
          >
            Music
            <span className="text-gradient"> Experience</span>
          </motion.h2>
        </div>

        {/* Spotify-like Player UI */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="rounded-3xl glass overflow-hidden border border-white/5"
        >
          {/* Player Header */}
          <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#3b82f6">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
              </div>
              <div>
                <div className="font-semibold text-white text-sm">JEYONA</div>
                <div className="text-white/40 text-xs tracking-wider">Artist • Punjab, India</div>
              </div>
            </div>
            <a
              href="https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 transition-colors font-semibold tracking-wider"
            >
              Open in Spotify
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Column Headers */}
          <div className="px-6 py-3 grid grid-cols-[2rem_1fr_auto_auto] md:grid-cols-[2rem_1fr_auto_auto_auto] gap-4 border-b border-white/5">
            <span className="text-white/30 text-xs tracking-widest">#</span>
            <span className="text-white/30 text-xs tracking-widest uppercase">Title</span>
            <span className="text-white/30 text-xs tracking-widest uppercase hidden md:block">Genre</span>
            <span className="text-white/30 text-xs tracking-widest uppercase hidden md:block">Plays</span>
            <span className="text-white/30 text-xs tracking-widest uppercase">⏱</span>
          </div>

          {/* Track List */}
          <div className="divide-y divide-white/[0.03]">
            {tracks.map((track, i) => {
              const isPlaying = playing === track.id;
              const isHovered = hovered === track.id;

              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.05 }}
                  onMouseEnter={() => setHovered(track.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`px-6 py-4 grid grid-cols-[2rem_1fr_auto_auto] md:grid-cols-[2rem_1fr_auto_auto_auto] gap-4 items-center cursor-pointer transition-all duration-200 group ${
                    isPlaying
                      ? 'bg-blue-500/10'
                      : 'hover:bg-white/[0.03]'
                  }`}
                  onClick={() => togglePlay(track.id)}
                >
                  {/* Number / Play */}
                  <div className="flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      {isHovered || isPlaying ? (
                        <motion.button
                          key="btn"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          className="text-white"
                        >
                          {isPlaying ? <Pause size={16} /> : <Play size={16} fill="white" />}
                        </motion.button>
                      ) : (
                        <motion.span
                          key="num"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`text-sm font-mono ${isPlaying ? 'text-blue-400' : 'text-white/40'}`}
                        >
                          {i + 1}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Title + Equalizer */}
                  <div className="flex items-center gap-3 min-w-0">
                    {isPlaying && <EqualizerBars active={isPlaying} />}
                    <div className="min-w-0">
                      <div className={`font-semibold text-sm truncate ${isPlaying ? 'text-blue-400' : 'text-white group-hover:text-white'}`}>
                        {track.title}
                      </div>
                      <div className="text-white/40 text-xs">JEYONA</div>
                    </div>
                  </div>

                  {/* Genre */}
                  <span className="text-white/30 text-xs hidden md:block tracking-wider">{track.genre}</span>

                  {/* Plays */}
                  <span className="text-white/30 text-xs hidden md:block font-mono">{track.plays}</span>

                  {/* Duration */}
                  <span className={`text-xs font-mono ${isPlaying ? 'text-blue-400' : 'text-white/40'}`}>
                    {track.duration}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="px-6 py-5 border-t border-white/5 flex items-center justify-between">
            <span className="text-white/30 text-xs tracking-wider">10 songs • available on all platforms</span>
            <a
              href="https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest uppercase transition-colors"
            >
              Stream Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
