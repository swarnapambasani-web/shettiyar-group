import { ArrowUpRight, Quote, ShieldCheck } from 'lucide-react';
import {
  hasVerifiedTestimonials,
  testimonialsData,
  testimonialsNotice,
} from '../data/testimonials';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Testimonial() {
  const showVerified = hasVerifiedTestimonials && testimonialsData.length > 0;

  return (
    <section className="section section--black" id="testimonials">
      <div className="container">
        {showVerified ? (
          <>
            <Reveal>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  marginBottom: '2.25rem',
                }}
              >
                <div>
                  <span className="eyebrow">Client Voices</span>
                  <h2 className="section-title">
                    Partner <span className="serif-italic">feedback</span> &amp; reflections
                  </h2>
                </div>
                <span className="demo-pill">Authorised Client Feedback</span>
              </div>
            </Reveal>

            <div className="testimonials-grid">
              {testimonialsData.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.08}>
                  <article className="testimonial-card" style={{ height: '100%' }}>
                    <div>
                      <Quote
                        size={26}
                        style={{
                          color: 'var(--color-gold-champagne)',
                          marginBottom: '1rem',
                          opacity: 0.9,
                        }}
                        aria-hidden="true"
                      />
                      <p className="testimonial-card__quote">“{item.quote}”</p>
                    </div>

                    <footer className="testimonial-card__footer">
                      <div>
                        <div className="testimonial-card__name">{item.clientName}</div>
                        {item.organisation && (
                          <div className="testimonial-card__meta">{item.organisation}</div>
                        )}
                        {item.eventType && (
                          <div className="testimonial-card__meta">{item.eventType}</div>
                        )}
                      </div>
                    </footer>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <Reveal>
            <div className="testimonials-callout">
              <div className="testimonials-callout__copy">
                <span className="eyebrow">Client Endorsements</span>
                <h2 className="section-title" style={{ marginBottom: '0.85rem' }}>
                  Verified reviews only—<span className="serif-italic">never scripted</span>.
                </h2>
                <p className="testimonials-callout__text">{testimonialsNotice}</p>
              </div>

              <div className="testimonials-callout__aside">
                <div className="testimonials-callout__badge">
                  <ShieldCheck size={17} aria-hidden="true" />
                  <span>Written Client Sign-Off Policy</span>
                </div>
                <p className="testimonials-callout__meta">
                  Need direct references for your event category? Request curated client references
                  alongside your project brief.
                </p>
                <a
                  href="#quote-form"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('quote-form');
                  }}
                  className="btn btn--outline-gold btn--sm"
                >
                  Request References with Brief
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
