import { howWeWorkStages } from '../data/about';
import { Reveal } from './Reveal';

export function HowWeWork({ tone = 'charcoal' }) {
  const sectionClass =
    tone === 'black' ? 'section--black' : tone === 'ivory' ? 'section--ivory' : 'section--charcoal';
  const isIvory = tone === 'ivory';

  return (
    <section className={`section ${sectionClass}`} id="how-we-work">
      <div className="container">
        <Reveal>
          <div className="how-we-work__header">
            <span className={`eyebrow ${isIvory ? 'eyebrow--dark' : ''}`}>Delivery Rhythm</span>
            <h2 className="section-title">How We Work</h2>
            <p className="how-we-work__subtitle">
              Four clear checkpoints from initial briefing to post-show wrap—keeping budgets,
              stagecraft, and on-site accountability transparent at every turn.
            </p>
          </div>
        </Reveal>

        <div className="process-timeline">
          {howWeWorkStages.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.1} direction="scale">
              <article className="process-stage">
                <div className="process-stage__top">
                  <span className="process-stage__num">{item.num}</span>
                  <span className="process-stage__badge">{item.stage}</span>
                </div>
                <h3 className="process-stage__title">{item.title}</h3>
                <p className="process-stage__desc">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
