import { aboutData } from '../data/about';
import { teamData } from '../data/team';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { story, disciplines } = aboutData;

  return (
    <section className="section section--charcoal" id="about">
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
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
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

        <div className="about-disciplines-grid" aria-label="Core studio disciplines">
          {disciplines.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.09} direction="scale">
              <article className="about-discipline-card">
                <span className="about-discipline-card__num">{item.num}</span>
                <h3 className="about-discipline-card__title">{item.title}</h3>
                <p className="about-discipline-card__body">{item.body}</p>
              </article>
            </Reveal>
          ))}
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
