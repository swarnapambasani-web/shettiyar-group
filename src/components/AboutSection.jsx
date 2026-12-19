import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { aboutData } from '../data/about';
import { teamData } from '../data/team';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

const disciplineTargets = [
  {
    label: 'Cultural & Entertainment',
    targetSection: 'services',
    classificationId: 'cultural-festive',
  },
  {
    label: '4-Stage Delivery Flow',
    targetSection: 'how-we-work',
    classificationId: null,
  },
  {
    label: 'Content & Influencer',
    targetSection: 'services',
    classificationId: 'content-influencer',
  },
];

function getMonogram(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SG';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AboutSection({ onSelectClassification }) {
  const { story, disciplines } = aboutData;
  const prefersReduced = useReducedMotion();
  const collageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  });
  const primaryY = useTransform(scrollYProgress, [0, 1], ['14px', '-14px']);
  const insetY = useTransform(scrollYProgress, [0, 1], ['-18px', '18px']);

  const handleDisciplineAction = (target) => {
    if (target.classificationId) {
      onSelectClassification?.(target.classificationId);
    }
    scrollToSection(target.targetSection);
  };

  return (
    <section className="section section--charcoal section--ambient-silk" id="about">
      <div className="container">
        {/* Band 1: Editorial Visual Composition (Left) + Concise Studio Identity (Right) */}
        <div className="about-editorial-hero">
          <Reveal direction="left">
            <div ref={collageRef} className="about-visual-stack">
              <motion.figure
                className="media-frame about-visual-stack__main"
                style={prefersReduced ? undefined : { y: primaryY }}
              >
                <img
                  src={story.primaryImage}
                  alt={story.primaryAlt}
                  loading="lazy"
                  decoding="async"
                />
              </motion.figure>

              <motion.figure
                className="media-frame about-visual-stack__inset"
                style={prefersReduced ? undefined : { y: insetY }}
              >
                <img
                  src={story.secondaryImage}
                  alt={story.secondaryAlt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="about-visual-stack__tag">On-Site Direction</figcaption>
              </motion.figure>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <div className="about-identity">
              <span className="eyebrow">About Us · {story.eyebrow}</span>
              <h2 className="section-title about-identity__heading">
                Architecture for <span className="serif-italic">live gatherings</span> and brand
                moments.
              </h2>
              <p className="about-identity__lead">{story.lead}</p>

              <dl className="about-highlights" aria-label="Company snapshot">
                {story.highlights.map((item) => (
                  <div key={item.label} className="about-highlight-item">
                    <dd className="about-highlight-item__value">{item.value}</dd>
                    <div className="about-highlight-item__copy">
                      <dt className="about-highlight-item__label">{item.label}</dt>
                      {item.note && (
                        <span className="about-highlight-item__note">{item.note}</span>
                      )}
                    </div>
                  </div>
                ))}
              </dl>

              <div className="about-identity__actions">
                <button
                  type="button"
                  className="btn btn--gold btn--sm"
                  onClick={() => {
                    onSelectClassification?.('corporate-institutional');
                    scrollToSection('services');
                  }}
                >
                  Explore 5 Service Practices
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-gold btn--sm"
                  onClick={() => scrollToSection('how-we-work')}
                >
                  How We Deliver
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Band 2: Structured Studio Pillars (Left) + Wide Feature Event Frame (Right) */}
        <div className="about-pillars-band">
          <div className="about-pillars-ledger" aria-label="Core studio disciplines">
            {disciplines.map((item, idx) => {
              const linkTarget = disciplineTargets[idx] || disciplineTargets[0];
              return (
                <Reveal key={item.num} delay={idx * 0.07}>
                  <article className="about-pillar-row">
                    <span className="about-pillar-row__num">{item.num}</span>
                    <div className="about-pillar-row__content">
                      <h3 className="about-pillar-row__title">{item.title}</h3>
                      <p className="about-pillar-row__body">{item.body}</p>
                    </div>
                    <button
                      type="button"
                      className="about-pillar-row__cta"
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

          <Reveal direction="scale" delay={0.1}>
            <figure className="media-frame about-feature-frame">
              <img
                src={story.featureStripImage}
                alt={story.featureStripAlt}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="about-feature-frame__caption">
                <span>{story.featureStripCaption}</span>
                <button
                  type="button"
                  className="about-feature-frame__link"
                  onClick={() => scrollToSection('gallery')}
                >
                  <span>See Full Gallery</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Band 3: Meet Our Team Subsection (No photos or image placeholders) */}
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
            {teamData.members.map((member, idx) => {
              const isLeadRow = idx < 3;
              return (
                <Reveal
                  key={member.id}
                  className={`team-directory-slot ${
                    isLeadRow ? 'team-directory-slot--lead' : 'team-directory-slot--coord'
                  }`}
                  delay={(idx % 4) * 0.05}
                >
                  <article
                    className={`team-directory-card ${
                      isLeadRow ? 'team-directory-card--lead' : ''
                    }`}
                  >
                    <div className="team-directory-card__top">
                      <span className="team-directory-card__monogram" aria-hidden="true">
                        {getMonogram(member.name)}
                      </span>
                      <span className="team-directory-card__index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="team-directory-card__body">
                      <span className="team-directory-card__role">{member.designation}</span>
                      <h4 className="team-directory-card__name">{member.name}</h4>
                      {member.description && (
                        <p className="team-directory-card__desc">{member.description}</p>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
