import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { journeyData } from '../data/journey';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

/**
 * Animated numeric counter that smoothly counts up when visible.
 */
function AnimatedCounter({ value, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  const isNumeric = typeof value === 'number' && Number.isFinite(value);

  useEffect(() => {
    if (!isNumeric || !inView || prefersReduced) return undefined;

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isNumeric, inView, prefersReduced, value]);

  if (!isNumeric) {
    return <span ref={ref}>—</span>;
  }

  const shownValue = prefersReduced ? value : displayValue;
  const formatted =
    decimals > 0
      ? shownValue.toLocaleString('en-IN', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(shownValue).toLocaleString('en-IN');

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function JourneyInNumbers({ tone = 'black' }) {
  const {
    sectionTitle,
    eyebrow,
    heading,
    subtitle,
    footnote,
    totalRevenueLakhs,
    projectsCompleted,
    periodYears,
    periodRange,
    revenueGrowthPct,
  } = journeyData;

  const sectionClass = tone === 'charcoal' ? 'section--charcoal' : 'section--black';

  return (
    <section className={`section ${sectionClass} section--ambient-silk`} id="our-journey">
      <div className="container">
        <Reveal>
          <div className="journey-header">
            <div>
              <span className="eyebrow">{sectionTitle}</span>
              <h2 className="section-title">{heading}</h2>
              <p className="journey-subtitle">
                {eyebrow} · {subtitle}
              </p>
            </div>
            <div className="journey-header__actions">
              <button
                type="button"
                className="btn btn--outline-gold btn--sm"
                onClick={() => scrollToSection('how-we-work')}
              >
                See How We Deliver
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--gold btn--sm"
                onClick={() => scrollToSection('gallery')}
              >
                View Delivered Floors
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="journey-kpis">
          <Reveal delay={0.04} direction="scale">
            <div className="journey-kpi-card" style={{ height: '100%' }}>
              <span className="journey-kpi__label">Total Revenue</span>
              <div className="journey-kpi__value">
                <AnimatedCounter value={totalRevenueLakhs} prefix="₹" suffix=" L" />
              </div>
              <span className="journey-kpi__note">{periodRange}</span>
            </div>
          </Reveal>

          <Reveal delay={0.12} direction="scale">
            <div className="journey-kpi-card" style={{ height: '100%' }}>
              <span className="journey-kpi__label">Projects Completed</span>
              <div className="journey-kpi__value">
                <AnimatedCounter value={projectsCompleted} />
              </div>
              <span className="journey-kpi__note">Five-year total across all practices</span>
            </div>
          </Reveal>

          <Reveal delay={0.2} direction="scale">
            <div className="journey-kpi-card" style={{ height: '100%' }}>
              <span className="journey-kpi__label">Period</span>
              <div className="journey-kpi__value">
                <AnimatedCounter value={periodYears} suffix=" Years" />
              </div>
              <span className="journey-kpi__note">{periodRange}</span>
            </div>
          </Reveal>

          <Reveal delay={0.28} direction="scale">
            <div className="journey-kpi-card" style={{ height: '100%' }}>
              <span className="journey-kpi__label">Revenue Growth</span>
              <div className="journey-kpi__value">
                <AnimatedCounter value={revenueGrowthPct} suffix="%" decimals={1} />
              </div>
              <span className="journey-kpi__note">Five-year trajectory</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="journey-bridge-bar">
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--text-light-muted)',
              }}
            >
              {footnote}
            </p>
            <button
              type="button"
              className="inline-link-btn"
              onClick={() => scrollToSection('quote-form')}
            >
              <span>Make your event our next milestone</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
