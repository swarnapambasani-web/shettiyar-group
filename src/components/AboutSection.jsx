import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { aboutData } from '../data/about';
import { teamData } from '../data/team';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

const disciplineTargets = [
  {
    label: 'Explore Celebrations & Festive Stages',
    targetSection: 'services',
    classificationId: 'cultural-festive',
  },
  {
    label: 'See Our 4-Stage Delivery Flow',
    targetSection: 'how-we-work',
    classificationId: null,
  },
  {
    label: 'Explore Brand & Creator Practices',
    targetSection: 'services',
    classificationId: 'brand-digital',
  },
];

export function AboutSection({ onSelectClassification }) {
  const { story, disciplines } = aboutData;
  const prefersReduced = useReducedMotion();
  const collageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  });
  const primaryY = useTransform(scrollYProgress, [0, 1], ['16px', '-16px']);
  const secondaryY = useTransform(scrollYProgress, [0, 1], ['-20px', '20px']);

  const handleDisciplineAction = (target) => {
    if (target.classificationId) {
      onSelectClassification?.(target.classificationId);
    }
    scrollToSection(target.targetSection);
  };

  return (
    <section className="section section--charcoal section--ambient-silk" id="about">
      <div className="container">
        <div className="intro-split" style={{ marginBottom: '3.75rem' }}>
          <Reveal direction="left">
            <div className="intro-split__copy">
              <span className="eyebrow">About Us · {story.eyebrow}</span>
              <h2 className="section-title">{story.heading}</h2>
              {story.paragraphs.map((p) => (
                <p key={p} style={{ color: 'var(--text-light-muted)', lineHeight: 1.8 }}>
                  {p}
                </p>
              ))}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.4rem' }}>
                <button
                  type="button"
                  className="btn btn--outline-gold btn--sm"
                  onClick={() => {
                    onSelectClassification?.('all');
                    scrollToSection('services');
                  }}
                >
                  Browse Classified Services
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-gold btn--sm"
                  onClick={() => scrollToSection('how-we-work')}
                >
                  Our Delivery Flow
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <div ref={collageRef} className="intro-collage">
              <motion.div
                className="media-frame intro-collage__primary"
                style={prefersReduced ? undefined : { y: primaryY }}
              >
                <img
                  src={story.primaryImage}
                  alt="Grand event hall illuminated by chandeliers"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
              <motion.div
                className="media-frame intro-collage__secondary"
                style={prefersReduced ? undefined : { y: secondaryY }}
              >
                <img
                  src={story.secondaryImage}
                  alt="Gold charger plate and crystal stemware table setting"
                  loading="lazy"
                  decoding="async"
                />
              </motion.div>
            </div>
          </Reveal>
        </div>

        <div className="about-disciplines-grid" aria-label="Core studio disciplines">
          {disciplines.map((item, idx) => {
            const linkTarget = disciplineTargets[idx] || disciplineTargets[0];
            return (
              <Reveal key={item.num} delay={idx * 0.09} direction="scale">
                <article className="about-discipline-card">
                  <span className="about-discipline-card__num">{item.num}</span>
                  <h3 className="about-discipline-card__title">{item.title}</h3>
                  <p className="about-discipline-card__body">{item.body}</p>
                  <button
                    type="button"
                    className="inline-link-btn"
                    onClick={() => handleDisciplineAction(linkTarget)}
                  >
                    <span>{linkTarget.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Meet Our Team Subsection (No photos or image placeholders) */}
        <div className="about-team-block" aria-labelledby="meet-our-team-heading">
          <Reveal>
            <div className="about-team-header-row">
              <div className="about-team-header" style={{ marginBottom: 0 }}>
                <span className="eyebrow">{teamData.eyebrow}</span>
                <h3 id="meet-our-team-heading" className="section-title about-team-title">
                  {teamData.title}
                </h3>
                <p className="about-team-subtitle">{teamData.subtitle}</p>
              </div>
              <button
                type="button"
                className="btn btn--gold btn--sm"
                onClick={() => scrollToSection('quote-form')}
              >
                Plan With Our Team
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="team-directory-grid">
            {teamData.members.map((member, idx) => (
              <Reveal key={member.id} delay={(idx % 4) * 0.05}>
                <article className="team-directory-card">
                  <div className="team-directory-card__top">
                    <span className="team-directory-card__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="team-directory-card__role">{member.designation}</span>
                  </div>
                  <h4 className="team-directory-card__name">{member.name}</h4>
                  {member.description && (
                    <p className="team-directory-card__desc">{member.description}</p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
