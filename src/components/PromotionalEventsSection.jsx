import { ArrowUpRight, Check, Images, Layers, UserCheck } from 'lucide-react';
import { servicesData } from '../data/services';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

/**
 * Dedicated Promotional Events showcase sourced from verified service data.
 */
export function PromotionalEventsSection({
  tone = 'charcoal',
  onSelectService,
  onViewGalleryCategory,
}) {
  const promo = servicesData.find((s) => s.id === 'promotional-events');
  if (!promo) return null;

  const sectionClass = tone === 'black' ? 'section--black' : 'section--charcoal';

  const handleEnquire = (subFormat = '') => {
    onSelectService?.(promo.title, subFormat);
    scrollToSection('quote-form');
  };

  const handleViewGallery = () => {
    onViewGalleryCategory?.(promo.galleryCategory);
    scrollToSection('gallery');
  };

  return (
    <section
      className={`section ${sectionClass} section--ambient-silk`}
      id="promotional-events"
      aria-labelledby="promotional-events-heading"
    >
      <div className="container">
        <div className="service-feature">
          <Reveal direction="left">
            <div className="media-frame service-feature__media service-feature__media--wide">
              <img
                src={promo.image}
                alt={promo.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <div>
              <div className="service-spotlight__meta-row">
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  {promo.tag}
                </span>
                {promo.leadRole && (
                  <button
                    type="button"
                    className="service-spotlight__lead-pill"
                    onClick={() => scrollToSection('about')}
                    title="Meet our team inside About Us"
                  >
                    <UserCheck size={13} aria-hidden="true" />
                    <span>{promo.leadRole}</span>
                  </button>
                )}
              </div>

              <h2
                id="promotional-events-heading"
                className="section-title"
                style={{ marginBottom: '0.6rem' }}
              >
                {promo.title}
              </h2>
              <p className="service-spotlight__sub">{promo.subtitle}</p>
              <p className="service-spotlight__desc">{promo.description}</p>

              {promo.subServices?.length > 0 && (
                <div className="service-subformats">
                  <div className="service-spotlight__scope-label">
                    <Layers size={13} aria-hidden="true" />
                    <span>Promotional Formats</span>
                  </div>
                  <div className="service-subformats__grid">
                    {promo.subServices.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        className="service-subformat-chip"
                        onClick={() => handleEnquire(sub)}
                        title={`Request quotation for ${sub}`}
                      >
                        <span>{sub}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="service-spotlight__scope-label">What This Service Involves</div>
              <ul className="service-feature__list">
                {promo.includes.map((point) => (
                  <li key={point}>
                    <Check
                      size={16}
                      style={{
                        flexShrink: 0,
                        marginTop: '3px',
                        color: 'var(--color-gold-champagne)',
                      }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="service-spotlight__actions">
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={() => handleEnquire()}
                >
                  Plan a Promotional Event
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn btn--outline-gold"
                  onClick={handleViewGallery}
                >
                  View {promo.galleryCategory}
                  <Images size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
