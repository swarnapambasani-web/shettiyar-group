import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';
import { PrivacyModal } from './PrivacyModal';
import { scrollToSection, siteConfig } from '../data/siteConfig';

const currentYear = new Date().getFullYear();

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const { email, phoneDisplay, phoneRaw, addressLine1, addressLine2 } = siteConfig.contact;

  const handleAnchor = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer__grid footer__grid--compact">
            <div>
              <div className="footer__brand-row">
                <BrandMark size={42} />
                <div>
                  <div className="footer__brand">{siteConfig.brandName}</div>
                  <div className="footer__brand-sub">{siteConfig.brandSub}</div>
                </div>
              </div>
              <p className="footer__tagline">“{siteConfig.tagline}”</p>
              <div className="footer__socials" aria-label="Social Media Channels">
                {siteConfig.socials.map((soc) => {
                  const Icon =
                    soc.name === 'Instagram'
                      ? InstagramIcon
                      : soc.name === 'LinkedIn'
                        ? LinkedinIcon
                        : YoutubeIcon;
                  return soc.href ? (
                    <a
                      key={soc.name}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__social-btn"
                      aria-label={soc.name}
                      title={soc.handle}
                    >
                      <Icon size={17} />
                    </a>
                  ) : (
                    <span
                      key={soc.name}
                      className="footer__social-btn footer__social-btn--pending"
                      aria-label={`${soc.name} — ${soc.handle}`}
                      title={`${soc.name}: ${soc.handle}`}
                    >
                      <Icon size={17} />
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="footer__heading">Sections</h3>
              <ul className="footer__links footer__links--two-col">
                {siteConfig.navLinks.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} onClick={(e) => handleAnchor(e, item.id)}>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    className="footer__text-btn"
                    onClick={() => setPrivacyOpen(true)}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer__heading">Contact Details</h3>
              <ul className="footer__links">
                <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                  <Mail
                    size={16}
                    style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-gold-champagne)' }}
                  />
                  {email ? (
                    <a href={`mailto:${email}`}>{email}</a>
                  ) : (
                    <span>Awaiting verified email</span>
                  )}
                </li>
                <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                  <Phone
                    size={16}
                    style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-gold-champagne)' }}
                  />
                  {phoneDisplay && phoneRaw ? (
                    <a href={`tel:${phoneRaw}`}>{phoneDisplay}</a>
                  ) : (
                    <span>Awaiting verified phone</span>
                  )}
                </li>
                <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                  <MapPin
                    size={16}
                    style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-gold-champagne)' }}
                  />
                  <span>
                    {addressLine1 || addressLine2
                      ? [addressLine1, addressLine2].filter(Boolean).join(', ')
                      : 'Awaiting verified address'}
                  </span>
                </li>
              </ul>
              <div style={{ marginTop: '1.35rem' }}>
                <a
                  href="#quote-form"
                  onClick={(e) => handleAnchor(e, 'quote-form')}
                  className="btn btn--outline-gold btn--sm"
                >
                  PLAN YOUR EVENT
                </a>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>
              © {currentYear} {siteConfig.brandName} · Event Management. All rights reserved.
            </span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <button
                type="button"
                className="footer__text-btn"
                onClick={() => setPrivacyOpen(true)}
              >
                Privacy Policy
              </button>
              <a href="#contact" onClick={(e) => handleAnchor(e, 'contact')}>
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
