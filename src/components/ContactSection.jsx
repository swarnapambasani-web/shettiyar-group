import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ContactForm } from './ContactForm';
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';
import { Reveal } from './Reveal';

export function ContactSection({
  preselectedEventType = '',
  preselectedNote = '',
  prefillVersion = 0,
}) {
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
  const hasAnyDirectChannel = hasPhone || hasWhatsapp || hasEmail || hasAddress;

  const waHref = hasWhatsapp
    ? `https://wa.me/${whatsappRaw.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappPrefill)}`
    : null;

  return (
    <section className="section section--black section--ambient-silk" id="contact">
      <div className="container">
        <Reveal>
          <div style={{ maxWidth: '680px', marginBottom: '2.75rem' }}>
            <span className="eyebrow">Contact Us</span>
            <h2 className="section-title">Start your brief with SHETTIYAR GROUP.</h2>
            <p style={{ color: 'var(--text-light-muted)', marginTop: '0.75rem', lineHeight: 1.7 }}>
              Share your event date, guest scale, and preferred format below to initiate a tailored
              proposal.
            </p>
          </div>
        </Reveal>

        <div className="contact-layout" id="quote-form">
          <Reveal direction="left">
            <aside className="contact-card">
            <span className="eyebrow">Briefing Desk</span>
            <h3
              className="section-title"
              style={{ fontSize: '2rem', color: 'var(--color-white)', marginBottom: '0.75rem' }}
            >
              {siteConfig.brandName}
            </h3>
            <p style={{ color: 'var(--text-light-muted)', lineHeight: 1.7 }}>
              {hasAnyDirectChannel
                ? 'Connect via our confirmed channels or complete the quotation brief opposite.'
                : pendingNotice}
            </p>

            <div className="contact-info-list">
              {hasPhone && (
                <div className="contact-info-item">
                  <Phone
                    size={19}
                    style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                  />
                  <div>
                    <div className="contact-info-label">Business Phone (Click to Call)</div>
                    <a href={`tel:${phoneRaw}`} className="contact-info-link">
                      {phoneDisplay}
                    </a>
                  </div>
                </div>
              )}

              {hasEmail && (
                <div className="contact-info-item">
                  <Mail
                    size={19}
                    style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                  />
                  <div>
                    <div className="contact-info-label">Business Email</div>
                    <a href={`mailto:${email}`} className="contact-info-link">
                      {email}
                    </a>
                  </div>
                </div>
              )}

              {hasAddress && (
                <div className="contact-info-item">
                  <MapPin
                    size={19}
                    style={{ color: 'var(--color-gold-champagne)', flexShrink: 0, marginTop: '3px' }}
                  />
                  <div>
                    <div className="contact-info-label">Business Address</div>
                    {addressLine1 && <div>{addressLine1}</div>}
                    {addressLine2 && (
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-light-muted)' }}>
                        {addressLine2}
                      </div>
                    )}
                  </div>
                </div>
              )}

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

            {(hasPhone || hasWhatsapp) && (
              <div className="contact-quick-actions">
                {hasPhone && (
                  <a href={`tel:${phoneRaw}`} className="btn btn--outline-gold btn--sm">
                    <Phone size={15} aria-hidden="true" />
                    Call Now
                  </a>
                )}
                {hasWhatsapp && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--gold btn--sm"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    WhatsApp Us
                  </a>
                )}
              </div>
            )}

            {siteConfig.socials.some((soc) => Boolean(soc.href)) && (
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
                  {siteConfig.socials
                    .filter((soc) => Boolean(soc.href))
                    .map((soc) => {
                      const Icon =
                        soc.name === 'Instagram'
                          ? InstagramIcon
                          : soc.name === 'LinkedIn'
                            ? LinkedinIcon
                            : YoutubeIcon;
                      return (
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
                      );
                    })}
                </div>
              </div>
            )}
          </aside>
          </Reveal>

          <Reveal direction="right" delay={0.08}>
            <ContactForm
              preselectedEventType={preselectedEventType}
              preselectedNote={preselectedNote}
              prefillVersion={prefillVersion}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
