import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { skills } from '../../data/portfolio.js';

const categories = [
  { key: 'frontend', label: '🖥️ Frontend', color: '#00d4ff' },
  { key: 'backend', label: '⚙️ Backend', color: '#7c3aed' },
  { key: 'tools', label: '🛠️ Tools', color: '#f472b6' },
];

function SkillBar({ name, level, icon, color, inView, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{name}</span>
        </div>
        <span className="text-xs font-mono text-white/40">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
          style={{ background: `linear-gradient(90deg, ${color}cc, ${color})` }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('frontend');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const currentCategory = categories.find(c => c.key === active);
  const currentSkills = skills[active] || [];

  return (
    <section id="skills" className="relative py-32 bg-dark-800 overflow-hidden">
      <div className="orb orb-blue w-80 h-80 top-0 left-1/4 opacity-10" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16"
        >
          <p className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-3">03. Skills</p>
          <h2 className="section-title gradient-text">My Tech Arsenal</h2>
          <p className="section-subtitle text-white/50 max-w-xl mx-auto">
            Technologies I work with daily and the expertise level I've built over the years.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex gap-3 justify-center mb-12"
        >
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border
                ${active === cat.key
                  ? 'text-white border-transparent'
                  : 'glass border-white/10 text-white/50 hover:text-white hover:border-white/20'}`}
              style={active === cat.key ? {
                background: `linear-gradient(135deg, ${cat.color}22, ${cat.color}11)`,
                borderColor: `${cat.color}55`,
                boxShadow: `0 0 20px ${cat.color}22`,
              } : {}}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-5 max-w-4xl mx-auto">
          {currentSkills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              {...skill}
              color={currentCategory.color}
              inView={inView}
              index={i}
            />
          ))}
        </div>

        {/* Tech logos row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-white/30 text-xs tracking-widest uppercase mb-6">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Redux', 'Prisma', 'Firebase', 'Vercel', 'Nginx', 'Jest', 'Webpack', 'Sass', 'OpenAI API', 'Stripe', 'Socket.io'].map(tech => (
              <span key={tech} className="glass border border-white/10 rounded-full px-3 py-1 text-xs text-white/40 hover:text-neon-blue hover:border-neon-blue/30 transition-all cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
