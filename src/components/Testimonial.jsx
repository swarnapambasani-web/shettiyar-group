import { Quote } from 'lucide-react';
import {
  showTestimonialsSection,
  testimonialsData,
} from '../data/testimonials';
import { Reveal } from './Reveal';

export function Testimonial({ tone = 'black' }) {
  if (!showTestimonialsSection) {
    return null;
  }

  const sectionClass = tone === 'charcoal' ? 'section--charcoal' : 'section--black';

  return (
    <section className={`section ${sectionClass} section--ambient-silk`} id="testimonials">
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
      </div>
    </section>
  );
}
