import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { media } from '../data/media';
import { serviceClassifications } from '../data/services';
import { scrollToSection, siteConfig } from '../data/siteConfig';

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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
      duration: 0.72,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function HomeHero({ onSelectClassification }) {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  const [lineOne, lineTwo] = siteConfig.heroHeadline.includes('. ')
    ? [
        `${siteConfig.heroHeadline.split('. ')[0]}.`,
        siteConfig.heroHeadline.split('. ').slice(1).join('. '),
      ]
    : [siteConfig.heroHeadline, ''];

  const handlePillarClick = (classificationId) => {
    onSelectClassification?.(classificationId);
    scrollToSection('services');
  };

  return (
    <section ref={heroRef} className="hero" id="home" aria-label="Home">
      <div className="hero__media">
        <motion.img
          src={media.goldSilkBackdrop}
          alt="Warm golden-amber silk and soft light backdrop"
          fetchPriority="high"
          style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: [0.88, 1, 0.88],
                }
          }
          transition={
            prefersReduced
              ? undefined
              : {
                  duration: 9,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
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
                  onSelectClassification?.('all');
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

        <motion.div
          className="hero__pillars"
          aria-label="Classified service pillars"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          {serviceClassifications.map((cls) => (
            <button
              key={cls.id}
              type="button"
              className="hero__pillar-item"
              onClick={() => handlePillarClick(cls.id)}
            >
              <Sparkles size={15} className="hero__pillar-icon" aria-hidden="true" />
              <div className="hero__pillar-copy">
                <span className="hero__pillar-num">
                  {cls.number} · {cls.shortTitle}
                </span>
                <span className="hero__pillar-sub">{cls.tagline}</span>
              </div>
              <ArrowUpRight size={14} className="hero__pillar-arrow" aria-hidden="true" />
            </button>
          ))}
        </motion.div>

        <motion.div
          className="hero__scroll-cue"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.62 }}
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="hero__scroll-link"
          >
            <span>Discover how every discipline connects</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
