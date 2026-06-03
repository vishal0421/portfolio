import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMapPin, FiCalendar, FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import { experiences } from '../data';

function ExperienceCard({ exp, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-16"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-8 w-12 h-12 rounded-2xl flex items-center justify-center z-10"
        style={{ background: `${exp.color}12`, border: `1px solid ${exp.color}25` }}>
        <FiBriefcase size={18} style={{ color: exp.color }} />
      </div>

      {/* Card */}
      <div className="glass-card p-8 hover:border-cyan-400/20 transition-all duration-500">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
          <div>
            <span className="tech-tag mb-3 inline-block">{exp.type}</span>
            <h3 className="font-display font-extrabold text-white text-2xl mb-1">{exp.role}</h3>
            <p className="text-lg font-display font-semibold" style={{ color: exp.color }}>{exp.company}</p>
          </div>
          <div className="space-y-2 text-right">
            <div className="flex items-center gap-2 justify-end">
              <FiCalendar size={12} className="text-white/30" />
              <span className="text-white/50 text-sm font-mono">{exp.duration}</span>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <FiMapPin size={12} className="text-white/30" />
              <span className="text-white/50 text-sm">{exp.location}</span>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-mono">Active</span>
            </div>
          </div>
        </div>

        <p className="text-white/50 text-sm leading-relaxed mb-6">{exp.description}</p>

        {/* Responsibilities */}
        <div className="mb-6">
          <p className="section-label mb-4">Responsibilities</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {exp.responsibilities.map((item, j) => (
              <motion.div
                key={j}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + j * 0.08 }}
                className="flex items-start gap-3"
              >
                <FiCheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
                <p className="text-white/55 text-sm">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div>
          <p className="section-label mb-3">Tech Stack</p>
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="section-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-3">Professional Journey</p>
          <h1 className="section-title text-white mb-4">
            Work <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            Real-world professional development experience building production applications.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          <div className="timeline-line" style={{ left: 24 }} />
          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} i={i} />
            ))}
          </div>
        </div>

        {/* More to come */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 max-w-lg mx-auto inline-block">
            <div className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.15)' }}>
              <FiBriefcase size={20} className="text-[#00e5ff]" />
            </div>
            <h3 className="font-display font-bold text-white mb-2">Growing My Journey</h3>
            <p className="text-white/40 text-sm">
              Currently building hands-on experience at Spectrics Solutions and actively seeking new opportunities.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
