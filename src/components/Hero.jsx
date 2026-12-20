import React, { useRef, useState } from 'react';
import { siteContent, getOpenState } from '../siteContent';
import { ArrowRight, Star } from 'lucide-react';
import './Hero.css';

const TICKS = Array.from({ length: 90 }, (_, i) => i);

function Lens() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 52, y: 40 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
    setPos({ x, y });
  };
  const key = (e) => {
    const step = 8;
    setPos((p) => ({
      x: Math.min(100, Math.max(0, p.x + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0))),
      y: Math.min(100, Math.max(0, p.y + (e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0))),
    }));
  };
  return (
    <div
      className="lens"
      ref={ref}
      onPointerMove={move}
      onKeyDown={key}
      tabIndex={0}
      role="img"
      aria-label="Skin shown under 40 times magnification, as in a dermoscopy exam. Move the pointer or use arrow keys to scan across it."
    >
      <div className="lens-glass" style={{ backgroundPosition: `${pos.x}% ${pos.y}%` }} />
      <svg className="lens-ring" viewBox="-100 -100 200 200" aria-hidden="true">
        {TICKS.map((i) => (
          <line key={i} x1="0" x2="0" y1={i % 10 === 0 ? -90 : -93} y2="-97" transform={`rotate(${i * 4})`} />
        ))}
      </svg>
      <span className="lens-cross" aria-hidden="true" />
      <span className="lens-label" aria-hidden="true">×40 · scale 1 mm</span>
    </div>
  );
}

export default function Hero() {
  const [state] = useState(() => getOpenState());

  return (
    <section className="hero" id="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className={`status ${state.open ? 'is-open' : ''}`}>
            <span className="status-dot" aria-hidden="true" />
            <span>{state.label}</span>
            {/\d/.test(state.day?.hours ?? '') && (
              <>
                <span className="status-sep" aria-hidden="true" />
                <span>{state.day.hours}</span>
              </>
            )}
          </p>

          <h1 className="hero-title">
            <span className="line"><span>Look closely first.</span></span>
            <span className="line"><span>Treat only what’s needed.</span></span>
          </h1>

          <p className="hero-sub">
            Dermatology, laser and hair care from Dr. Shruti Kale (Dabholkar) in Jatharpeth, Akola. Careful diagnosis, honest plans, no unnecessary packages.
          </p>

          <div className="hero-actions">
            <a href="#appointment-form" className="btn">Book appointment <ArrowRight size={18} /></a>
            <a href="#concerns" className="btn btn-ghost">Find your treatment</a>
          </div>

          <a className="hero-proof" href={siteContent.location.mapsUrl} target="_blank" rel="noopener noreferrer">
            <span className="stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}</span>
            <strong>{siteContent.proof.rating}</strong>
            <span>from {siteContent.proof.reviewCount} Google reviews</span>
          </a>
        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <img src="/images/hero.webp" width="900" height="1200" alt="A dermatologist in a white coat and gloves examining a magnified skin image on a tablet with a patient" fetchPriority="high" />
          </div>
          <Lens />
        </div>
      </div>
    </section>
  );
}
