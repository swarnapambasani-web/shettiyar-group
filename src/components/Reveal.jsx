import { motion, useReducedMotion } from 'framer-motion';

export function Reveal({
  children,
  delay = 0,
  className = '',
  y = 26,
  direction = 'up',
  distance = 28,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  let initial = { opacity: 0, y };
  if (direction === 'left') {
    initial = { opacity: 0, x: -distance, y: 0 };
  } else if (direction === 'right') {
    initial = { opacity: 0, x: distance, y: 0 };
  } else if (direction === 'scale') {
    initial = { opacity: 0, y: 18, scale: 0.96 };
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
