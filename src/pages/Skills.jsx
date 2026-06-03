import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiRedux,
  SiGit,
  SiGithub,
  SiPostman
} from 'react-icons/si';

import { FaCss3Alt } from 'react-icons/fa';
import { FiCode } from 'react-icons/fi';
import { skillCategories } from '../data';

const iconMap = {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss3: FaCss3Alt,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiRedux,
  SiGit,
  SiGithub,
  SiPostman,
  FiCode
};

function SkillBar({ level, color, inView }) {
  return (
    <div className="skill-bar mt-2">
      <motion.div
        className="skill-bar-fill"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: level / 100 } : { scaleX: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
      />
    </div>
  );
}

function getLevelLabel(level) {
  if (level >= 90) return 'Expert';
  if (level >= 80) return 'Advanced';
  if (level >= 70) return 'Proficient';
  return 'Growing';
}

function SkillCard({ skill, color, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = iconMap[skill.icon] || SiReact;
  const levelLabel = getLevelLabel(skill.level);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="skill-card"
      style={{ borderColor: `${color}30` }}
    >
      <div className="skill-card-top">
        <div className="icon-wrapper" style={{ background: `${color}14`, borderColor: `${color}20` }}>
          <Icon size={22} style={{ color }} />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="skill-name">{skill.name}</h3>
          <p className="skill-label" style={{ color: `${color}cc` }}>{levelLabel}</p>
        </div>

        <span className="skill-percent" style={{ color }}>{skill.level}%</span>
      </div>

      <SkillBar level={skill.level} color={color} inView={inView} />

      <p className="skill-note">Practical experience with real projects and clean, maintainable code.</p>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);
  const totalCategories = skillCategories.length;
  const masteredSkills = skillCategories.flatMap(category => category.skills).filter(skill => skill.level >= 85).length;

  const summaryCards = [
    {
      label: 'Skills Covered',
      value: `${totalSkills}`,
      note: 'A complete snapshot of the technologies I use every day.',
    },
    {
      label: 'Skill Areas',
      value: `${totalCategories}`,
      note: 'Frontend, backend, databases, state management, tools and more.',
    },
    {
      label: 'Expert Level',
      value: `${masteredSkills}+`,
      note: 'Skills I rely on to ship polished, production-ready apps.',
    },
  ];

  const filtered = activeCategory === 'all'
    ? skillCategories
    : skillCategories.filter(c => c.id === activeCategory);

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="section-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Technical Expertise</p>
          <h1 className="section-title text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            A curated set of technologies I've mastered through projects and professional experience.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3 mb-12">
          {summaryCards.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="skills-summary-card"
            >
              <p className="summary-title">{item.label}</p>
              <p className="summary-value">{item.value}</p>
              <p className="summary-note">{item.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-14"
        >
          {[{ id: 'all', label: 'All Skills', color: '#00e5ff' }, ...skillCategories].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-pill ${activeCategory === cat.id ? 'active' : ''}`}
              style={{
                borderColor: activeCategory === cat.id ? `${cat.color}40` : 'rgba(255,255,255,0.08)',
                color: activeCategory === cat.id ? cat.color : 'rgba(255,255,255,0.72)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skill sections */}
        <div className="space-y-12">
          {filtered.map((category, ci) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 rounded-full" style={{ background: category.color }} />
                <h2 className="font-display font-bold text-white text-lg">{category.label}</h2>
                <span className="text-white/20 text-xs font-mono">
                  {category.skills.length} skills
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.skills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} color={category.color} i={i} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack visual strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 glass-card p-8"
        >
          <p className="section-label text-center mb-8">Full Stack at a Glance</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Tailwind CSS',
              'Redux Toolkit', 'Context API', 'Git', 'REST APIs'].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="tech-tag"
                whileHover={{ scale: 1.05 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
