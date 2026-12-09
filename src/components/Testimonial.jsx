import { Info, Quote } from 'lucide-react';
import {
  hasVerifiedTestimonials,
  testimonialsData,
  testimonialsNotice,
  testimonialsPlaceholderSlots,
} from '../data/testimonials';
import { Reveal } from './Reveal';

export function Testimonial() {
  const showVerified = hasVerifiedTestimonials && testimonialsData.length > 0;

  return (
    <section className="section section--black" id="testimonials">
      <div className="container">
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
              <span className="eyebrow">Client Testimonials</span>
              <h2 className="section-title">
                Client <span className="serif-italic">feedback</span> &amp; reflections
              </h2>
            </div>
            <span className="demo-pill">
              {showVerified ? 'Authorised Client Feedback' : 'Placeholder — Awaiting Client Reviews'}
            </span>
          </div>
        </Reveal>

        {!showVerified && (
          <Reveal delay={0.04}>
            <div className="demo-banner" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Info size={18} style={{ flexShrink: 0, color: 'var(--color-gold-champagne)' }} />
                <span>{testimonialsNotice}</span>
              </div>
            </div>
          </Reveal>
        )}

        <div className="testimonials-grid">
          {showVerified
            ? testimonialsData.map((item, index) => (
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
              ))
            : testimonialsPlaceholderSlots.map((slot, index) => (
                <Reveal key={slot.id} delay={index * 0.08}>
                  <article
                    className="testimonial-card testimonial-card--placeholder"
                    style={{ height: '100%' }}
                  >
                    <div>
                      <span className="testimonial-card__slot-tag">{slot.category}</span>
                      <h3 className="testimonial-card__slot-title">{slot.title}</h3>
                      <p className="testimonial-card__slot-desc">{slot.description}</p>
                    </div>

                    <footer className="testimonial-card__footer">
                      <div className="testimonial-card__meta">{slot.authorLabel}</div>
                    </footer>
                  </article>
                </Reveal>
              ))}
        </div>
      </div>
    </section>
  );
}
