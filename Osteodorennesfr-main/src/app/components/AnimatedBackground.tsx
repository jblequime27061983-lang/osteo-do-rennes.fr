import { motion } from 'motion/react';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
      {/* TEST 1 : Cercle bleu SOLIDE - doit être TRÈS visible */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: '10%',
          left: '10%',
          width: '400px',
          height: '400px',
          backgroundColor: 'rgba(125, 184, 204, 0.5)', // Plus d'opacité !
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* TEST 2 : Cercle rose SOLIDE - doit être TRÈS visible */}
      <motion.div
        className="absolute rounded-full"
        style={{
          bottom: '10%',
          right: '10%',
          width: '400px',
          height: '400px',
          backgroundColor: 'rgba(245, 166, 189, 0.5)', // Plus d'opacité !
        }}
        animate={{
          x: [0, -100, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* TEST 3 : Cercle beige au centre */}
      <motion.div
        className="absolute rounded-full"
        style={{
          top: '50%',
          left: '50%',
          width: '350px',
          height: '350px',
          marginTop: '-175px',
          marginLeft: '-175px',
          backgroundColor: 'rgba(232, 196, 160, 0.4)',
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}