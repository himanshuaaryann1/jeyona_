import { useState, useEffect } from 'react'; // useEffect used in LoadingScreen
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedReleases from './components/FeaturedReleases';
import Story from './components/Story';
import Vision from './components/Vision';
import MusicExperience from './components/MusicExperience';
import Momentum from './components/Momentum';
import Platforms from './components/Platforms';
import CinematicQuote from './components/CinematicQuote';
import SpotifyEmbed from './components/SpotifyEmbed';
import InnerCircle from './components/InnerCircle';
import MediaKit from './components/MediaKit';
import Contact from './components/Contact';
import Footer from './components/Footer';

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center"
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ambient orb */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-7xl md:text-9xl tracking-widest text-white mb-4 relative"
        style={{ textShadow: '0 0 80px rgba(59,130,246,0.5)' }}
      >
        JEYONA
        {/* Glow underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.4, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-xs tracking-[0.5em] text-white uppercase font-heading mb-16"
      >
        Music Beyond Boundaries
      </motion.p>

      {/* Progress Bar */}
      <div className="w-56 h-px bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #3b82f6, #6366f1, #93c5fd)' }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-[#050505] text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Navbar />
            <Hero />
            <FeaturedReleases />
            <Story />
            <Vision />
            <MusicExperience />
            <SpotifyEmbed />
            <Momentum />
            <Platforms />
            <CinematicQuote />
            <InnerCircle />
            <MediaKit />
            <Contact />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
