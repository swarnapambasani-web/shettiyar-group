import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { servicesData } from '../data/services';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function ServicesSection({ onSelectService }) {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(servicesData[0]?.id || '');
  const activeService = servicesData.find((s) => s.id === activeId) || servicesData[0];

  const handleEnquire = (category) => {
    onSelectService?.(category);
    scrollToSection('quote-form');
  };

  return (
    <section className="section section--black" id="services">
      <div className="container">
        <Reveal>
          <div className="services-showcase__header">
            <div>
              <span className="eyebrow">Capabilities</span>
              <h2 className="section-title">
                Dedicated <span className="serif-italic">event &amp; campaign</span> practices
              </h2>
              <p
                style={{
                  color: 'var(--text-light-muted)',
                  marginTop: '0.85rem',
                  maxWidth: '58ch',
                  lineHeight: 1.7,
                }}
              >
                Every format carries its own audience dynamics, technical demands, and pace. Select a
                practice to review what sits inside our mandate.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="services-interactive">
          <Reveal direction="left">
            <div className="services-nav-list" role="tablist" aria-label="Services list">
            {servicesData.map((srv) => {
              const isSelected = srv.id === activeService?.id;
              return (
                <div key={srv.id} className="service-nav-wrapper">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`service-nav-item ${isSelected ? 'service-nav-item--active' : ''}`}
                    onClick={() => setActiveId(srv.id)}
                  >
                    <span className="service-nav-item__num">{srv.number}</span>
                    <div className="service-nav-item__text">
                      <span className="service-nav-item__title">{srv.title}</span>
                      <span className="service-nav-item__tag">{srv.tag}</span>
                    </div>
                    <ArrowUpRight size={16} aria-hidden="true" className="service-nav-item__arrow service-nav-item__arrow--desktop" />
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`service-nav-item__arrow service-nav-item__arrow--mobile ${
                        isSelected ? 'service-nav-item__chevron--open' : ''
                      }`}
                    />
                  </button>

                  {/* Inline accordion detail for tablet & mobile viewports */}
                  {isSelected && (
                    <div className="service-mobile-panel">
                      <div className="media-frame service-spotlight__media">
                        <img
                          src={srv.image}
                          alt={srv.alt}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="service-mobile-panel__body">
                        <p className="service-spotlight__sub">{srv.subtitle}</p>
                        <p className="service-spotlight__desc">{srv.description}</p>
                        <div className="service-spotlight__scope-label">What This Service Involves</div>
                        <ul className="service-feature__list">
                          {srv.includes.map((point) => (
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
                        <button
                          type="button"
                          className="btn btn--gold"
                          style={{ width: '100%' }}
                          onClick={() => handleEnquire(srv.category)}
                        >
                          Enquire About {srv.category}
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            </div>
          </Reveal>

          {activeService && (
            <motion.article
              key={activeService.id}
              className="service-spotlight service-spotlight--desktop"
              role="tabpanel"
              aria-label={activeService.title}
              initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.988 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="media-frame service-spotlight__media">
                <img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="service-spotlight__body">
                <span className="eyebrow">
                  {activeService.number} · {activeService.category}
                </span>
                <h3 className="service-spotlight__title">{activeService.title}</h3>
                <p className="service-spotlight__sub">{activeService.subtitle}</p>
                <p className="service-spotlight__desc">{activeService.description}</p>

                <div className="service-spotlight__scope-label">What This Service Involves</div>
                <ul className="service-feature__list">
                  {activeService.includes.map((point) => (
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

                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={() => handleEnquire(activeService.category)}
                >
                  Enquire About {activeService.category}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}
