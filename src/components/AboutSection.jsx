import { Check } from 'lucide-react';
import { aboutData } from '../data/about';
import { teamData } from '../data/team';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { story, philosophy, differentiators, values } = aboutData;

  return (
    <section className="section section--charcoal" id="about">
      <div className="container">
        <div className="intro-split" style={{ marginBottom: '4rem' }}>
          <Reveal>
            <div className="intro-split__copy">
              <span className="eyebrow">About Us · {story.eyebrow}</span>
              <h2 className="section-title">{story.heading}</h2>
              {story.paragraphs.map((p) => (
                <p key={p} style={{ color: 'var(--text-light-muted)', lineHeight: 1.8 }}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="intro-collage">
              <div className="media-frame intro-collage__primary">
                <img
                  src={story.primaryImage}
                  alt="Grand event hall illuminated by chandeliers"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="media-frame intro-collage__secondary">
                <img
                  src={story.secondaryImage}
                  alt="Gold charger plate and crystal stemware table setting"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="about-cards-grid" style={{ marginBottom: '3.5rem' }}>
          {philosophy.map((block, idx) => {
            const isGold = block.tone === 'gold';
            return (
              <Reveal key={block.label} delay={idx * 0.06}>
                <article
                  style={{
                    padding: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: isGold ? '#12100a' : 'var(--color-black)',
                    border: isGold
                      ? '1px solid var(--color-gold-champagne)'
                      : '1px solid var(--border-gold)',
                    color: 'var(--color-ivory)',
                    height: '100%',
                  }}
                >
                  <span className="eyebrow">{block.label}</span>
                  <h3
                    style={{
                      fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
                      marginBottom: '0.85rem',
                      color: 'var(--color-white)',
                    }}
                  >
                    {block.title}
                  </h3>
                  <p style={{ lineHeight: 1.75, color: 'var(--text-light-muted)' }}>{block.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="intro-split">
          <Reveal>
            <div>
              <span className="eyebrow">Why Work With Us</span>
              <h3 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginBottom: '1.25rem' }}>
                What guides SHETTIYAR GROUP
              </h3>
              <ul style={{ display: 'grid', gap: '0.9rem' }}>
                {differentiators.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'flex-start',
                      fontSize: '0.98rem',
                      lineHeight: 1.65,
                      color: 'var(--text-light-muted)',
                    }}
                  >
                    <Check
                      size={18}
                      style={{
                        flexShrink: 0,
                        marginTop: '4px',
                        color: 'var(--color-gold-champagne)',
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              style={{
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--color-black)',
                border: '1px solid var(--border-gold)',
              }}
            >
              <span className="eyebrow">Working Philosophy</span>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {values.map((val) => (
                  <div
                    key={val.title}
                    style={{
                      paddingBottom: '0.85rem',
                      borderBottom: '1px solid rgba(201, 161, 59, 0.2)',
                    }}
                  >
                    <h4
                      style={{
                        fontSize: '1.15rem',
                        color: 'var(--color-gold-champagne)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {val.title}
                    </h4>
                    <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                      {val.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Meet Our Team Subsection (No photos or image placeholders) */}
        <div className="about-team-block" aria-labelledby="meet-our-team-heading">
          <Reveal>
            <div className="about-team-header">
              <span className="eyebrow">{teamData.eyebrow}</span>
              <h3 id="meet-our-team-heading" className="section-title about-team-title">
                {teamData.title}
              </h3>
              <p className="about-team-subtitle">{teamData.subtitle}</p>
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
