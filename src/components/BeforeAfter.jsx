import React, { useRef, useState } from 'react';
import { ArrowRight, ChevronsLeftRight } from 'lucide-react';
import './BeforeAfter.css';

const RESULTS = [
  {
    id: 'acne',
    tab: 'Acne',
    treatmentName: 'Acne & Scar Care',
    beforeImg: '/images/ba-acne-before.webp',
    afterImg: '/images/ba-acne-after.webp',
    beforeAlt: 'Before: active acne breakouts and redness on the cheek',
    afterAlt: 'After: calmer, clearer skin on the cheek with reduced blemishes',
    sessions: 'Several visits, a few weeks apart',
    results: 'Often visible in 6–8 weeks',
  },
  {
    id: 'pigmentation',
    tab: 'Pigmentation',
    treatmentName: 'Pigmentation & Melasma',
    beforeImg: '/images/ba-pigmentation-before.webp',
    afterImg: '/images/ba-pigmentation-after.webp',
    beforeAlt: 'Before: uneven dark patches and melasma across the cheeks',
    afterAlt: 'After: visibly lighter, more even-toned skin across the cheeks',
    sessions: 'A staged plan over a few months',
    results: 'Gradual brightening; daily sunscreen essential',
  },
  {
    id: 'hair',
    tab: 'Hair PRP',
    treatmentName: 'Hair PRP & Restoration',
    beforeImg: '/images/ba-hair-before.webp',
    afterImg: '/images/ba-hair-after.webp',
    beforeAlt: 'Before: thinning hair and widened scalp parting',
    afterAlt: 'After: fuller hair density and reduced parting visibility',
    sessions: 'Usually 3–4 sessions, about a month apart',
    results: 'New growth takes about 3–6 months',
  },
  {
    id: 'toning',
    tab: 'Laser Toning',
    treatmentName: 'Laser Skin Toning',
    beforeImg: '/images/ba-toning-before.webp',
    afterImg: '/images/ba-toning-after.webp',
    beforeAlt: 'Before: dull skin tone with mild post-acne marks',
    afterAlt: 'After: brighter, smoother complexion with softer marks',
    sessions: 'A course of sessions, 2–4 weeks apart',
    results: 'Even tone builds over the course',
  },
  {
    id: 'tattoo',
    tab: 'Tattoo Removal',
    treatmentName: 'Laser Tattoo Removal',
    beforeImg: '/images/ba-tattoo-before.webp',
    afterImg: '/images/ba-tattoo-after.webp',
    beforeAlt: 'Before: dark geometric ink tattoo on the inner forearm',
    afterAlt: 'After: significantly faded tattoo ink on the inner forearm',
    sessions: 'Multiple sessions, 6–8 weeks apart',
    results: 'Fades step by step; depends on ink and depth',
  },
];

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const sliderRef = useRef(null);
  const active = RESULTS[activeIndex];

  const selectTab = (index) => {
    setActiveIndex(index);
    setPos(50);
  };

  const updateFromClientX = (clientX) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.round(Math.min(100, Math.max(0, next))));
  };

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const stopDrag = () => setDragging(false);

  const bookConsultation = () => {
    window.dispatchEvent(
      new CustomEvent('prefill-appointment', {
        detail: { treatment: active.treatmentName },
      }),
    );
  };

  return (
    <section className="section" id="results" aria-labelledby="ba-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="ba-title">Real care, visible progress.</h2>
          <p>A look at the kind of change our treatments aim for. Every skin and scalp responds differently.</p>
        </div>

        <div className="ba-tabs" role="group" aria-label="Treatment results">
          {RESULTS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`ba-tab ${i === activeIndex ? 'is-active' : ''}`}
              aria-pressed={i === activeIndex}
              onClick={() => selectTab(i)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className="ba-layout">
          <div
            ref={sliderRef}
            className={`ba-slider ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
          >
            <img
              className="ba-img ba-img-after"
              src={active.afterImg}
              alt={active.afterAlt}
              loading="lazy"
              width="895"
              height="1120"
              draggable="false"
            />
            <img
              className="ba-img ba-img-before"
              src={active.beforeImg}
              alt={active.beforeAlt}
              loading="lazy"
              width="895"
              height="1120"
              draggable="false"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />

            <span className="ba-badge ba-badge-before" aria-hidden="true">Before</span>
            <span className="ba-badge ba-badge-after" aria-hidden="true">After</span>

            <div className="ba-divider" style={{ left: `${pos}%` }} aria-hidden="true">
              <span className="ba-line" />
              <span className="ba-handle">
                <ChevronsLeftRight size={18} strokeWidth={2} />
              </span>
            </div>

            <input
              type="range"
              className="ba-range"
              min={0}
              max={100}
              value={pos}
              aria-label={`Before and after comparison for ${active.tab}`}
              onChange={(e) => setPos(Number(e.target.value))}
            />
          </div>

          <aside className="ba-card" aria-live="polite">
            <h3>{active.treatmentName}</h3>
            <dl className="ba-meta">
              <div>
                <dt>Typical sessions</dt>
                <dd>{active.sessions}</dd>
              </div>
              <div>
                <dt>Typical time to results</dt>
                <dd>{active.results}</dd>
              </div>
            </dl>
            <a href="#appointment-form" className="btn" onClick={bookConsultation}>
              Book a consultation <ArrowRight size={18} />
            </a>
          </aside>
        </div>

        <p className="ba-disclaimer">
          Illustrative images. Results vary from person to person and depend on your skin, hair and treatment plan. Photos of real patients are shown only with written consent.
        </p>
      </div>
    </section>
  );
}
