import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { servicesData } from '../data/services';
import { scrollToSection, siteConfig } from '../data/siteConfig';
import { media } from '../data/media';

export function HomeHero() {
  return (
    <section className="hero" id="home" aria-label="Home">
      <div className="hero__media">
        <img
          src={media.heroEvent}
          alt="Evening open-air courtyard event illuminated by warm festoon lights with guests and floral banquet tables"
          fetchPriority="high"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <motion.div
          className="hero__grid"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="hero__brand-badge">
              <BrandMark size={30} />
              <span className="hero__brand-name">{siteConfig.brandName}</span>
              <span className="hero__brand-cat">{siteConfig.brandSub}</span>
            </div>

            <h1 className="hero__title">
              <span className="gold-gradient-text">{siteConfig.heroHeadline}</span>
            </h1>
            <p className="hero__subtitle">{siteConfig.subTagline}</p>

            <div className="hero__actions">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="btn btn--outline-gold"
              >
                EXPLORE OUR SERVICES
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#quote-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('quote-form');
                }}
                className="btn btn--gold"
              >
                PLAN YOUR EVENT
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="hero__meta">
            <span className="hero__meta-label">2022 – 2026 Track Record</span>
            <div className="hero__meta-stats">
              <div>
                <div className="hero__meta-num">42</div>
                <div className="hero__meta-caption">Projects Delivered</div>
              </div>
              <div>
                <div className="hero__meta-num">{servicesData.length}</div>
                <div className="hero__meta-caption">Event Practices</div>
              </div>
            </div>
            <div className="gold-rule" />
            <p className="hero__meta-text">
              Corporate · Weddings &amp; Birthdays · Cultural Festivals · Live Galas · Brand &amp;
              Creator Campaigns
            </p>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('gallery');
              }}
              className="hero__meta-link"
            >
              Browse Visual Archive
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
