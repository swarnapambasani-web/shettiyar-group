import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { scrollToSection, siteConfig } from '../data/siteConfig';

export function FloatingWhatsApp() {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const { whatsappRaw, whatsappPrefill } = siteConfig.contact;
  const hasWhatsapp = Boolean(whatsappRaw);

  if (hasWhatsapp) {
    const cleanDigits = whatsappRaw.replace(/\D/g, '');
    const waHref = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(whatsappPrefill)}`;

    return (
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp with SHETTIYAR GROUP"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span className="floating-wa__label">WhatsApp</span>
      </a>
    );
  }

  return (
    <div className="floating-wa-wrap">
      {popoverOpen && (
        <div
          className="floating-wa__popover"
          role="dialog"
          aria-label="WhatsApp Status"
        >
          <div className="floating-wa__popover-head">
            <span>WhatsApp Enquiry</span>
            <button
              type="button"
              className="floating-wa__close"
              aria-label="Close WhatsApp notice"
              onClick={() => setPopoverOpen(false)}
            >
              <X size={15} />
            </button>
          </div>
          <p className="floating-wa__popover-text">
            Official business WhatsApp number is awaiting confirmation from SHETTIYAR GROUP. Please
            use the Event Quotation Form in the meantime.
          </p>
          <a
            href="#quote-form"
            className="btn btn--gold btn--sm"
            onClick={(e) => {
              e.preventDefault();
              setPopoverOpen(false);
              scrollToSection('quote-form');
            }}
          >
            Request Quotation
          </a>
        </div>
      )}

      <button
        type="button"
        className="floating-wa"
        aria-label="WhatsApp enquiry information"
        aria-expanded={popoverOpen}
        onClick={() => setPopoverOpen((prev) => !prev)}
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span className="floating-wa__label">WhatsApp</span>
      </button>
    </div>
  );
}
