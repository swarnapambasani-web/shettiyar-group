import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Images, UserCheck } from 'lucide-react';
import { serviceClassifications, servicesData } from '../data/services';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function ServicesSection({
  tone = 'charcoal',
  activeClassification = 'all',
  onClassificationChange,
  onSelectService,
  onViewGalleryCategory,
}) {
  const sectionClass = tone === 'black' ? 'section--black' : 'section--charcoal';
  const prefersReduced = useReducedMotion();

  const resolvedCategoryId = serviceClassifications.some((c) => c.id === activeClassification)
    ? activeClassification
    : serviceClassifications[0].id;

  const [expandedServiceByCategory, setExpandedServiceByCategory] = useState({});

  const activeCategory =
    serviceClassifications.find((c) => c.id === resolvedCategoryId) || serviceClassifications[0];

  const categoryServices = servicesData.filter(
    (srv) => srv.classificationId === activeCategory.id
  );

  const expandedServiceId =
    expandedServiceByCategory[activeCategory.id] ?? categoryServices[0]?.id ?? null;

  const handleSelectCategory = (categoryId) => {
    onClassificationChange?.(categoryId);
  };

  const handleToggleSubService = (serviceId) => {
    setExpandedServiceByCategory((prev) => ({
      ...prev,
      [activeCategory.id]: expandedServiceId === serviceId ? '' : serviceId,
    }));
  };

  const handleEnquire = (serviceTitle, note = '') => {
    onSelectService?.(serviceTitle, note);
    scrollToSection('quote-form');
  };

  const handleViewGallery = (galleryCategory) => {
    onViewGalleryCategory?.(galleryCategory);
    scrollToSection('gallery');
  };

  return (
    <section
      className={`section ${sectionClass} section--ambient-silk`}
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <Reveal>
          <div className="services-showcase__header">
            <div>
              <span className="eyebrow">Services Provided</span>
              <h2 id="services-heading" className="section-title">
                Five core <span className="serif-italic">event &amp; brand</span> practices
              </h2>
              <p className="services-showcase__intro">
                Select a practice below to explore its sub-services, on-ground visuals, and scope.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--outline-gold btn--sm"
              onClick={() =>
                handleEnquire(
                  activeCategory.primaryQuoteOption,
                  `Requesting proposal under ${activeCategory.title}.`
                )
              }
            >
              Request Custom Proposal
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* 5-Category Selector Rail */}
        <div
          className="services-rail"
          role="tablist"
          aria-label="Five main service categories"
        >
          {serviceClassifications.map((cls) => {
            const isSelected = cls.id === activeCategory.id;
            const count = servicesData.filter((s) => s.classificationId === cls.id).length;

            return (
              <button
                key={cls.id}
                type="button"
                role="tab"
                id={`service-tab-${cls.id}`}
                aria-selected={isSelected}
                aria-controls={`service-panel-${cls.id}`}
                className={`services-rail__tab ${isSelected ? 'services-rail__tab--active' : ''}`}
                onClick={() => handleSelectCategory(cls.id)}
              >
                {isSelected && !prefersReduced && (
                  <motion.span
                    layoutId="activeServiceCategoryTab"
                    className="services-rail__indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="services-rail__top">
                  <span className="services-rail__num">{cls.number}</span>
                  <span className="services-rail__count">
                    {count} {count === 1 ? 'service' : 'services'}
                  </span>
                </span>
                <span className="services-rail__title">{cls.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Focused Category Stage: Editorial Photo Composition + Sub-Services Ledger */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            id={`service-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${activeCategory.id}`}
            className="services-stage"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left: Editorial Category Visuals + Summary */}
            <div className="services-stage__overview">
              <div className="services-stage__visuals">
                <figure className="media-frame services-stage__photo-main">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                {activeCategory.secondaryImage && (
                  <figure className="media-frame services-stage__photo-sub">
                    <img
                      src={activeCategory.secondaryImage}
                      alt={activeCategory.secondaryAlt || activeCategory.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                )}
              </div>

              <div className="services-stage__meta">
                <span className="services-stage__badge">
                  Practice {activeCategory.number} of 05
                </span>
                {activeCategory.leadAnchor && (
                  <span className="services-stage__lead">
                    <UserCheck size={13} aria-hidden="true" />
                    <span>{activeCategory.leadAnchor}</span>
                  </span>
                )}
              </div>

              <h3 className="services-stage__title">{activeCategory.title}</h3>
              <p className="services-stage__desc">{activeCategory.description}</p>

              <div className="services-stage__actions">
                <button
                  type="button"
                  className="btn btn--gold btn--sm"
                  onClick={() =>
                    handleEnquire(
                      activeCategory.primaryQuoteOption,
                      `Requesting proposal under ${activeCategory.title}.`
                    )
                  }
                >
                  Plan {activeCategory.shortTitle}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="inline-link-btn"
                  onClick={() => handleViewGallery(activeCategory.galleryCategory)}
                >
                  <Images size={14} aria-hidden="true" />
                  <span>View {activeCategory.galleryCategory}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Sub-Services Structured Accordion Ledger */}
            <div className="services-stage__list-wrap">
              <div className="services-stage__list-head">
                <span className="services-stage__list-label">
                  Included Sub-Services ({categoryServices.length})
                </span>
                <span className="services-stage__list-hint">
                  Select any service to inspect formats or enquire
                </span>
              </div>

              <div className="subservices-ledger">
                {categoryServices.map((srv, idx) => {
                  const isOpen = expandedServiceId === srv.id;
                  return (
                    <article
                      key={srv.id}
                      className={`subservice-item ${isOpen ? 'subservice-item--open' : ''}`}
                    >
                      <button
                        type="button"
                        className="subservice-item__trigger"
                        aria-expanded={isOpen}
                        onClick={() => handleToggleSubService(srv.id)}
                      >
                        <span className="subservice-item__num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="subservice-item__heading">
                          <span className="subservice-item__tag">{srv.tag}</span>
                          <h4 className="subservice-item__title">{srv.title}</h4>
                        </div>
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className={`subservice-item__chevron ${
                            isOpen ? 'subservice-item__chevron--open' : ''
                          }`}
                        />
                      </button>

                      <p className="subservice-item__summary">{srv.shortDescription}</p>

                      {isOpen && (
                        <div className="subservice-item__detail">
                          {Array.isArray(srv.subServices) && srv.subServices.length > 0 && (
                            <div className="subservice-item__chips" aria-label="Service formats">
                              {srv.subServices.map((subFormat) => (
                                <button
                                  key={subFormat}
                                  type="button"
                                  className="service-subformat-chip"
                                  onClick={() => handleEnquire(srv.title, subFormat)}
                                >
                                  <span>{subFormat}</span>
                                  <ArrowUpRight size={12} aria-hidden="true" />
                                </button>
                              ))}
                            </div>
                          )}

                          <div className="subservice-item__footer">
                            <span className="subservice-item__lead">{srv.leadRole}</span>
                            <button
                              type="button"
                              className="inline-link-btn"
                              onClick={() => handleEnquire(srv.title)}
                            >
                              <span>Enquire for {srv.title}</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
