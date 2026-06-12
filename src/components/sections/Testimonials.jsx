import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '../../data/portfolio.js';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <section className="relative py-32 bg-dark-800 overflow-hidden">
      <div className="orb orb-blue w-80 h-80 top-0 right-0 opacity-10" />

      <div ref={ref} className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16"
        >
          <p className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-3">05. Testimonials</p>
          <h2 className="section-title gradient-text">Kind Words</h2>
          <p className="section-subtitle text-white/50 max-w-xl mx-auto">
            What clients and collaborators say about working with me.
          </p>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass-strong rounded-3xl p-10 border border-white/10 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-white/70 text-lg leading-relaxed mb-8 italic relative">
                <span className="text-5xl text-neon-blue/20 font-serif absolute -top-4 -left-2">"</span>
                {testimonials[current].text}
                <span className="text-5xl text-neon-blue/20 font-serif absolute -bottom-8 -right-2">"</span>
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <img
                  src={testimonials[current].avatar}
                  alt={testimonials[current].name}
                  className="w-12 h-12 rounded-full ring-2 ring-neon-blue/30"
                  loading="lazy"
                />
                <div className="text-left">
                  <p className="font-semibold text-sm text-white">{testimonials[current].name}</p>
                  <p className="text-neon-blue text-xs font-mono">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button onClick={prev} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 hover:text-neon-blue border border-white/10 hover:border-neon-blue/30 transition-all hover:scale-110">
              ←
            </button>
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${i === current ? 'w-6 h-2 bg-neon-blue' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 hover:text-neon-blue border border-white/10 hover:border-neon-blue/30 transition-all hover:scale-110">
              →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
