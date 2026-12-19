import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Info, Send } from 'lucide-react';
import { serviceClassifications, servicesData } from '../data/services';
import { siteConfig } from '../data/siteConfig';

const classifiedEventGroups = serviceClassifications.map((cls) => ({
  label: `${cls.number} · ${cls.title}`,
  options: servicesData
    .filter((s) => s.classificationId === cls.id)
    .map((s) => s.title),
}));

const eventTypeOptions = [
  ...servicesData.map((s) => s.title),
  'Other / Custom Event Enquiry',
];

const budgetRangeOptions = [
  'Under ₹2,50,000',
  '₹2,50,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  '₹10,00,000 – ₹25,00,000',
  '₹25,00,000+',
  'To Be Discussed',
];

const scopeAssistanceOptions = [
  'Concept & Venue Styling',
  'Stage & Lighting Production',
  'Audio-Visual & LED Setup',
  'Guest Hospitality & Logistics',
  'Artist / Entertainment Coordination',
  'Vendor & Timeline Management',
];

const initialForm = {
  clientName: '',
  companyName: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  eventLocation: '',
  guestCount: '',
  budgetRange: '',
  scopeTags: [],
  requirements: '',
};

function resolveEventTypeOption(value) {
  const clean = (value || '').trim();
  if (!clean) return '';
  const lower = clean.toLowerCase();

  const exact = eventTypeOptions.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;

  const partial = eventTypeOptions.find((opt) => opt.toLowerCase().includes(lower));
  if (partial) return partial;

  const byServiceMeta = servicesData.find(
    (s) =>
      s.category.toLowerCase() === lower ||
      s.galleryCategory.toLowerCase() === lower ||
      s.classificationTitle.toLowerCase() === lower
  );
  return byServiceMeta ? byServiceMeta.title : '';
}

function getTodayIsoDate() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

function formatQuoteSummaryText(data) {
  return [
    'SHETTIYAR GROUP — Event Quotation Request',
    '-----------------------------------------',
    `Client Name: ${data.clientName}`,
    `Company / Organisation: ${data.companyName || 'Not specified'}`,
    `Phone Number: ${data.phone}`,
    `Email Address: ${data.email}`,
    `Event Type: ${data.eventType}`,
    `Event Date: ${data.eventDate}`,
    `Event Location: ${data.eventLocation}`,
    `Expected Guest Count: ${data.guestCount}`,
    `Budget Range: ${data.budgetRange}`,
    `Support Areas: ${data.scopeTags.length > 0 ? data.scopeTags.join(', ') : 'Not specified'}`,
    `Requirements / Additional Details: ${data.requirements || 'Not specified'}`,
  ].join('\n');
}

export function ContactForm({
  preselectedEventType = '',
  preselectedNote = '',
  prefillVersion = 0,
}) {
  const [prevPrefillSig, setPrevPrefillSig] = useState(
    `${prefillVersion}:${preselectedEventType}:${preselectedNote}`
  );
  const [form, setForm] = useState(() => ({
    ...initialForm,
    eventType: resolveEventTypeOption(preselectedEventType),
    requirements: preselectedNote || '',
  }));
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle', // idle | submitting | delivered | validated_local | error
    data: null,
    errorMessage: '',
  });
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);
  const todayIso = getTodayIsoDate();

  const nextPrefillSig = `${prefillVersion}:${preselectedEventType}:${preselectedNote}`;
  if (nextPrefillSig !== prevPrefillSig) {
    setPrevPrefillSig(nextPrefillSig);
    const matched = resolveEventTypeOption(preselectedEventType);
    if (matched || preselectedNote) {
      setForm((prev) => ({
        ...prev,
        eventType: matched || prev.eventType,
        requirements: preselectedNote || prev.requirements,
      }));
      setSubmitState({ status: 'idle', data: null, errorMessage: '' });
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const toggleScopeTag = (tag) => {
    setForm((prev) => {
      const exists = prev.scopeTags.includes(tag);
      return {
        ...prev,
        scopeTags: exists
          ? prev.scopeTags.filter((item) => item !== tag)
          : [...prev.scopeTags, tag],
      };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.clientName.trim() || form.clientName.trim().length < 2) {
      nextErrors.clientName = 'Please enter your full name (at least 2 characters).';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (10–15 digits).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }
    if (!form.eventDate) {
      nextErrors.eventDate = 'Please select a preferred event date.';
    } else if (form.eventDate < todayIso) {
      nextErrors.eventDate = 'Please select today or an upcoming event date.';
    }
    if (!form.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please enter the event city or venue location.';
    }
    const guests = Number(form.guestCount);
    if (!form.guestCount || !Number.isFinite(guests) || guests < 1) {
      nextErrors.guestCount = 'Please enter an expected guest count of at least 1.';
    }
    if (!form.budgetRange) {
      nextErrors.budgetRange = 'Please select an estimated budget range.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = formRef.current?.querySelector(`[name="${firstErrorField}"]`);
      el?.focus();
      return;
    }

    const payload = {
      ...form,
      clientName: form.clientName.trim(),
      companyName: form.companyName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      eventLocation: form.eventLocation.trim(),
      guestCount: Number(form.guestCount),
      requirements: form.requirements.trim(),
      submittedAt: new Date().toISOString(),
    };

    if (siteConfig.quotationEndpoint) {
      setSubmitState({ status: 'submitting', data: null, errorMessage: '' });
      try {
        const res = await fetch(siteConfig.quotationEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error(`Submission returned status ${res.status}`);
        }
        setSubmitState({ status: 'delivered', data: payload, errorMessage: '' });
      } catch (err) {
        setSubmitState({
          status: 'error',
          data: null,
          errorMessage:
            err instanceof Error
              ? `Unable to transmit quotation request (${err.message}). Please try again or reach us directly.`
              : 'Unable to transmit quotation request. Please try again.',
        });
      }
      return;
    }

    // No backend endpoint connected yet: confirm client-side validation honestly without claiming email delivery.
    setSubmitState({ status: 'validated_local', data: payload, errorMessage: '' });
  };

  const handleCopySummary = async () => {
    if (!submitState.data || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formatQuoteSummaryText(submitState.data));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted browser contexts; ignore silently.
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setCopied(false);
    setSubmitState({ status: 'idle', data: null, errorMessage: '' });
  };

  if (submitState.status === 'delivered' || submitState.status === 'validated_local') {
    const data = submitState.data;
    const isDelivered = submitState.status === 'delivered';

    return (
      <div className="contact-form-panel" role="status" aria-live="polite">
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: 'var(--color-gold-champagne)',
            fontWeight: 700,
            fontSize: '0.82rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          <CheckCircle2 size={20} aria-hidden="true" />
          {isDelivered ? 'Quotation Request Submitted' : 'Quotation Brief Validated'}
        </div>

        <h3
          className="section-title"
          style={{ fontSize: '2.15rem', color: 'var(--color-white)', marginBottom: '0.85rem' }}
        >
          Thank you, {data.clientName}.
        </h3>
        <p style={{ color: 'var(--text-light-muted)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
          {isDelivered
            ? 'Your event quotation request has been saved to SHETTIYAR GROUP’s enquiry desk. Automated email forwarding can also be connected via SMTP or CRM webhook.'
            : 'All required quotation fields have been validated and formatted below. Note: the backend quotation endpoint could not be reached right now, so please copy this brief or retry.'}
        </p>

        <div className="quote-summary-box">
          <div>
            <strong>Client Name:</strong> {data.clientName}
          </div>
          {data.companyName && (
            <div>
              <strong>Company / Organisation:</strong> {data.companyName}
            </div>
          )}
          <div>
            <strong>Phone:</strong> {data.phone}
          </div>
          <div>
            <strong>Email:</strong> {data.email}
          </div>
          <div>
            <strong>Event Type:</strong> {data.eventType}
          </div>
          <div>
            <strong>Event Date:</strong> {data.eventDate}
          </div>
          <div>
            <strong>Event Location:</strong> {data.eventLocation}
          </div>
          <div>
            <strong>Expected Guest Count:</strong> {data.guestCount.toLocaleString('en-IN')}
          </div>
          <div>
            <strong>Budget Range:</strong> {data.budgetRange}
          </div>
          {data.scopeTags.length > 0 && (
            <div>
              <strong>Support Areas:</strong> {data.scopeTags.join(', ')}
            </div>
          )}
          {data.requirements && (
            <div>
              <strong>Requirements / Notes:</strong> {data.requirements}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
          <button type="button" className="btn btn--gold" onClick={handleCopySummary}>
            <Copy size={15} aria-hidden="true" />
            {copied ? 'Copied Quotation Brief' : 'Copy Quotation Brief'}
          </button>
          <button type="button" className="btn btn--outline-gold" onClick={handleReset}>
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="contact-form-panel" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-panel__header">
        <span className="eyebrow">Smart Event Quotation</span>
        <h2
          className="section-title"
          style={{ fontSize: 'clamp(1.85rem, 3vw, 2.35rem)', color: 'var(--color-white)', marginBottom: '0.5rem' }}
        >
          Request an Event Quotation
        </h2>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-light-muted)' }}>
          Share your event parameters below. Fields marked with{' '}
          <span className="form-required">*</span> are required.
        </p>
      </div>

      {submitState.status === 'error' && (
        <div className="form-alert-error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{submitState.errorMessage}</span>
        </div>
      )}

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="clientName">
            Client Name <span className="form-required">*</span>
          </label>
          <input
            id="clientName"
            name="clientName"
            type="text"
            autoComplete="name"
            className={`form-input ${errors.clientName ? 'form-input--error' : ''}`}
            placeholder="Your full name"
            value={form.clientName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.clientName)}
            aria-describedby={errors.clientName ? 'clientName-error' : undefined}
          />
          {errors.clientName && (
            <span id="clientName-error" className="form-error">
              {errors.clientName}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="companyName">
            Company Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            className="form-input"
            placeholder="Company, institution, or family name"
            value={form.companyName}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="phone">
            Phone Number <span className="form-required">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <span id="phone-error" className="form-error">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="email">
            Email Address <span className="form-required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`form-input ${errors.email ? 'form-input--error' : ''}`}
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="form-error">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="eventType">
            Event Type <span className="form-required">*</span>
          </label>
          <select
            id="eventType"
            name="eventType"
            className={`form-input ${errors.eventType ? 'form-input--error' : ''}`}
            value={form.eventType}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventType)}
            aria-describedby={errors.eventType ? 'eventType-error' : undefined}
          >
            <option value="">Select classified event type</option>
            {classifiedEventGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value="Other / Custom Event Enquiry">Other / Custom Event Enquiry</option>
          </select>
          {errors.eventType && (
            <span id="eventType-error" className="form-error">
              {errors.eventType}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="eventDate">
            Event Date <span className="form-required">*</span>
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            min={todayIso}
            className={`form-input ${errors.eventDate ? 'form-input--error' : ''}`}
            value={form.eventDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={errors.eventDate ? 'eventDate-error' : undefined}
          />
          {errors.eventDate && (
            <span id="eventDate-error" className="form-error">
              {errors.eventDate}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="eventLocation">
            Event Location <span className="form-required">*</span>
          </label>
          <input
            id="eventLocation"
            name="eventLocation"
            type="text"
            className={`form-input ${errors.eventLocation ? 'form-input--error' : ''}`}
            placeholder="City or preferred venue"
            value={form.eventLocation}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventLocation)}
            aria-describedby={errors.eventLocation ? 'eventLocation-error' : undefined}
          />
          {errors.eventLocation && (
            <span id="eventLocation-error" className="form-error">
              {errors.eventLocation}
            </span>
          )}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="guestCount">
            Expected Guest Count <span className="form-required">*</span>
          </label>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min="1"
            step="1"
            className={`form-input ${errors.guestCount ? 'form-input--error' : ''}`}
            placeholder="e.g., 250"
            value={form.guestCount}
            onChange={handleChange}
            aria-invalid={Boolean(errors.guestCount)}
            aria-describedby={errors.guestCount ? 'guestCount-error' : undefined}
          />
          {errors.guestCount && (
            <span id="guestCount-error" className="form-error">
              {errors.guestCount}
            </span>
          )}
        </div>

        <div className="form-field form-field--full">
          <label className="form-label" htmlFor="budgetRange">
            Budget Range <span className="form-required">*</span>
          </label>
          <select
            id="budgetRange"
            name="budgetRange"
            className={`form-input ${errors.budgetRange ? 'form-input--error' : ''}`}
            value={form.budgetRange}
            onChange={handleChange}
            aria-invalid={Boolean(errors.budgetRange)}
            aria-describedby={errors.budgetRange ? 'budgetRange-error' : undefined}
          >
            <option value="">Select estimated budget range</option>
            {budgetRangeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.budgetRange && (
            <span id="budgetRange-error" className="form-error">
              {errors.budgetRange}
            </span>
          )}
        </div>

        <div className="form-field form-field--full">
          <span className="form-label">Support Areas Required (Optional)</span>
          <div className="scope-chip-group" role="group" aria-label="Optional event support areas">
            {scopeAssistanceOptions.map((tag) => {
              const selected = form.scopeTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selected}
                  className={`scope-chip ${selected ? 'scope-chip--active' : ''}`}
                  onClick={() => toggleScopeTag(tag)}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="form-field form-field--full">
          <label className="form-label" htmlFor="requirements">
            Event Requirements / Additional Details
          </label>
          <textarea
            id="requirements"
            name="requirements"
            rows={4}
            className="form-input"
            placeholder="Share your venue status, stage or AV expectations, schedule, hospitality needs, or special notes..."
            value={form.requirements}
            onChange={handleChange}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: '1.25rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.6rem',
          fontSize: '0.82rem',
          color: 'var(--text-light-muted)',
        }}
      >
        <Info size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--color-gold-champagne)' }} />
        <span>
          {siteConfig.quotationEndpoint
            ? 'Your quotation brief will be transmitted securely to SHETTIYAR GROUP.'
            : 'Form validation is active. Automated email/CRM delivery requires configuring a backend endpoint (VITE_QUOTE_ENDPOINT).'}
        </span>
      </div>

      <div style={{ marginTop: '1.75rem' }}>
        <button
          type="submit"
          className="btn btn--gold"
          disabled={submitState.status === 'submitting'}
        >
          {submitState.status === 'submitting' ? 'Submitting Request...' : 'Request Quotation'}
          <Send size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
