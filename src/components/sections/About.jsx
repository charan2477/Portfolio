import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { personalInfo, timeline, achievements } from '../../data/portfolio.js';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="relative py-32 bg-dark-800 overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-purple w-96 h-96 top-0 right-0 opacity-10" />
      <div className="orb orb-blue w-72 h-72 bottom-0 left-0 opacity-10" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-20"
        >
          <p className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-3">01. About Me</p>
          <h2 className="section-title gradient-text">The Human Behind the Code</h2>
          <p className="section-subtitle text-white/50 text-lg max-w-xl mx-auto">
            SIH 2025 Grand Finalist. Full Stack Developer. AI Explorer. Problem Solver.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio + Achievements + Fun facts */}
          <div>
            <motion.div
              variants={fadeUp} custom={1} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="glass rounded-3xl p-8 mb-6 border border-white/10"
            >
              {/* Avatar */}
              <div className="flex items-center gap-5 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink flex items-center justify-center text-xl font-bold shadow-neon-blue tracking-tight">
                  ECT
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl">{personalInfo.name}</h3>
                  <p className="text-neon-blue text-sm font-mono">{personalInfo.role}</p>
                  <p className="text-white/40 text-xs mt-1">📍 {personalInfo.location}</p>
                </div>
              </div>
              <p className="text-white/60 leading-relaxed text-sm">
                {personalInfo.bio.trim()}
              </p>
            </motion.div>

            {/* Achievements */}
            <motion.div
              variants={fadeUp} custom={2} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="mb-6 space-y-3"
            >
              {achievements.map((ach, i) => (
                <div key={i} className="glass rounded-2xl p-4 border border-white/10 hover:border-neon-blue/30 transition-colors flex gap-4 items-start">
                  <span className="text-2xl mt-0.5">{ach.icon}</span>
                  <div>
                    <p className="text-white text-sm font-semibold leading-snug">{ach.title}</p>
                    <p className="text-white/45 text-xs mt-1 leading-relaxed">{ach.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Fun facts chips */}
            <motion.div
              variants={fadeUp} custom={3} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="flex flex-wrap gap-3"
            >
              {['🏆 SIH 2025 Finalist', '🐍 Python Dev', '⚛️ React Enthusiast', '🤖 AI/ML Explorer', '☕ Coffee Powered', '🌍 Andhra Pradesh'].map(fact => (
                <span key={fact} className="glass border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/60 hover:border-neon-blue/30 hover:text-neon-blue transition-all cursor-default">
                  {fact}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Timeline */}
          <div>
            <motion.h3
              variants={fadeUp} custom={1} initial="hidden" animate={inView ? 'visible' : 'hidden'}
              className="font-display font-bold text-lg mb-8 text-white/80"
            >
              Experience & Education
            </motion.h3>
            <div className="relative">
              {/* Line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue via-neon-purple to-transparent" />

              <div className="space-y-8">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp} custom={i + 2} initial="hidden" animate={inView ? 'visible' : 'hidden'}
                    className="relative pl-12"
                  >
                    {/* Dot */}
                    <div className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center text-sm
                      ${item.type === 'work'
                        ? 'bg-neon-blue/20 border border-neon-blue/50 shadow-neon-blue/30'
                        : 'bg-neon-purple/20 border border-neon-purple/50 shadow-neon-purple/30'}
                      shadow-lg`}
                    >
                      {item.type === 'work' ? '💼' : '🎓'}
                    </div>

                    <div className="glass rounded-2xl p-5 border border-white/10 hover:border-neon-blue/20 transition-colors">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                          <p className="text-neon-blue text-xs font-mono mt-0.5">{item.org}</p>
                        </div>
                        <span className="text-white/30 text-xs whitespace-nowrap bg-white/5 px-2 py-1 rounded-full border border-white/10">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-white/50 text-xs leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
