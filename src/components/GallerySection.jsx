import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { gallerySamples } from '../data/gallerySamples';
import { scrollToSection } from '../data/siteConfig';
import { Gallery } from './Gallery';
import { Lightbox } from './Lightbox';
import { Reveal } from './Reveal';

const baseCategories = [
  'All',
  'Corporate Events',
  'Weddings & Celebrations',
  'Cultural & Festive Events',
  'College Events',
  'Brand Activations',
  'Promotional Events',
  'Government Events',
  'Entertainment Events',
];

const INITIAL_BATCH = 6;
const BATCH_STEP = 6;

export function GallerySection({
  tone = 'charcoal',
  selectedCategory,
  onCategoryChange,
  onEnquireCategory,
}) {
  const sectionClass = tone === 'black' ? 'section--black' : 'section--charcoal';
  const prefersReduced = useReducedMotion();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [internalCategory, setInternalCategory] = useState('All');
  const activeCategory = selectedCategory ?? internalCategory;
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setVisibleCount(INITIAL_BATCH);
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    let active = true;

    async function fetchGallery() {
      setLoading(true);
      const mergeWithSamples = (primaryItems) => {
        const coveredCategories = new Set(primaryItems.map((it) => it.category));
        const supplementarySamples = gallerySamples.filter(
          (s) => !coveredCategories.has(s.category)
        );
        return primaryItems.length > 0 ? [...primaryItems, ...supplementarySamples] : gallerySamples;
      };

      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4500);
        const res = await fetch('/api/gallery', { signal: controller.signal }).finally(() =>
          clearTimeout(timer)
        );
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        if (!active) return;
        const apiItems = Array.isArray(data.items) ? data.items : [];
        if (apiItems.length > 0) {
          setItems(mergeWithSamples(apiItems));
          return;
        }
        throw new Error('Empty API gallery list');
      } catch {
        try {
          const manifestRes = await fetch('/seed-drive/manifest.json');
          if (!manifestRes.ok) throw new Error(`Manifest ${manifestRes.status}`);
          const manifest = await manifestRes.json();
          if (!active) return;
          const driveItems = Array.isArray(manifest)
            ? manifest
                .filter((item) => item.published !== 0)
                .map((item) => ({
                  id: item.id,
                  title: item.title,
                  category: item.category,
                  caption: item.description || '',
                  src: `/seed-drive/${item.image_file}`,
                  thumbnailUrl: `/seed-drive/${item.thumbnail_file || item.image_file}`,
                  span: item.span || 'span-4',
                }))
            : [];
          setItems(mergeWithSamples(driveItems));
        } catch {
          if (!active) return;
          setItems(gallerySamples);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchGallery();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const extra = new Set();
    for (const item of items) {
      if (item.category && !baseCategories.includes(item.category)) {
        extra.add(item.category);
      }
    }
    return [...baseCategories, ...extra];
  }, [items]);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? items
        : items.filter((item) => item.category === activeCategory),
    [items, activeCategory]
  );

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const hasMore = visibleItems.length < filteredItems.length;

  const handleCategoryChange = (cat) => {
    if (onCategoryChange) {
      onCategoryChange(cat);
    } else {
      setInternalCategory(cat);
    }
    setVisibleCount(INITIAL_BATCH);
    setLightboxIndex(null);
  };

  const handleEnquireFromGallery = (categoryName, titleHint = '') => {
    const note = titleHint ? `Inspired by gallery frame: ${titleHint}` : '';
    onEnquireCategory?.(categoryName, note);
    scrollToSection('quote-form');
  };

  return (
    <section className={`section ${sectionClass} section--ambient-silk`} id="gallery">
      <div className="container">
        <Reveal>
          <div className="featured-header">
            <div>
              <span className="eyebrow">Our Events &amp; Gallery</span>
              <h2 className="section-title">
                Work on <span className="serif-italic">the floor</span>
              </h2>
              <p
                style={{
                  color: 'var(--text-light-muted)',
                  marginTop: '0.75rem',
                  maxWidth: '58ch',
                  lineHeight: 1.7,
                }}
              >
                Real frames across gala halls, ceremonial stages, campus arenas, and brand floors—
                filter by discipline, inspect full-screen, or start a brief directly from any frame.
              </p>
            </div>

            {activeCategory !== 'All' && (
              <button
                type="button"
                className="btn btn--gold btn--sm"
                onClick={() => handleEnquireFromGallery(activeCategory)}
              >
                Plan a {activeCategory} Event
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </Reveal>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.25rem',
            marginBottom: '2.25rem',
          }}
        >
          <div className="filter-bar" role="tablist" aria-label="Filter events and gallery by category">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-pill filter-pill--animated ${
                    isSelected ? 'filter-pill--active' : ''
                  }`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {isSelected && !prefersReduced && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      className="filter-pill__bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="filter-pill__label">{cat}</span>
                </button>
              );
            })}
          </div>

          <span style={{ fontSize: '0.88rem', color: 'var(--text-light-muted)' }}>
            Showing {visibleItems.length} of {filteredItems.length} frames
          </span>
        </div>

        {loading ? (
          <div className="gallery-skeleton-grid" aria-label="Loading gallery photographs">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="gallery-skeleton-tile" />
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="demo-banner">
            <span>No published photographs in this category yet.</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <Gallery items={visibleItems} onSelect={(idx) => setLightboxIndex(idx)} />

              {hasMore && (
                <div style={{ marginTop: '2.25rem', textAlign: 'center' }}>
                  <button
                    type="button"
                    className="btn btn--outline-gold"
                    onClick={() => setVisibleCount((prev) => prev + BATCH_STEP)}
                  >
                    Load More Photographs ({filteredItems.length - visibleItems.length} remaining)
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <Lightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
        onEnquireItem={(item) => {
          setLightboxIndex(null);
          handleEnquireFromGallery(item.category, item.title);
        }}
      />
    </section>
  );
}
