import { motion } from 'framer-motion';

/*
 * Multi-Layer Curtain Page Reveal
 * ─────────────────────────────────
 * Three staggered layers sweep down (exit) then peel up (enter)
 * with smooth wavy bottom edges, creating a premium reveal effect.
 */

const LAYERS = [
  { color: '#ffffff', exitDelay: 0,    enterDelay: 0.24 },  // white — drops first, lifts last
  { color: '#1a0e3e', exitDelay: 0.08, enterDelay: 0.16 },  // purple-dark
  { color: '#2d1b69', exitDelay: 0.16, enterDelay: 0.08 },  // purple-deep
  { color: '#FF6B6B', exitDelay: 0.24, enterDelay: 0 },     // coral — drops last, lifts first
];

// Generate a smooth wavy path for the curtain bottom edge
const wavePath = (baseY, amp = 5) => {
  let d = `M 0 0 L 0 ${baseY} `;
  for (let i = 0; i < 10; i++) {
    const x = i * 10;
    d += `Q ${x + 2.5} ${baseY + amp} ${x + 5} ${baseY} `;
    d += `Q ${x + 7.5} ${baseY - amp} ${x + 10} ${baseY} `;
  }
  d += `L 100 0 Z`;
  return d;
};

export default function MorphTransition({ children }) {
  return (
    <>
      <div className="relative z-0">
        {children}
      </div>

      {/* Multi-layer curtain overlay */}
      {LAYERS.map((layer, i) => {
        const variants = {
          initial: {
            d: wavePath(125, 6 + i * 2),       // fully covers viewport
          },
          enter: {
            d: wavePath(-25, 6 + i * 2),
            transition: {
              duration: 0.65,
              ease: [0.65, 0, 0.35, 1],
              delay: 0.5 + layer.enterDelay,
            },
          },
          exit: {
            d: wavePath(125, 6 + i * 2),
            transition: {
              duration: 0.6,
              ease: [0.65, 0, 0.35, 1],
              delay: layer.exitDelay,
            },
          },
        };

        return (
          <motion.svg
            key={i}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="fixed inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 10001 + i }}
          >
            <motion.path
              fill={layer.color}
              variants={variants}
              initial="initial"
              animate="enter"
              exit="exit"
            />
          </motion.svg>
        );
      })}
    </>
  );
}

