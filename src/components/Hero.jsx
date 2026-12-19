import { motion, useReducedMotion } from 'framer-motion';
import { heroMediaConfig } from '../data/media';
import { siteConfig } from '../data/siteConfig';

const heroFade = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HomeHero() {
  const prefersReduced = useReducedMotion();

  const headlineLines = siteConfig.heroHeadline.includes('. ')
    ? [
        `${siteConfig.heroHeadline.split('. ')[0]}.`,
        siteConfig.heroHeadline.split('. ').slice(1).join('. '),
      ]
    : [siteConfig.heroHeadline];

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
        </motion.div>
      </div>
    </section>
  );
}
