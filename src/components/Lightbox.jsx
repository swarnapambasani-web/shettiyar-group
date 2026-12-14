import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Lightbox({ items, activeIndex, onClose, onNavigate, onEnquireItem }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;
  const touchStartX = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || items.length < 2) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      onNavigate((activeIndex + 1) % items.length);
    } else {
      onNavigate((activeIndex - 1 + items.length) % items.length);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image ${activeIndex + 1} of ${items.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="lightbox__top" onClick={(e) => e.stopPropagation()}>
            <span className="lightbox__counter">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} ·{' '}
              {activeItem.category}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {onEnquireItem && (
                <button
                  type="button"
                  className="btn btn--gold btn--sm"
                  onClick={() => onEnquireItem(activeItem)}
                >
                  Plan a Similar Event
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                className="lightbox__icon-btn"
                aria-label="Close lightbox"
                onClick={onClose}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__icon-btn lightbox__nav lightbox__nav--prev"
              aria-label="Previous image"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={22} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={activeItem.id}
                src={activeItem.src || activeItem.imageUrl}
                alt={activeItem.title}
                className="lightbox__img"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>

            <button
              type="button"
              className="lightbox__icon-btn lightbox__nav lightbox__nav--next"
              aria-label="Next image"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="lightbox__bottom" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__title">{activeItem.title}</div>
            <p className="lightbox__desc">{activeItem.caption || activeItem.description}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
