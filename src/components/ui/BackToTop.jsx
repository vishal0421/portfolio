import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 glass-card flex items-center justify-center rounded-xl hover:border-cyan-400/40 transition-all duration-300 group"
          aria-label="Back to top"
          style={{ border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <FiArrowUp className="text-white/60 group-hover:text-[#00e5ff] transition-colors" size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
