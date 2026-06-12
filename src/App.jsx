import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext.jsx';
import CustomCursor from './components/ui/CustomCursor.jsx';
import Navbar from './components/layout/Navbar.jsx';
import LoadingScreen from './components/ui/LoadingScreen.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import CommandPalette from './components/ui/CommandPalette.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Projects from './components/sections/Projects.jsx';
import Skills from './components/sections/Skills.jsx';
import Services from './components/sections/Services.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/layout/Footer.jsx';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  // Cmd+K / Ctrl+K opens command palette
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen(prev => !prev);
      }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative min-h-screen bg-dark-900 text-white overflow-x-hidden"
        >
          <CustomCursor />
          <ScrollProgress />
          <Navbar onOpenCmd={() => setCmdOpen(true)} />

          <main>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Services />
            <Contact />
          </main>

          <Footer />

          <CommandPalette
            isOpen={cmdOpen}
            onClose={() => setCmdOpen(false)}
          />

          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'rgba(10,15,30,0.95)',
                color: '#f8fafc',
                border: '1px solid rgba(0,212,255,0.3)',
                backdropFilter: 'blur(16px)',
                fontFamily: 'Inter, sans-serif',
              },
            }}
          />
        </motion.div>
      )}
    </ThemeProvider>
  );
}
