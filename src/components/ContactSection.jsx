import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ContactForm } from './ContactForm';
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';
import { Reveal } from './Reveal';

export function ContactSection({ preselectedEventType = '' }) {
  const {
    email,
    phoneDisplay,
    phoneRaw,
    whatsappRaw,
    whatsappPrefill,
    addressLine1,
    addressLine2,
    workingHours,
    pendingNotice,
  } = siteConfig.contact;

  const hasPhone = Boolean(phoneDisplay && phoneRaw);
  const hasWhatsapp = Boolean(whatsappRaw);
  const hasEmail = Boolean(email);
  const hasAddress = Boolean(addressLine1 || addressLine2);

  const waHref = hasWhatsapp
    ? `https://wa.me/${whatsappRaw.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappPrefill)}`
    : null;

  return (
    <section className="section section--black" id="contact">
      <div className="container">
        <Reveal>
          <div style={{ maxWidth: '680px', marginBottom: '2.75rem' }}>
            <span className="eyebrow">Contact Us</span>
            <h2 className="section-title">Plan your event with SHETTIYAR GROUP.</h2>
            <p style={{ color: 'var(--text-light-muted)', marginTop: '0.75rem', lineHeight: 1.7 }}>
              Submit your event or campaign specifications below to receive a structured quotation.
            </p>
          </div>
        </Reveal>

        <div className="contact-layout" id="quote-form">
          <aside className="contact-card">
            <span className="eyebrow">Direct Contact</span>
            <h3
              className="section-title"
              style={{ fontSize: '2rem', color: 'var(--color-white)', marginBottom: '0.75rem' }}
            >
              {siteConfig.brandName}
            </h3>
            <p style={{ color: 'var(--text-light-muted)', lineHeight: 1.7 }}>
              Reach out for event planning consultations, campaign briefs, or quotation enquiries.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <Phone
                  size={19}
                  style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                />
                <div>
                  <div className="contact-info-label">Business Phone (Click to Call)</div>
                  {hasPhone ? (
                    <a href={`tel:${phoneRaw}`} className="contact-info-link">
                      {phoneDisplay}
                    </a>
                  ) : (
                    <div className="contact-info-pending">Awaiting verified business phone number</div>
                  )}
                </div>
              </div>

              <div className="contact-info-item">
                <Mail
                  size={19}
                  style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                />
                <div>
                  <div className="contact-info-label">Business Email</div>
                  {hasEmail ? (
                    <a href={`mailto:${email}`} className="contact-info-link">
                      {email}
                    </a>
                  ) : (
                    <div className="contact-info-pending">Awaiting verified business email address</div>
                  )}
                </div>
              </div>

              <div className="contact-info-item">
                <MapPin
                  size={19}
                  style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                />
                <div>
                  <div className="contact-info-label">Business Address</div>
                  {hasAddress ? (
                    <>
                      {addressLine1 && <div>{addressLine1}</div>}
                      {addressLine2 && (
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-light-muted)' }}>
                          {addressLine2}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="contact-info-pending">Awaiting verified office address</div>
                  )}
                </div>
              </div>

              <div className="contact-info-item">
                <Clock
                  size={19}
                  style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                />
                <div>
                  <div className="contact-info-label">Consultation Schedule</div>
                  {workingHours.map((line) => (
                    <div key={line} style={{ fontSize: '0.9rem', color: 'var(--text-ivory)' }}>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-quick-actions">
              {hasPhone && (
                <a href={`tel:${phoneRaw}`} className="btn btn--outline-gold btn--sm">
                  <Phone size={15} aria-hidden="true" />
                  Call Now
                </a>
              )}
              {hasWhatsapp ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--gold btn--sm"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  WhatsApp Us
                </a>
              ) : (
                <span className="demo-pill">WhatsApp: Awaiting Number</span>
              )}
            </div>

            {(!hasPhone || !hasEmail || !hasAddress || !hasWhatsapp) && (
              <p
                style={{
                  marginTop: '1.1rem',
                  fontSize: '0.82rem',
                  lineHeight: 1.6,
                  color: 'var(--text-light-muted)',
                }}
              >
                {pendingNotice}
              </p>
            )}

            <div
              style={{
                paddingTop: '1.25rem',
                marginTop: '1.25rem',
                borderTop: '1px solid var(--border-gold)',
              }}
            >
              <div className="contact-info-label" style={{ marginBottom: '0.75rem' }}>
                Social Channels
              </div>
              <div className="footer__socials" style={{ marginTop: 0 }}>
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
          </aside>

          <ContactForm preselectedEventType={preselectedEventType} />
        </div>
      </div>
    </section>
  );
}
