import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Images, Layers, UserCheck } from 'lucide-react';
import { serviceClassifications, servicesData } from '../data/services';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function ServicesSection({
  activeClassification = 'all',
  onClassificationChange,
  onSelectService,
  onViewGalleryCategory,
}) {
  const prefersReduced = useReducedMotion();
  const [internalClassification, setInternalClassification] = useState(activeClassification);
  const currentClassification = onClassificationChange ? activeClassification : internalClassification;

  const filteredServices = useMemo(() => {
    if (!currentClassification || currentClassification === 'all') {
      return servicesData;
    }
    return servicesData.filter((s) => s.classificationId === currentClassification);
  }, [currentClassification]);

  const [activeId, setActiveId] = useState(servicesData[0]?.id || '');

  useEffect(() => {
    if (
      filteredServices.length > 0 &&
      !filteredServices.some((s) => s.id === activeId)
    ) {
      setActiveId(filteredServices[0].id);
    }
  }, [filteredServices, activeId]);

  const activeService =
    filteredServices.find((s) => s.id === activeId) || filteredServices[0] || servicesData[0];

  const activeClassificationMeta = useMemo(
    () =>
      serviceClassifications.find(
        (c) =>
          c.id ===
          (currentClassification !== 'all'
            ? currentClassification
            : activeService?.classificationId)
      ) || serviceClassifications[0],
    [currentClassification, activeService]
  );

  const groupedServices = useMemo(() => {
    if (currentClassification && currentClassification !== 'all') {
      const cls = serviceClassifications.find((c) => c.id === currentClassification);
      return cls ? [{ classification: cls, items: filteredServices }] : [];
    }
    return serviceClassifications
      .map((cls) => ({
        classification: cls,
        items: filteredServices.filter((s) => s.classificationId === cls.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [currentClassification, filteredServices]);

  const handleClassSelect = (clsId) => {
    if (onClassificationChange) {
      onClassificationChange(clsId);
    } else {
      setInternalClassification(clsId);
    }
    const nextList =
      clsId === 'all' ? servicesData : servicesData.filter((s) => s.classificationId === clsId);
    if (nextList.length > 0) {
      setActiveId(nextList[0].id);
    }
  };

  const handleEnquire = (serviceTitle, subFormat = '') => {
    onSelectService?.(serviceTitle, subFormat);
    scrollToSection('quote-form');
  };

  const handleViewGallery = (galleryCategory) => {
    onViewGalleryCategory?.(galleryCategory);
    scrollToSection('gallery');
  };

  return (
    <section className="section section--black section--ambient-silk" id="services">
      <div className="container">
        <Reveal>
          <div className="services-showcase__header">
            <div>
              <span className="eyebrow">Classified Capabilities</span>
              <h2 className="section-title">
                Dedicated <span className="serif-italic">event &amp; campaign</span> practices
              </h2>
              <p
                style={{
                  color: 'var(--text-light-muted)',
                  marginTop: '0.85rem',
                  maxWidth: '62ch',
                  lineHeight: 1.7,
                }}
              >
                Our portfolio is organised into four distinct classifications—covering private
                milestones, regional &amp; seasonal festivals, institutional forums, and brand
                campaigns. Select a classification to explore every specialised service beneath it.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Classification Filter Bar */}
        <Reveal delay={0.05}>
          <div
            className="services-class-tabs"
            role="tablist"
            aria-label="Filter services by classification"
          >
            <button
              type="button"
              role="tab"
              aria-selected={currentClassification === 'all'}
              className={`services-class-tab ${
                currentClassification === 'all' ? 'services-class-tab--active' : ''
              }`}
              onClick={() => handleClassSelect('all')}
            >
              {currentClassification === 'all' && !prefersReduced && (
                <motion.span
                  layoutId="serviceClassPill"
                  className="services-class-tab__bg"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                />
              )}
              <span className="services-class-tab__label">
                All Classifications ({servicesData.length})
              </span>
            </button>

            {serviceClassifications.map((cls) => {
              const isActive = currentClassification === cls.id;
              const count = servicesData.filter((s) => s.classificationId === cls.id).length;
              return (
                <button
                  key={cls.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`services-class-tab ${isActive ? 'services-class-tab--active' : ''}`}
                  onClick={() => handleClassSelect(cls.id)}
                >
                  {isActive && !prefersReduced && (
                    <motion.span
                      layoutId="serviceClassPill"
                      className="services-class-tab__bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="services-class-tab__label">
                    {cls.number} · {cls.shortTitle} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Classification Context Banner */}
        {activeClassificationMeta && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeClassificationMeta.id}
              className="services-class-banner"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="services-class-banner__copy">
                <span className="services-class-banner__eyebrow">
                  Classification {activeClassificationMeta.number} · {activeClassificationMeta.title}
                </span>
                <p className="services-class-banner__desc">
                  {activeClassificationMeta.description}
                </p>
              </div>
              <div className="services-class-banner__links">
                <span className="services-class-banner__lead">
                  <UserCheck size={14} aria-hidden="true" />
                  {activeClassificationMeta.leadAnchor}
                </span>
                <button
                  type="button"
                  className="inline-link-btn"
                  onClick={() => handleViewGallery(activeClassificationMeta.galleryCategory)}
                >
                  <Images size={14} aria-hidden="true" />
                  <span>See {activeClassificationMeta.galleryCategory} in Gallery</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        <div className="services-interactive">
          <Reveal direction="left">
            <div className="services-nav-list" role="tablist" aria-label="Services list">
              {groupedServices.map(({ classification, items }) => (
                <div key={classification.id} className="services-nav-group">
                  <div className="services-nav-group__header">
                    <span>
                      {classification.number} · {classification.title}
                    </span>
                    <span className="services-nav-group__count">{items.length}</span>
                  </div>

                  {items.map((srv) => {
                    const isSelected = srv.id === activeService?.id;
                    return (
                      <div key={srv.id} className="service-nav-wrapper">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          className={`service-nav-item ${
                            isSelected ? 'service-nav-item--active' : ''
                          }`}
                          onClick={() => setActiveId(srv.id)}
                        >
                          <span className="service-nav-item__num">{srv.number}</span>
                          <div className="service-nav-item__text">
                            <span className="service-nav-item__title">{srv.title}</span>
                            <span className="service-nav-item__tag">{srv.tag}</span>
                          </div>
                          <ArrowUpRight
                            size={16}
                            aria-hidden="true"
                            className="service-nav-item__arrow service-nav-item__arrow--desktop"
                          />
                          <ChevronDown
                            size={18}
                            aria-hidden="true"
                            className={`service-nav-item__arrow service-nav-item__arrow--mobile ${
                              isSelected ? 'service-nav-item__chevron--open' : ''
                            }`}
                          />
                        </button>

                        {/* Smooth animated accordion detail for tablet & mobile viewports */}
                        <AnimatePresence initial={false}>
                          {isSelected && (
                            <motion.div
                              className="service-mobile-panel"
                              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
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

                                {srv.subServices?.length > 0 && (
                                  <div className="service-subformats">
                                    <div className="service-spotlight__scope-label">
                                      Formats Under {srv.title}
                                    </div>
                                    <div className="service-subformats__grid">
                                      {srv.subServices.map((sub) => (
                                        <button
                                          key={sub}
                                          type="button"
                                          className="service-subformat-chip"
                                          onClick={() => handleEnquire(srv.title, sub)}
                                          title={`Request quotation for ${sub}`}
                                        >
                                          <span>{sub}</span>
                                          <ArrowUpRight size={12} aria-hidden="true" />
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                <div className="service-spotlight__scope-label">
                                  What This Service Involves
                                </div>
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

                                <div className="service-spotlight__actions">
                                  <button
                                    type="button"
                                    className="btn btn--gold"
                                    style={{ width: '100%' }}
                                    onClick={() => handleEnquire(srv.title)}
                                  >
                                    Enquire About {srv.title}
                                    <ArrowUpRight size={16} aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn--outline-gold"
                                    style={{ width: '100%' }}
                                    onClick={() => handleViewGallery(srv.galleryCategory)}
                                  >
                                    View {srv.galleryCategory} Frames
                                    <Images size={15} aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </Reveal>

          {activeService && (
            <AnimatePresence mode="wait">
              <motion.article
                key={activeService.id}
                className="service-spotlight service-spotlight--desktop"
                role="tabpanel"
                aria-label={activeService.title}
                initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.988 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="media-frame service-spotlight__media">
                  <img
                    src={activeService.image}
                    alt={activeService.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="service-spotlight__body">
                  <div className="service-spotlight__meta-row">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      {activeService.number} · {activeService.classificationTitle}
                    </span>
                    {activeService.leadRole && (
                      <button
                        type="button"
                        className="service-spotlight__lead-pill"
                        onClick={() => scrollToSection('how-we-work')}
                        title="See how our coordinators deliver this practice"
                      >
                        <UserCheck size={13} aria-hidden="true" />
                        <span>{activeService.leadRole}</span>
                      </button>
                    )}
                  </div>

                  <h3 className="service-spotlight__title">{activeService.title}</h3>
                  <p className="service-spotlight__sub">{activeService.subtitle}</p>
                  <p className="service-spotlight__desc">{activeService.description}</p>

                  {activeService.subServices?.length > 0 && (
                    <div className="service-subformats">
                      <div className="service-spotlight__scope-label">
                        <Layers size={13} aria-hidden="true" />
                        <span>Specialisations Under {activeService.title}</span>
                      </div>
                      <div className="service-subformats__grid">
                        {activeService.subServices.map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            className="service-subformat-chip"
                            onClick={() => handleEnquire(activeService.title, sub)}
                            title={`Start a quotation brief for ${sub}`}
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

                  <div className="service-spotlight__actions">
                    <button
                      type="button"
                      className="btn btn--gold"
                      onClick={() => handleEnquire(activeService.title)}
                    >
                      Enquire About {activeService.title}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline-gold"
                      onClick={() => handleViewGallery(activeService.galleryCategory)}
                    >
                      View {activeService.galleryCategory}
                      <Images size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
