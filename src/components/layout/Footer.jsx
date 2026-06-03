import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../../data';

const links = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))', border: '1px solid rgba(0,229,255,0.2)' }}>
                <span className="gradient-text font-display font-extrabold text-xl">V</span>
              </div>
              <span className="font-display font-semibold text-white/90">Vishal Kanzariya</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Building premium web experiences with modern technologies. MERN Stack Developer based in Ahmedabad.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="section-label mb-4">Navigation</p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}
                    className="text-white/40 text-sm hover:text-white/80 transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label mb-4">Get In Touch</p>
            <div className="space-y-3">
              <a href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-white/40 text-sm hover:text-[#00e5ff] transition-colors">
                <FiMail size={14} />
                {personalInfo.email}
              </a>
              <div className="flex items-center gap-3 mt-4">
                <a href={personalInfo.github} target="_blank" rel="noreferrer"
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all">
                  <FiGithub size={16} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center text-white/40 hover:text-[#00e5ff] hover:border-cyan-400/20 transition-all">
                  <FiLinkedin size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <p className="text-white/20 text-xs font-mono">
            © {new Date().getFullYear()} Vishal Kanzariya. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Crafted with <span className="text-red-400/60">♥</span> in Ahmedabad
          </p>
        </div>
      </div>
    </footer>
  );
}
