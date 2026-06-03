import React from 'react';
import { motion } from 'framer-motion';

const orbs = [
  { color: '#00e5ff', size: 800, x: '-10%', y: '-20%', delay: 0 },
  { color: '#7c3aed', size: 700, x: '60%', y: '10%', delay: 3 },
  { color: '#f72585', size: 500, x: '20%', y: '60%', delay: 6 },
  { color: '#00e5ff', size: 400, x: '80%', y: '70%', delay: 2 },
];

export default function AuroraBackground() {
  return (
    <div className="aurora-bg" aria-hidden="true">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="aurora-orb"
          style={{
            width: orb.size,
            height: orb.size,
            background: orb.color,
            left: orb.x,
            top: orb.y,
          }}
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 18 + i * 3,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,229,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}
