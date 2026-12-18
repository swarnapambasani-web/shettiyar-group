import { ArrowUpRight, Quote, ShieldCheck } from 'lucide-react';
import {
  hasVerifiedTestimonials,
  testimonialsData,
  testimonialsNotice,
} from '../data/testimonials';
import { serviceClassifications } from '../data/services';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function Testimonial({ tone = 'black', onSelectService }) {
  const sectionClass = tone === 'charcoal' ? 'section--charcoal' : 'section--black';
  const showVerified = hasVerifiedTestimonials && testimonialsData.length > 0;

  const handleReferenceRequest = (serviceHint = '') => {
    if (serviceHint) {
      onSelectService?.(serviceHint, `Requesting verified client references for ${serviceHint}.`);
    }
    scrollToSection('quote-form');
  };

  return (
    <section className={`section ${sectionClass} section--ambient-silk`} id="testimonials">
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

                <div className="testimonials-ref-links" aria-label="Request references by classification">
                  <span className="testimonials-ref-links__label">
                    Request direct references for:
                  </span>
                  <div className="testimonials-ref-links__chips">
                    {serviceClassifications.map((cls) => (
                      <button
                        key={cls.id}
                        type="button"
                        className="service-subformat-chip"
                        onClick={() => handleReferenceRequest(cls.galleryCategory)}
                      >
                        <span>{cls.shortTitle}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="testimonials-callout__aside">
                <div className="testimonials-callout__badge">
                  <ShieldCheck size={17} aria-hidden="true" />
                  <span>Written Client Sign-Off Policy</span>
                </div>
                <p className="testimonials-callout__meta">
                  Need direct references for your event category? Request curated client references
                  alongside your project brief, or inspect live event frames right below.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <button
                    type="button"
                    onClick={() => handleReferenceRequest('')}
                    className="btn btn--outline-gold btn--sm"
                  >
                    Request References with Brief
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('gallery')}
                    className="btn btn--gold btn--sm"
                  >
                    Browse Event Gallery
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
