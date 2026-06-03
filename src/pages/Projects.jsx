import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCheckCircle } from 'react-icons/fi';
import { projects, projectFilters } from '../data';

function ProjectCard({ project, i, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.12, duration: 0.5 }}
      className="glass-card overflow-hidden cursor-pointer group"
      onClick={() => onClick(project)}
      style={{ borderRadius: 20 }}
    >
      {/* Preview banner */}
      <div className="h-48 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${project.gradient.includes('cyan') ? 'rgba(0,229,255,0.1)' : 'rgba(124,58,237,0.1)'}, rgba(6,6,8,0.6))` }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="font-display font-extrabold text-6xl gradient-text opacity-20 group-hover:opacity-40 transition-opacity duration-300">
              {project.title[0]}
            </div>
          </div>
        </div>
        {/* Shimmer on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(135deg, ${project.color}10, transparent)` }} />

        {/* Corner tag */}
        <div className="absolute top-4 right-4 flex gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag text-xs">{tag}</span>
          ))}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{ background: 'rgba(6,6,8,0.5)' }}>
          <span className="font-display text-sm text-white/80 border border-white/20 rounded-full px-4 py-2">
            View Details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-white text-xl mb-1"
          style={{ color: 'rgba(255,255,255,0.9)' }}>
          {project.title}
        </h3>
        <p className="text-sm font-mono mb-3" style={{ color: project.color }}>
          {project.subtitle}
        </p>
        <p className="text-white/45 text-sm leading-relaxed mb-5 line-clamp-2">
          {project.description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="tech-tag">+{project.tech.length - 4}</span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <a href={project.github} target="_blank" rel="noreferrer"
            className="btn-glass py-2 px-4 text-xs flex-1 justify-center">
            <FiGithub size={13} />
            GitHub
          </a>
          <a href={project.live} target="_blank" rel="noreferrer"
            className="btn-primary py-2 px-4 text-xs flex-1 justify-center">
            <span className="flex items-center gap-1">
              <FiExternalLink size={13} />
              Live Demo
            </span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card w-full max-w-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ borderRadius: 24 }}
      >
        {/* Modal header image */}
        <div className="h-52 relative overflow-hidden rounded-t-3xl"
          style={{ background: `linear-gradient(135deg, ${project.color}15, rgba(6,6,8,0.8))` }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-extrabold text-8xl gradient-text opacity-15">
              {project.title[0]}
            </span>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 glass rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <FiX size={16} />
          </button>
          <div className="absolute bottom-4 left-6 flex gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Modal content */}
        <div className="p-8">
          <h2 className="font-display font-extrabold text-white text-2xl mb-1">{project.title}</h2>
          <p className="font-mono text-sm mb-4" style={{ color: project.color }}>{project.subtitle}</p>
          <p className="text-white/50 text-sm leading-relaxed mb-6">{project.longDescription}</p>

          {/* Features */}
          <div className="mb-6">
            <p className="section-label mb-3">Key Features</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <FiCheckCircle size={13} style={{ color: project.color }} />
                  <span className="text-white/60 text-sm">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div className="mb-6">
            <p className="section-label mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="btn-glass flex-1 justify-center">
              <FiGithub size={15} />
              View Code
            </a>
            <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary flex-1 justify-center">
              <span className="flex items-center gap-2">
                <FiExternalLink size={15} />
                Live Demo
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.tags.some(t => t.toLowerCase().includes(filter.toLowerCase())));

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
          <p className="section-label mb-3">Portfolio</p>
          <h1 className="section-title text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            Real-world applications built with modern technologies and best practices.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-5 py-2 rounded-full text-sm font-display font-medium transition-all duration-300"
              style={{
                background: filter === f ? 'rgba(0,229,255,0.12)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${filter === f ? 'rgba(0,229,255,0.35)' : 'rgba(255,255,255,0.08)'}`,
                color: filter === f ? '#00e5ff' : 'rgba(255,255,255,0.4)',
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                i={i}
                onClick={setSelectedProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/30">
            <p className="font-display text-xl">No projects match this filter.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
