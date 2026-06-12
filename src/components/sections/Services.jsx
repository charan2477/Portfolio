import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { services } from '../../data/portfolio.js';

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="relative py-32 bg-dark-900 overflow-hidden">
      <div className="orb orb-purple w-96 h-96 -top-20 -right-20 opacity-10" />
      <div className="orb orb-pink w-72 h-72 bottom-10 -left-20 opacity-10" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16"
        >
          <p className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-3">04. Services</p>
          <h2 className="section-title gradient-text">What I Offer</h2>
          <p className="section-subtitle text-white/50 max-w-xl mx-auto">
            End-to-end solutions from concept to deployment — I handle the full stack.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-3xl p-7 border border-white/10 hover:border-neon-purple/30
                         transition-all duration-400 hover:shadow-neon-purple cursor-default"
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/10
                              flex items-center justify-center text-3xl mb-5 border border-white/10
                              group-hover:border-neon-purple/40 group-hover:shadow-neon-purple/30 group-hover:shadow-lg
                              transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="font-display font-bold text-lg mb-3 group-hover:text-neon-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-5">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-white/40">
                    <span className="w-1 h-1 rounded-full bg-neon-blue flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
