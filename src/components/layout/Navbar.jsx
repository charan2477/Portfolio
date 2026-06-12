import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext.jsx';

const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Projects', target: 'projects' },
  { label: 'Skills', target: 'skills' },
  { label: 'Services', target: 'services' },
  { label: 'Contact', target: 'contact' },
];

export default function Navbar({ onOpenCmd }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map(l => document.getElementById(l.target));
      const current = sections.findLast(s => s && s.getBoundingClientRect().top <= 120);
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled ? 'glass-strong shadow-glass py-3' : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('home')} className="font-display font-bold text-xl gradient-text">
            &lt;Charan Teja/&gt;
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.target}
                onClick={() => scrollTo(link.target)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200
                  ${active === link.target ? 'text-neon-blue' : 'text-white/60 hover:text-white'}`}
              >
                {active === link.target && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-neon-blue/10 rounded-full border border-neon-blue/20"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Cmd palette hint */}
            <button
              onClick={onOpenCmd}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-white/40 border border-white/10 hover:border-neon-blue/30 hover:text-white/70 transition-all glass"
            >
              <span>⌘K</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-base hover:border-neon-blue/40 border border-white/10 transition-all hover:scale-110"
              title="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {/* Resume */}
            <a
              href="#"
              className="hidden md:block btn-primary text-xs py-2 px-5"
            >
              Resume ↗
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="md:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5"
            >
              <span className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 z-40 glass-strong border-b border-white/10 md:hidden"
          >
            <div className="flex flex-col py-4 px-6 gap-1">
              {navLinks.map(link => (
                <button
                  key={link.target}
                  onClick={() => scrollTo(link.target)}
                  className={`py-3 text-left text-sm font-medium border-b border-white/5 transition-colors
                    ${active === link.target ? 'text-neon-blue' : 'text-white/60'}`}
                >
                  {link.label}
                </button>
              ))}
              <a href="#" className="btn-primary text-center mt-3 text-xs">Resume ↗</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
