import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMapPin, FiMail, FiPhone, FiExternalLink, FiLinkedin } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { personalInfo, education } from '../data';
import profileImage from '../assets/vishal.jpg';

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="section-container">

        {/* Header */}
        <FadeIn className="text-center mb-20">
          <p className="section-label mb-3">Get to know me</p>
          <h1 className="section-title text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            A passionate developer who loves building elegant, performant web experiences.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Photo side */}
          <FadeIn delay={0.1}>
            <div className="relative">
              <div className="glass-card p-2 max-w-sm mx-auto lg:mx-0"
                style={{ borderRadius: 24 }}>
                <div className="rounded-2xl overflow-hidden aspect-square relative"
                  style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.06), rgba(124,58,237,0.06))' }}>
                  <img
                    src={profileImage}
                    alt="Vishal Kanzariya"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.parentElement.innerHTML = `
                        <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(0,229,255,0.08),rgba(124,58,237,0.12))">
                          <span style="font-family:Syne,sans-serif;font-size:8rem;font-weight:800;background:linear-gradient(135deg,#00e5ff,#7c3aed);-webkit-background-clip:text;-webkit-text-fill-color:transparent;opacity:0.5">V</span>
                        </div>
                      `;
                    }}
                  />
                  {/* Overlay badge */}
                  <div className="absolute bottom-4 left-4 floating-badge text-xs">
                    <span className="dot" />
                    Open to Work
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-4 glass-card p-4 hidden lg:block"
                style={{ borderRadius: 16, minWidth: 150 }}
              >
                <p className="font-mono text-xs text-white/30 mb-1">Location</p>
                <p className="font-display font-semibold text-sm text-white/80 flex items-center gap-1">
                  <FiMapPin size={12} className="text-[#00e5ff]" />
                  Ahmedabad, India
                </p>
              </motion.div>
            </div>
          </FadeIn>

          {/* Info side */}
          <FadeIn delay={0.2}>
            <div className="space-y-8">
              <div>
                <p className="section-label mb-3">Professional Summary</p>
                <h2 className="font-display font-bold text-2xl text-white mb-4">
                  Crafting Digital Experiences
                </h2>
                <p className="text-white/50 leading-relaxed text-sm mb-4">
                  {personalInfo.summary}
                </p>
                <p className="text-white/40 leading-relaxed text-sm">
                  I'm deeply passionate about writing clean, maintainable code and continuously exploring new technologies.
                  Completed a 6-month MERN Stack internship at Spectrics Solutions and continue building modern full-stack web applications using industry-standard technologies.
                </p>
              </div>

              {/* Contact info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                  { icon: FiMapPin, label: 'Location', value: 'Ahmedabad, Gujarat', href: null },
                  { icon: FiLinkedin, label: 'LinkedIn', value: 'vishal0421', href: personalInfo.linkedin },
                  { icon: SiGithub, label: 'GitHub', value: 'vishal0421', href: personalInfo.github },
                ].map((item, i) => (
                  <div key={i} className="glass-card p-4 flex items-center gap-3 group hover:border-cyan-400/20 transition-all">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(0,229,255,0.08)' }}>
                      <item.icon size={14} className="text-[#00e5ff]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-white/30 text-xs font-mono">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel="noreferrer"
                          className="text-white/70 text-xs hover:text-[#00e5ff] transition-colors flex items-center gap-1 truncate">
                          {item.value}
                          {item.href.startsWith('http') && <FiExternalLink size={10} />}
                        </a>
                      ) : (
                        <p className="text-white/70 text-xs truncate">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Education Timeline */}
        <FadeIn delay={0.1}>
          <div className="mb-6">
            <p className="section-label mb-3">Academic Journey</p>
            <h2 className="font-display font-bold text-3xl text-white mb-10">
              Education <span className="gradient-text">Timeline</span>
            </h2>
          </div>

          <div className="relative pl-12 space-y-8">
            <div className="timeline-line" />

            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-12 top-5 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: `${edu.color}15`, border: `1px solid ${edu.color}30` }}>
                  <div className="w-3 h-3 rounded-full" style={{ background: edu.color, boxShadow: `0 0 10px ${edu.color}` }} />
                </div>

                <div className="glass-card p-6 hover:border-cyan-400/20 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-display font-bold text-white text-lg mb-1">{edu.degree}</h3>
                      <p className="text-white/50 text-sm">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <span className="tech-tag">{edu.duration}</span>
                      {edu.percentage && (
                        <p className="text-white/40 text-sm mt-2 font-mono">{edu.percentage}</p>
                      )}
                    </div>
                  </div>

                  {edu.status === 'ongoing' && (
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-emerald-400 text-xs font-mono">Currently Pursuing</span>
                    </div>
                  )}
                  {edu.status === 'completed' && (
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: edu.color }} />
                      <span className="text-xs font-mono" style={{ color: edu.color }}>Completed</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
