import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { howWeWorkStages } from '../data/about';
import { scrollToSection } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function HowWeWork({ tone = 'charcoal' }) {
  const prefersReduced = useReducedMotion();
  const sectionClass =
    tone === 'black' ? 'section--black' : tone === 'ivory' ? 'section--ivory' : 'section--charcoal';
  const isIvory = tone === 'ivory';

  return (
    <section className={`section ${sectionClass}`} id="how-we-work">
      <div className="container">
        <Reveal>
          <div className="how-we-work__header-row">
            <div className="how-we-work__header" style={{ marginBottom: 0 }}>
              <span className={`eyebrow ${isIvory ? 'eyebrow--dark' : ''}`}>Delivery Rhythm</span>
              <h2 className="section-title">How We Work</h2>
              <p className="how-we-work__subtitle">
                Four connected checkpoints from initial briefing to post-show wrap—linking every
                service classification to transparent budgets, stagecraft, and on-site accountability.
              </p>
            </div>
            <button
              type="button"
              className={`btn ${isIvory ? 'btn--dark' : 'btn--gold'} btn--sm`}
              onClick={() => scrollToSection('quote-form')}
            >
              Start Stage 01 Brief
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div className="process-timeline-wrap">
          {!prefersReduced && (
            <motion.div
              className="process-flow-track"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            />
          )}

          <div className="process-timeline">
            {howWeWorkStages.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.11} direction="scale">
                <article className="process-stage">
                  <div className="process-stage__top">
                    <span className="process-stage__num">{item.num}</span>
                    <span className="process-stage__badge">{item.stage}</span>
                  </div>
                  <h3 className="process-stage__title">{item.title}</h3>
                  <p className="process-stage__desc">{item.desc}</p>

                  {idx === 0 && (
                    <button
                      type="button"
                      className="inline-link-btn process-stage__link"
                      onClick={() => scrollToSection('quote-form')}
                    >
                      <span>Share your brief now</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  )}
                  {idx === howWeWorkStages.length - 1 && (
                    <button
                      type="button"
                      className="inline-link-btn process-stage__link"
                      onClick={() => scrollToSection('gallery')}
                    >
                      <span>See delivered events</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
