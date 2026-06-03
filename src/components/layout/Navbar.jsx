import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const links = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
      >
        <nav
          className="max-w-5xl mx-auto rounded-2xl px-6 py-3 flex items-center justify-between transition-all duration-500"
          style={{
            background: scrolled ? 'rgba(6,6,8,0.85)' : 'rgba(6,6,8,0.4)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: scrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.06)',
            boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.5)' : 'none',
          }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))', border: '1px solid rgba(0,229,255,0.2)' }}>
              <span className="gradient-text font-display font-extrabold text-lg">V</span>
            </div>
            <span className="font-display font-semibold text-white/90 text-sm hidden sm:block">
              Vishal<span className="text-white/30">.</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="relative px-4 py-2 rounded-xl text-sm font-body transition-all duration-300"
                    style={{
                      color: isActive ? '#00e5ff' : 'rgba(255,255,255,0.5)',
                      background: isActive ? 'rgba(0,229,255,0.08)' : 'transparent',
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: 'rgba(0,229,255,0.06)', border: '1px solid rgba(0,229,255,0.12)' }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex btn-primary text-xs py-2 px-4"
              style={{ borderRadius: '10px' }}
            >
              <span>Hire Me</span>
            </Link>

            <button
              className="md:hidden w-9 h-9 glass flex items-center justify-center rounded-xl"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <HiX size={18} className="text-white/80" /> : <HiMenuAlt3 size={18} className="text-white/80" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(6,6,8,0.95)',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
            }}
          >
            <ul className="p-4 space-y-1">
              {links.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body transition-all"
                      style={{
                        color: isActive ? '#00e5ff' : 'rgba(255,255,255,0.6)',
                        background: isActive ? 'rgba(0,229,255,0.08)' : 'transparent',
                      }}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-cyan-400' : 'bg-white/20'}`} />
                      {link.label}
                    </Link>
                  </motion.li>
                );
              })}
              <li className="pt-2">
                <Link to="/contact" className="btn-primary w-full justify-center text-sm py-3">
                  <span>Hire Me</span>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
