import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fade-and-rise reveal when a block scrolls into view.
 * Falls back to a plain fade when the user prefers reduced motion.
 */
export default function Reveal({ children, delay = 0, className = '', y = 28 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
