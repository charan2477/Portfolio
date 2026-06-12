import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../../data/portfolio.js';

const tags = ['All', 'React.js', 'Python', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'FastAPI'];

export default function Projects() {
  const [activeTag, setActiveTag] = useState('All');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = activeTag === 'All'
    ? projects
    : projects.filter(p => p.tags.some(t => t.toLowerCase().includes(activeTag.toLowerCase())));

  return (
    <section id="projects" className="relative py-32 bg-dark-900 overflow-hidden">
      <div className="orb orb-blue w-96 h-96 top-20 -right-20 opacity-10" />
      <div className="orb orb-pink w-72 h-72 bottom-10 left-0 opacity-10" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12"
        >
          <p className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-3">02. Projects</p>
          <h2 className="section-title gradient-text">Things I've Built</h2>
          <p className="section-subtitle text-white/50 max-w-xl mx-auto">
            A curated selection of projects — from SaaS products to AI tools.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 border
                ${activeTag === tag
                  ? 'bg-neon-blue/20 border-neon-blue/50 text-neon-blue shadow-neon-blue/30 shadow-md'
                  : 'glass border-white/10 text-white/50 hover:border-neon-blue/30 hover:text-white'}`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} inView={inView} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center mt-14"
        >
          <a
            href="https://github.com/charan2477"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 px-6 py-3 rounded-full glass border border-white/20 text-white/70 hover:text-white hover:border-neon-blue/50 transition-all duration-300 font-mono text-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View All Repositories on GitHub
            <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="project-card group glass rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

        {/* Overlay on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center gap-4"
              style={{ background: 'rgba(3,7,18,0.7)', backdropFilter: 'blur(4px)' }}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-neon-blue text-dark-900 hover:scale-110 transition-transform"
              >
                Live Demo ↗
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={e => e.stopPropagation()}
                className="px-4 py-2 rounded-full text-xs font-semibold glass border border-white/30 text-white hover:scale-110 transition-transform"
              >
                GitHub →
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Color accent dot */}
        <div
          className="absolute top-3 right-3 w-3 h-3 rounded-full"
          style={{ background: project.color, boxShadow: `0 0 10px ${project.color}` }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-bold text-base mb-2 group-hover:text-neon-blue transition-colors">
          {project.title}
        </h3>
        <p className="text-white/50 text-xs leading-relaxed mb-4">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-white/40 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
