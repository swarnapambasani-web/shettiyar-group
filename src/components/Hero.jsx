import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { servicesData } from '../data/services';
import { journeyData } from '../data/journey';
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

const marqueeItems = [
  'Corporate Summits',
  'Weddings & Birthdays',
  'Ganesha Festival & Rajyotsava',
  'New Year Galas',
  'Cake & Culinary Fests',
  'Campus Arenas',
  'Brand Activations',
  'Promotional Roadshows',
  'Content Marketing',
  'Creator Campaigns',
];

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const rawMouseX = useMotionValue(640);
  const rawMouseY = useMotionValue(320);
  const smoothX = useSpring(rawMouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(rawMouseY, { stiffness: 90, damping: 24 });

  const spotlightBg = useMotionTemplate`radial-gradient(580px circle at ${smoothX}px ${smoothY}px, rgba(229, 199, 122, 0.14), rgba(201, 161, 59, 0.04) 45%, transparent 72%)`;

  const handlePointerMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawMouseX.set(e.clientX - rect.left);
    rawMouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      className="hero hero--theatrical"
      id="home"
      aria-label="Home"
      onMouseMove={handlePointerMove}
    >
      {/* Architectural theatrical spotlight stage (zero background picture) */}
      <div className="hero__stage" aria-hidden="true">
        <div className="hero__stage-horizon" />

        {!prefersReduced && (
          <motion.div
            className="hero__spotlight"
            style={{ background: spotlightBg }}
          />
        )}

        <motion.div
          className="hero__beam hero__beam--left"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.35, 0.65, 0.35], rotate: [-19, -15, -19] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero__beam hero__beam--center"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.22, 0.48, 0.22], scaleX: [0.94, 1.06, 0.94] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero__beam hero__beam--right"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.32, 0.6, 0.32], rotate: [19, 15, 19] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container hero__content hero__center">
        <motion.div
          className="hero__center-stack"
          variants={prefersReduced ? undefined : heroContainerVariants}
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
        >
          <motion.div
            className="hero__brand-badge"
            variants={prefersReduced ? undefined : heroFadeUp}
          >
            <BrandMark size={30} />
            <span className="hero__brand-name">{siteConfig.brandName}</span>
            <span className="hero__brand-cat">{siteConfig.brandSub}</span>
          </motion.div>

          <h1 className="hero__title hero__title--center">
            <span className="hero__title-mask">
              <motion.span
                className="hero__title-line"
                variants={prefersReduced ? undefined : heroFadeUp}
              >
                Creating <span className="serif-italic gold-gradient-text">Experiences.</span>
              </motion.span>
            </span>
            <span className="hero__title-mask">
              <motion.span
                className="hero__title-line"
                variants={prefersReduced ? undefined : heroFadeUp}
              >
                Crafting <span className="serif-italic gold-gradient-text">Memories.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__subtitle hero__subtitle--center"
            variants={prefersReduced ? undefined : heroFadeUp}
          >
            {siteConfig.subTagline}
          </motion.p>

          <motion.div
            className="hero__actions hero__actions--center"
            variants={prefersReduced ? undefined : heroFadeUp}
          >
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
          </motion.div>

          <motion.div
            className="hero__metric-strip"
            variants={prefersReduced ? undefined : heroFadeUp}
            aria-label="Key milestones"
          >
            <div className="hero__metric-cell">
              <span className="hero__metric-val">{journeyData.projectsCompleted}</span>
              <span className="hero__metric-label">Projects Delivered</span>
            </div>
            <div className="hero__metric-divider" aria-hidden="true" />
            <div className="hero__metric-cell">
              <span className="hero__metric-val">{servicesData.length}</span>
              <span className="hero__metric-label">Event Practices</span>
            </div>
            <div className="hero__metric-divider" aria-hidden="true" />
            <div className="hero__metric-cell">
              <span className="hero__metric-val">+{journeyData.revenueGrowthPct}%</span>
              <span className="hero__metric-label">Growth ({journeyData.periodRange})</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Live scrolling capability ribbon along the bottom of the stage */}
      <div className="hero__marquee" aria-label="Event formats strip">
        <div
          className={`hero__marquee-track ${prefersReduced ? 'hero__marquee-track--static' : ''}`}
        >
          {[...marqueeItems, ...marqueeItems].map((label, idx) => (
            <button
              key={`${label}-${idx}`}
              type="button"
              className="hero__marquee-item"
              onClick={() => scrollToSection('services')}
            >
              <span className="hero__marquee-dot" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
