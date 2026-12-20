import React, { useState, useEffect } from 'react';
import { siteContent } from '../siteContent';
import { ArrowRight } from 'lucide-react';
import Ruler from './Ruler';
import './ConcernSelector.css';

const CONCERN_INFO = {
  acne: { causes: 'Hormonal changes, excess oil, clogged pores, stress or an unsuitable skincare routine.', check: 'Skin-type and breakout-pattern assessment, plus a review of your routine and medicines.' },
  pigmentation: { causes: 'Sun exposure, hormones, old acne marks and certain medicines.', check: 'Examination of the pattern and depth of pigment, with sun-protection and hormonal history.' },
  'hair-fall': { causes: 'Low iron or vitamin D, thyroid or hormonal changes, stress or a recent illness.', check: 'Trichoscopy of the scalp and roots, and a review of blood tests.' },
  'laser-glow': { causes: 'Dead-cell build-up, dehydration, sun damage and clogged pores.', check: 'Assessment of your skin type, sensitivity and current products.' },
  tattoo: { causes: 'The ink depth, colour and age of the tattoo decide how it responds.', check: 'Review of tattoo size, colours, location and your skin tone.' },
  'unwanted-hair': { causes: 'Genetics, hormonal conditions such as PCOS, and some medicines.', check: 'Review of hair thickness, growth pattern and hormonal history.' },
};

export default function ConcernSelector() {
  const concerns = siteContent.concerns;
  const [activeId, setActiveId] = useState(concerns[0].id);

  // Desktop: scrolling through the pinned section opens each panel in turn
  useEffect(() => {
    const section = document.getElementById('concerns');
    const desktop = window.matchMedia('(min-width: 900px)');
    let last = -1;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!desktop.matches) return;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const idx = Math.min(concerns.length - 1, Math.floor(p * concerns.length));
      if (idx !== last) { last = idx; setActiveId(concerns[idx].id); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [concerns]);

  const book = (c) => window.dispatchEvent(new CustomEvent('prefill-appointment', { detail: { treatment: c.recommendedTreatment } }));
  const showTreatment = (c) => window.dispatchEvent(new CustomEvent('select-treatment', { detail: { id: c.treatmentId } }));

  return (
    <section className="section concerns" id="concerns" aria-labelledby="concerns-title">
      <div className="container">
        <div className="section-head concerns-head" data-reveal>
          <h2 id="concerns-title">What’s bothering your skin or hair?</h2>
          <p>Choose the closest match. You’ll see the treatment Dr. Shruti usually starts with, how long a session takes and what to expect.</p>
        </div>

        <div className="panels" role="list">
          {concerns.map((c) => {
            const isActive = c.id === activeId;
            return (
              <article key={c.id} role="listitem" className={`panel ${isActive ? 'is-active' : ''}`}>
                <img src={c.image} alt={c.alt} loading="lazy" width="800" height="600" />
                <div className="panel-shade" />
                <button
                  type="button"
                  className="panel-trigger"
                  onClick={() => setActiveId(c.id)}
                  onFocus={() => setActiveId(c.id)}
                  aria-expanded={isActive}
                  aria-controls={`panel-body-${c.id}`}
                >
                  <span className="panel-name">{c.name}</span>
                  <span className="sr-only">{isActive ? ' (selected)' : ''}</span>
                </button>

                <div className="panel-body" id={`panel-body-${c.id}`} hidden={!isActive}>
                  <p className="panel-sub">{c.subtitle}</p>
                  <h3>Why it happens</h3>
                  <p className="panel-text"><strong>Common causes:</strong> {CONCERN_INFO[c.id].causes}</p>
                  <p className="panel-text"><strong>How we check:</strong> {CONCERN_INFO[c.id].check}</p>
                  <div className="panel-ruler"><Ruler duration={c.duration} /></div>
                  <div className="panel-actions">
                    <a href="#appointment-form" className="btn btn-signal" onClick={() => book(c)}>
                      Book a consultation <ArrowRight size={17} />
                    </a>
                    <a href="#treatments" className="text-link" onClick={() => showTreatment(c)}>About this treatment</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
