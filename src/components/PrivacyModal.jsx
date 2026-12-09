import { useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const policyItems = [
  {
    title: '1. Information Collected',
    body: 'We collect contact and event brief details voluntarily submitted via our quotation form, including client name, company name, phone number, email address, event type, date, location, expected guest count, budget range, and requirements.',
  },
  {
    title: '2. Purpose of Use',
    body: 'Submitted details are used solely to review event feasibility, prepare tailored quotations, and communicate regarding requested SHETTIYAR GROUP services.',
  },
  {
    title: '3. Data Protection & Retention',
    body: 'Client briefs and uploaded media assets are stored with access controls and are not shared with third-party advertisers.',
  },
  {
    title: '4. Contact & Rights',
    body: `Visitors may request access to, correction of, or deletion of submitted contact records held by ${siteConfig.brandName}.`,
  },
];

export function PrivacyModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Privacy Policy"
      onClick={onClose}
    >
      <div className="event-modal" style={{ maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="event-modal__close"
          aria-label="Close privacy policy"
          onClick={onClose}
        >
          <X size={19} />
        </button>

        <div className="event-modal__body">
          <span className="eyebrow">SHETTIYAR GROUP · Legal</span>
          <h2 className="section-title" style={{ color: 'var(--color-white)', marginBottom: '1.25rem' }}>
            Privacy Policy
          </h2>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {policyItems.map((sec) => (
              <div
                key={sec.title}
                style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-gold)' }}
              >
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-gold-champagne)', marginBottom: '0.4rem' }}>
                  {sec.title}
                </h3>
                <p style={{ color: 'var(--text-light-muted)', lineHeight: 1.7 }}>{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
