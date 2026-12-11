import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { servicesData } from '../data/services';
import { scrollToSection, siteConfig } from '../data/siteConfig';

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.06,
    },
  },
};

const heroFadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const heroMetaVariants = {
  hidden: { opacity: 0, x: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: 0.24,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const [lineOne, lineTwo] = siteConfig.heroHeadline.includes('. ')
    ? [
        `${siteConfig.heroHeadline.split('. ')[0]}.`,
        siteConfig.heroHeadline.split('. ').slice(1).join('. '),
      ]
    : [siteConfig.heroHeadline, ''];

  return (
    <section className="hero" id="home" aria-label="Home">
      {/* Pure obsidian & architectural gold animated backdrop (no photograph) */}
      <div className="hero__stage" aria-hidden="true">
        <div className="hero__stage-grid" />
        <motion.div
          className="hero__stage-aura"
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: [0.65, 0.95, 0.65],
                  scale: [0.96, 1.06, 0.96],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.svg
          className="hero__stage-orbits"
          viewBox="0 0 900 900"
          fill="none"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <defs>
            <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e5c77a" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#c9a13b" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#e5c77a" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          <motion.circle
            cx="450"
            cy="450"
            r="360"
            stroke="url(#heroOrbitGrad)"
            strokeWidth="1"
            strokeDasharray="10 14"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '450px 450px' }}
          />
          <motion.circle
            cx="450"
            cy="450"
            r="270"
            stroke="rgba(201, 161, 59, 0.24)"
            strokeWidth="1"
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '450px 450px' }}
          />
          <circle
            cx="450"
            cy="450"
            r="175"
            stroke="rgba(229, 199, 122, 0.16)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        </motion.svg>
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__grid"
          variants={prefersReduced ? undefined : heroContainerVariants}
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
        >
          <div>
            <motion.div
              className="hero__brand-badge"
              variants={prefersReduced ? undefined : heroFadeUp}
            >
              <BrandMark size={30} />
              <span className="hero__brand-name">{siteConfig.brandName}</span>
              <span className="hero__brand-cat">{siteConfig.brandSub}</span>
            </motion.div>

            <h1 className="hero__title">
              <span className="hero__title-mask">
                <motion.span
                  className="hero__title-line gold-gradient-text"
                  variants={prefersReduced ? undefined : heroFadeUp}
                >
                  {lineOne}
                </motion.span>
              </span>
              {lineTwo && (
                <span className="hero__title-mask">
                  <motion.span
                    className="hero__title-line gold-gradient-text"
                    variants={prefersReduced ? undefined : heroFadeUp}
                  >
                    {lineTwo}
                  </motion.span>
                </span>
              )}
            </h1>

            <motion.p
              className="hero__subtitle"
              variants={prefersReduced ? undefined : heroFadeUp}
            >
              {siteConfig.subTagline}
            </motion.p>

            <motion.div
              className="hero__actions"
              variants={prefersReduced ? undefined : heroFadeUp}
            >
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="btn btn--outline-gold"
              >
                EXPLORE OUR SERVICES
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#quote-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('quote-form');
                }}
                className="btn btn--gold"
              >
                PLAN YOUR EVENT
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.aside
            className="hero__meta"
            variants={prefersReduced ? undefined : heroMetaVariants}
          >
            <span className="hero__meta-label">2022 – 2026 Track Record</span>
            <div className="hero__meta-stats">
              <div>
                <div className="hero__meta-num">42</div>
                <div className="hero__meta-caption">Projects Delivered</div>
              </div>
              <div>
                <div className="hero__meta-num">{servicesData.length}</div>
                <div className="hero__meta-caption">Event Practices</div>
              </div>
            </div>
            <div className="gold-rule" />
            <p className="hero__meta-text">
              Corporate · Weddings &amp; Birthdays · Cultural Festivals · Live Galas · Brand &amp;
              Creator Campaigns
            </p>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('gallery');
              }}
              className="hero__meta-link"
            >
              Browse Visual Archive
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
