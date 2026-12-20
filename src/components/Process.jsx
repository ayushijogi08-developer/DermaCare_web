import React from 'react';
import { siteContent } from '../siteContent';
import { ArrowRight } from 'lucide-react';
import './Process.css';

export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container process-grid">
        <div className="process-intro" data-reveal>
          <h2 id="process-title">What a visit looks like.</h2>
          <p>Four steps, in this order, with no pressure to start anything on day one.</p>
          <a href="#appointment-form" className="btn">Book your first visit <ArrowRight size={18} /></a>
        </div>

        <ol className="steps">
          {siteContent.processTimeline.map((s, i) => (
            <li key={s.step} className="step" data-reveal>
              <figure className="step-photo drift">
                <img src={s.image} alt={s.alt} loading="lazy" width="800" height="533" />
              </figure>
              <div className="step-text">
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
