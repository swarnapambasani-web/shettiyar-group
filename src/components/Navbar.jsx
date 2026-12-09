import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { scrollToSection, siteConfig } from '../data/siteConfig';
import '../styles/navbar.css';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (mobileOpen) {
      closeRef.current?.focus();
    }
    const onKeyDown = (e) => {
      if (mobileOpen && e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--solid' : 'navbar--transparent'}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="navbar__brand"
            aria-label={`${siteConfig.brandName} Home`}
          >
            <BrandMark size={36} />
            <div className="navbar__brand-text">
              <span className="navbar__logo">{siteConfig.brandName}</span>
              <span className="navbar__sub">{siteConfig.brandSub}</span>
            </div>
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {siteConfig.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <a
              href="#quote-form"
              onClick={(e) => handleNavClick(e, 'quote-form')}
              className="btn btn--gold btn--sm navbar__cta"
            >
              PLAN YOUR EVENT
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="navbar__toggle"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-nav__header">
              <a
                href="#home"
                className="navbar__brand"
                onClick={(e) => handleNavClick(e, 'home')}
              >
                <BrandMark size={36} />
                <div className="navbar__brand-text">
                  <span className="navbar__logo">{siteConfig.brandName}</span>
                  <span className="navbar__sub">{siteConfig.brandSub}</span>
                </div>
              </a>
              <button
                ref={closeRef}
                type="button"
                className="mobile-nav__close"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  toggleRef.current?.focus();
                }}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-nav__links" aria-label="Mobile Menu Links">
              {siteConfig.navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                );
              })}
            </nav>

            <div className="mobile-nav__footer">
              <p className="mobile-nav__tagline">{siteConfig.tagline}</p>
              <a
                href="#quote-form"
                className="btn btn--gold"
                onClick={(e) => handleNavClick(e, 'quote-form')}
              >
                PLAN YOUR EVENT
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
