import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        const increment = p < 60 ? Math.random() * 15 : Math.random() * 8;
        return Math.min(p + increment, 100);
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Glowing orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
          style={{ background: '#00e5ff', filter: 'blur(120px)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-10"
          style={{ background: '#7c3aed', filter: 'blur(100px)', transform: 'translate(-30%, -60%)' }} />
      </div>

      <div className="relative text-center">
        {/* Logo/Monogram */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-24 mx-auto mb-10 relative"
        >
          <div className="w-full h-full rounded-2xl rotating-border flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            <span className="gradient-text font-display font-extrabold text-4xl">V</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display font-bold text-xl text-white/90 mb-1 tracking-tight"
        >
          Vishal Kanzariya
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="section-label mb-10"
        >
          MERN Stack Developer
        </motion.p>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 240 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="mx-auto"
          style={{ width: 240 }}
        >
          <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00e5ff, #7c3aed, #f72585)',
                width: `${progress}%`,
                transition: 'width 0.2s ease',
              }}
            />
          </div>
          <p className="text-white/20 text-xs font-mono mt-3">{Math.round(progress)}%</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
