import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { heroMediaConfig } from '../data/media';
import { scrollToSection, siteConfig } from '../data/siteConfig';

const heroFade = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HomeHero({ onSelectClassification }) {
  const prefersReduced = useReducedMotion();

  const [firstSentence, restSentence] = siteConfig.heroHeadline.includes('. ')
    ? [
        `${siteConfig.heroHeadline.split('. ')[0]}.`,
        siteConfig.heroHeadline.split('. ').slice(1).join('. '),
      ]
    : [siteConfig.heroHeadline, ''];

  const firstWords = firstSentence.split(' ');
  const headlineLines =
    firstWords.length === 2 && restSentence
      ? [firstWords[0], firstWords[1], restSentence]
      : [firstSentence, restSentence].filter(Boolean);

  return (
    <section className="hero" id="home" aria-label="Home">
      <div className="hero__media" aria-hidden="true">
        <img
          src={heroMediaConfig.src}
          alt={heroMediaConfig.alt}
          fetchPriority="high"
          style={{ objectPosition: heroMediaConfig.objectPosition || 'center' }}
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__inner"
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          <motion.span className="hero__eyebrow" variants={prefersReduced ? undefined : heroFade}>
            {siteConfig.brandSub}
          </motion.span>

          <motion.h1 className="hero__title" variants={prefersReduced ? undefined : heroFade}>
            {headlineLines.map((line) => (
              <span key={line} className="hero__title-line">
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p className="hero__subtitle" variants={prefersReduced ? undefined : heroFade}>
            {siteConfig.subTagline}
          </motion.p>

          <motion.div className="hero__actions" variants={prefersReduced ? undefined : heroFade}>
            <a
              href="#quote-form"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('quote-form');
              }}
              className="hero__btn hero__btn--primary"
            >
              <span className="hero__btn-copy">
                <span className="hero__btn-kicker">01 · Start a Brief</span>
                <span className="hero__btn-label">Plan your event</span>
              </span>
              <span className="hero__btn-icon" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onSelectClassification?.('all');
                scrollToSection('services');
              }}
              className="hero__btn hero__btn--secondary"
            >
              <span className="hero__btn-copy">
                <span className="hero__btn-kicker">02 · 5 Practices</span>
                <span className="hero__btn-label">Explore services</span>
              </span>
              <span className="hero__btn-icon" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
