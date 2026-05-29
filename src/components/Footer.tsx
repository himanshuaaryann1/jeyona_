import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Spotify', href: 'https://open.spotify.com/artist/4wWduAImAHRQhBdZUhzYH4' },
  { label: 'Apple Music', href: 'https://music.apple.com/in/artist/jeyona/1727037942' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCWvBRLzKKkfrinxn-2DKr1g' },
  { label: 'Instagram', href: 'https://www.instagram.com/jeyonamusic/' },
];

const quickLinks = [
  { label: 'Releases', href: '#releases' },
  { label: 'Story', href: '#story' },
  { label: 'Vision', href: '#vision' },
  { label: 'Platforms', href: '#platforms' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-display text-6xl text-white tracking-widest mb-4"
              style={{ textShadow: '0 0 40px rgba(59,130,246,0.2)' }}
            >
              JEYONA
            </motion.div>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs mb-6">
              Independent Artist • Songwriter • Producer<br />
              Punjab, India
            </p>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-blue w-fit">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs text-blue-300 tracking-widest">Music Beyond Boundaries</span>
            </div>
          </div>

          {/* Platforms */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.3em] text-white/30 uppercase mb-6">Streaming</h4>
            <div className="space-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/50 text-sm hover:text-white transition-colors tracking-wider group"
                >
                  <span className="border-b border-transparent group-hover:border-white/20 pb-0.5 transition-all">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.3em] text-white/30 uppercase mb-6">Navigate</h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="block text-white/50 text-sm hover:text-white transition-colors tracking-wider group text-left w-full"
                >
                  <span className="border-b border-transparent group-hover:border-white/20 pb-0.5 transition-all">
                    {link.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs tracking-widest">
            © 2026 JEYONA. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/20 text-xs tracking-widest">Built for the artist. Built with vision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
