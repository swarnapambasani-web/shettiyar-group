import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { media } from '../data/media';
import { scrollToSection, siteConfig } from '../data/siteConfig';

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.05,
    },
  },
};

const heroFadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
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
      {/* Background layer ready to swap with client-supplied video clip when available */}
      <div className="hero__media">
        <img
          src={media.heroBanquet}
          alt="Event ballroom illuminated by chandeliers and warm golden stage lighting"
          fetchPriority="high"
        />
        <div className="hero__scrim" />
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

          <div className="hero__spacer" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
