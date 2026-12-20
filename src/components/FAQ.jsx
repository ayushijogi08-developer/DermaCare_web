import React, { useState } from 'react';
import { siteContent } from '../siteContent';
import { Plus } from 'lucide-react';
import './FAQ.css';

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro" data-reveal>
          <h2 id="faq-title">Questions patients ask first.</h2>
          <p>Can’t find yours? Mention it in the appointment form and Dr. Shruti will cover it in your consultation.</p>
          <a href="#appointment-form" className="text-link">Ask in the form</a>
        </div>
        <ul className="faq-list">
          {siteContent.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={isOpen ? 'is-open' : ''}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{f.q}</span>
                    <Plus size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
