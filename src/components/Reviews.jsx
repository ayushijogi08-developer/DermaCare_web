import React, { useRef, useState, useEffect, useCallback } from 'react';
import { siteContent } from '../siteContent';
import { Star, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import './Reviews.css';

export default function Reviews() {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);
  useEffect(() => { measure(); window.addEventListener('resize', measure); return () => window.removeEventListener('resize', measure); }, [measure]);

  const scroll = (dir) => {
    const el = track.current;
    const card = el.querySelector('.quote');
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' });
  };

  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container reviews-grid">
        <div className="reviews-score" data-reveal>
          <h2 id="reviews-title" className="sr-only">Patient reviews</h2>
          <div className="score-num" aria-hidden="true">{siteContent.proof.rating}</div>
          <div className="stars" role="img" aria-label={`${siteContent.proof.rating} out of 5 stars`}>
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={22} fill="currentColor" strokeWidth={0} />)}
          </div>
          <p>Rated by <strong>{siteContent.proof.reviewCount} patients</strong> on Google, for unhurried consultations and honest advice.</p>
          <a className="btn btn-ghost" href={siteContent.location.mapsUrl} target="_blank" rel="noopener noreferrer">
            Read them on Google <ExternalLink size={17} />
          </a>
          <a className="btn" href={siteContent.location.reviewUrl} target="_blank" rel="noopener noreferrer">
            Write a review <Star size={17} />
          </a>
        </div>

        <div className="reviews-carousel">
          <div className="carousel-controls">
            <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Previous review"><ChevronLeft size={22} /></button>
            <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Next review"><ChevronRight size={22} /></button>
          </div>
          <ul className="quotes" ref={track} onScroll={measure} tabIndex={0} aria-label="Patient reviews">
            {siteContent.testimonials.map((t) => (
              <li key={t.id} className="quote">
                <blockquote>“{t.text}”</blockquote>
                <footer>
                  <strong>{t.name}</strong>
                  <span>{t.treatment}</span>
                  {t.placeholder && <em className="sample-tag">Sample text, replace with a real review</em>}
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
