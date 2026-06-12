import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="loader-container"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {/* Orbs */}
      <div className="absolute w-96 h-96 rounded-full bg-neon-blue/10 blur-3xl top-1/4 left-1/4 animate-pulse-slow" />
      <div className="absolute w-80 h-80 rounded-full bg-neon-purple/10 blur-3xl bottom-1/4 right-1/4 animate-pulse-slow" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center gap-8"
      >
        {/* Logo */}
        <div className="loader-logo">
          &lt;Charan Teja/&gt;
        </div>

        {/* Animated dots */}
        <div className="flex gap-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-neon-blue"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>

        {/* Bar */}
        <div className="loader-bar">
          <div className="loader-progress" />
        </div>

        <p className="text-white/40 text-sm font-mono tracking-widest uppercase">
          Initializing Portfolio...
        </p>
      </motion.div>
    </motion.div>
  );
}
