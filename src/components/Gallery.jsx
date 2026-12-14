import { motion, useReducedMotion } from 'framer-motion';

export function Gallery({ items, onSelect }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="gallery-mosaic">
      {items.map((item, idx) => (
        <motion.button
          key={item.id}
          type="button"
          className={`gallery-tile gallery-tile--${item.span || 'span-4'}`}
          onClick={() => onSelect(idx)}
          aria-label={`Open ${item.title} in lightbox`}
          initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.975 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{
            duration: 0.52,
            delay: (idx % 6) * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <img
            src={item.thumbnailUrl || item.src}
            alt={`${item.title} — ${item.category}`}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 45vw"
          />
          <div className="gallery-tile__caption">
            <span className="gallery-tile__cat">{item.category}</span>
            <span className="gallery-tile__title">{item.title}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
