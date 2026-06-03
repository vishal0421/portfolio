import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import profileImage from '../assets/vishal.jpg';
import {
  SiReact, SiNodedotjs, SiMongodb, SiJavascript,
  SiTailwindcss, SiExpress, SiGithub
} from 'react-icons/si';
import { FiArrowRight, FiDownload, FiMail, FiChevronDown, FiLinkedin } from 'react-icons/fi';
import { personalInfo, stats } from '../data';

const techIcons = [
  { icon: SiReact, color: '#61dafb', label: 'React', angle: 0 },
  { icon: SiNodedotjs, color: '#68a063', label: 'Node.js', angle: 60 },
  { icon: SiMongodb, color: '#47a248', label: 'MongoDB', angle: 120 },
  { icon: SiJavascript, color: '#f7df1e', label: 'JS', angle: 180 },
  { icon: SiTailwindcss, color: '#06b6d4', label: 'Tailwind', angle: 240 },
  { icon: SiExpress, color: '#ffffff', label: 'Express', angle: 300 },
];

const typingWords = ['Frontend Developer', 'MERN Stack Developer', 'React Specialist', 'UI/UX Enthusiast'];

function TypingText() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const word = typingWords[wordIdx];
    let timeout;
    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => {
        setDisplayed(word.slice(0, charIdx + 1));
        setCharIdx(charIdx + 1);
      }, 60);
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(word.slice(0, charIdx - 1));
        setCharIdx(charIdx - 1);
      }, 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((wordIdx + 1) % typingWords.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx]);

  return (
    <span className="gradient-text-cyan">
      {displayed}
      <span className="animate-blink text-[#00e5ff]">|</span>
    </span>
  );
}

function StatCard({ stat, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
      className="glass-card p-6 text-center"
    >
      <div className="text-2xl mb-2">{stat.icon}</div>
      <div className="font-display font-extrabold text-3xl gradient-text-cyan mb-1">{stat.value}</div>
      <div className="text-white/40 text-xs font-mono">{stat.label}</div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-28 pb-20">
        <div className="section-container w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
            {/* Left content */}
            <div className="flex-1 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="floating-badge mb-8 w-fit">
                  <span className="dot" />
                  Available for opportunities
                </div>

                <p className="section-label mb-3">Hello, I'm</p>
                <h1 className="section-title text-white mb-3" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
                  Vishal<br />
                  <span className="gradient-text">Kanzariya</span>
                </h1>

                <div className="text-xl md:text-2xl font-display font-medium text-white/60 mb-6 h-8">
                  <TypingText />
                </div>

                <p className="text-white/50 leading-relaxed max-w-lg mb-10 text-base">
                  Frontend-focused MERN Stack Developer crafting modern, responsive web applications.
                  Turning ideas into performant digital experiences.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link to="/projects" className="btn-primary">
                    <span className="flex items-center gap-2">
                      View Projects <FiArrowRight size={15} />
                    </span>
                  </Link>
                  <Link to="/contact" className="btn-glass">
                    <FiMail size={15} />
                    Contact Me
                  </Link>
                  <a
                    href="/VISHAL-RESUME.pdf"
                    download
                    className="btn-glass"
                  >
                    <FiDownload size={15} />
                    Resume
                  </a>
                </div>

                {/* Social links */}
                <div className="flex items-center gap-4 mt-10">
                  <span className="text-white/20 text-xs font-mono">FIND ME ON</span>
                  <div className="h-px flex-1 max-w-[60px]" style={{ background: 'rgba(255,255,255,0.08)' }} />
                  <a href={personalInfo.github} target="_blank" rel="noreferrer"
                    className="text-white/30 hover:text-white transition-colors">
                    <SiGithub size={18} />
                  </a>
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
                    className="text-white/30 hover:text-[#00e5ff] transition-colors">
                    <FiLinkedin size={18} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right: Photo with rings */}
            <div className="order-1 lg:order-2 flex-shrink-0">
              <HeroPhoto />
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col items-center gap-2 mt-16"
          >
            <span className="text-white/20 text-xs font-mono tracking-widest">SCROLL</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <FiChevronDown className="text-white/20" size={20} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements banner */}
      <section className="py-16">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { label: 'MERN Stack Developer', desc: 'Full-stack expertise with MongoDB, Express, React & Node' },
                { label: 'React Specialist', desc: 'Advanced patterns, hooks, performance optimization' },
                { label: 'Internship Experience', desc: 'Real-world professional development at Spectrics Solutions' },
                { label: 'Real Projects Built', desc: 'Production-ready e-commerce and web applications' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <div className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center text-lg"
                    style={{
                      background: `rgba(0,229,255,${0.06 + i * 0.02})`,
                      border: '1px solid rgba(0,229,255,0.12)'
                    }}>
                    {['⚡', '⚛️', '💼', '🚀'][i]}
                  </div>
                  <h3 className="font-display font-semibold text-white text-sm mb-2">{item.label}</h3>
                  <p className="text-white/35 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function HeroPhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative flex items-center justify-center"
      style={{ width: 380, height: 380 }}
    >
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #00e5ff 0%, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Rotating rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute"
        style={{ width: 340, height: 340 }}
      >
        <div className="w-full h-full rounded-full"
          style={{ border: '1px dashed rgba(0,229,255,0.2)' }} />
        {/* Ring dots */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: i % 2 === 0 ? '#00e5ff' : '#7c3aed',
              boxShadow: `0 0 8px ${i % 2 === 0 ? '#00e5ff' : '#7c3aed'}`,
              top: '50%',
              left: '50%',
              transform: `rotate(${angle}deg) translateX(168px) translateY(-50%)`,
            }}
          />
        ))}
      </motion.div>

      {/* Counter-rotating ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute"
        style={{ width: 290, height: 290 }}
      >
        <div className="w-full h-full rounded-full"
          style={{ border: '1px dashed rgba(124,58,237,0.15)' }} />
      </motion.div>

      {/* Floating tech icons */}
      {techIcons.map((item, i) => {
        const Icon = item.icon;
        const rad = (item.angle * Math.PI) / 180;
        const r = 165;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        return (
          <motion.div
            key={i}
            className="absolute glass-card w-11 h-11 flex items-center justify-center rounded-xl"
            style={{
              left: `calc(50% + ${x}px - 22px)`,
              top: `calc(50% + ${y}px - 22px)`,
            }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            title={item.label}
          >
            <Icon size={18} style={{ color: item.color }} />
          </motion.div>
        );
      })}

      {/* Profile image */}
      <div className="relative z-10" style={{ width: 220, height: 220 }}>
        <div className="rotating-border rounded-full w-full h-full">
          <div className="w-full h-full rounded-full overflow-hidden"
            style={{
              border: '3px solid rgba(6,6,8,0.8)',
              background: 'linear-gradient(135deg, rgba(0,229,255,0.1), rgba(124,58,237,0.1))',
            }}>
            <img
              src={profileImage}
              alt="Vishal Kanzariya"
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `
                  <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,rgba(0,229,255,0.1),rgba(124,58,237,0.15))">
                    <div style="font-family:Syne,sans-serif;font-size:4rem;font-weight:800;background:linear-gradient(135deg,#00e5ff,#7c3aed);-webkit-background-clip:text;-webkit-text-fill-color:transparent">V</div>
                    <div style="font-size:10px;color:rgba(255,255,255,0.3);margin-top:4px;font-family:JetBrains Mono,monospace;letter-spacing:0.1em">VISHAL.JPG</div>
                  </div>
                `;
              }}
            />
          </div>
        </div>

        {/* Glow pulse */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.15), transparent)', filter: 'blur(20px)' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}
