import { motion, useReducedMotion } from 'framer-motion';

const EDITORIAL_SPAN_PATTERN = [
  'span-7',
  'span-5',
  'span-4',
  'span-4',
  'span-4',
  'span-5',
  'span-7',
  'span-8',
  'span-4',
];

export function Gallery({ items, onSelect }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="gallery-mosaic">
      {items.map((item, idx) => {
        const editorialSpan = EDITORIAL_SPAN_PATTERN[idx % EDITORIAL_SPAN_PATTERN.length];
        return (
          <motion.button
            key={item.id}
            type="button"
            className={`gallery-tile gallery-tile--${editorialSpan}`}
            onClick={() => onSelect(idx)}
            aria-label={`Open ${item.title} in lightbox`}
            initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{
              duration: 0.5,
              delay: (idx % 6) * 0.04,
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
        );
      })}
    </div>
  );
}
