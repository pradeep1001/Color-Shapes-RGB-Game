import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Particle } from '../types';

interface ConfettiProps {
  particles: Particle[];
}

export default function Confetti({ particles }: ConfettiProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{
              x: p.x,
              y: p.y,
              scale: 0.1,
              opacity: 1,
              rotate: p.rotation,
            }}
            animate={{
              x: p.x + p.vx * 150,
              y: p.y + p.vy * 150 + 100, // Pull down a bit for gravity simulation!
              scale: [0.1, p.size / 10, 0],
              opacity: [1, p.opacity, 0],
              rotate: p.rotation + p.spin * 360,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
            style={{
              position: 'absolute',
              color: p.color,
              width: p.size,
              height: p.size,
              transformOrigin: 'center',
            }}
          >
            {p.shape === 'star' ? (
              <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M12 .587l3.668 7.431 8.2 1.191-5.934 5.786 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.209l8.2-1.191L12 .587z" />
              </svg>
            ) : p.shape === 'diamond' ? (
              <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M12 2L2 12l10 10 10-10L12 2z" />
              </svg>
            ) : (
              <div 
                className="rounded-full w-full h-full" 
                style={{ backgroundColor: p.color }}
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
