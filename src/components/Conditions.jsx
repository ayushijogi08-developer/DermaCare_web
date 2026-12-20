import React, { useState } from 'react';
import { siteContent } from '../siteContent';
import { conditions, procedures } from '../data/careData';
import { MessageCircle, ChevronDown, Droplets, Syringe, Layers, Sparkles, Waves, Zap, Scissors, Activity } from 'lucide-react';
import './Conditions.css';

const ICONS = { Droplets, Syringe, Layers, Sparkles, Waves, Zap, Scissors, Activity };
const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'skin', label: 'Skin' },
  { id: 'hair', label: 'Hair' },
  { id: 'nails', label: 'Nails' },
];

const { contact } = siteContent;

// Opens WhatsApp with the topic filled in. Falls back to the booking form if no number is set.
function enquiryProps(topic) {
  if (!contact.whatsappConfigured) return { href: '#appointment-form' };
  const text = `Hello Derma Care, I would like to know more about: ${topic}`;
  return {
    href: `https://wa.me/${contact.whatsappClean}?text=${encodeURIComponent(text)}`,
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}

export default function Conditions() {
  const [filter, setFilter] = useState('all');
  const shown = conditions.filter((c) => filter === 'all' || c.group === filter);

  return (
    <section className="section cond" id="conditions" aria-labelledby="cond-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="cond-title">Conditions we treat.</h2>
          <p>Skin, hair and nail problems explained in plain words: what causes them, what to look for, and when to see a doctor.</p>
        </div>

        <div className="cond-tabs" role="group" aria-label="Filter conditions">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className={`cond-tab ${filter === f.id ? 'is-active' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="cond-grid">
          {shown.map((c) => (
            <details className="cond-card" key={c.id}>
              <summary>
                <span className="cond-name">{c.name}</span>
                <span className="cond-sum">{c.summary}</span>
                <span className="cond-more">Causes &amp; symptoms <ChevronDown size={16} aria-hidden="true" /></span>
              </summary>
              <div className="cond-body">
                <h4>Common causes</h4>
                <ul>{c.causes.map((x) => <li key={x}>{x}</li>)}</ul>
                <h4>What you may notice</h4>
                <ul>{c.symptoms.map((x) => <li key={x}>{x}</li>)}</ul>
                {c.seeDoctor && <p className="cond-see"><strong>See a doctor:</strong> {c.seeDoctor}</p>}
                {c.help && <p className="cond-help"><strong>At the clinic:</strong> {c.help}</p>}
                <a className="btn btn-signal cond-btn" {...enquiryProps(c.name)}>
                  <MessageCircle size={17} aria-hidden="true" /> Enquire on WhatsApp
                </a>
              </div>
            </details>
          ))}
        </div>

        <div className="cond-subhead" data-reveal>
          <h3>Procedures &amp; lasers</h3>
          <p>Treatments done at the clinic after a consultation.</p>
        </div>

        <div className="proc-grid">
          {procedures.map((p) => {
            const Icon = ICONS[p.icon] || Sparkles;
            return (
              <article className="proc-card" key={p.id}>
                <span className="proc-icon" aria-hidden="true"><Icon size={22} /></span>
                <h4>{p.name}</h4>
                <p>{p.text}</p>
                <a className="text-link" {...enquiryProps(p.name)}>Enquire <MessageCircle size={15} aria-hidden="true" /></a>
              </article>
            );
          })}
        </div>

        <p className="cond-note">
          This information is general and is not a diagnosis. Please visit the clinic for an examination.
          {contact.consultationFee ? ` Consultation fee: ${contact.consultationFee}.` : ''}
        </p>
      </div>
    </section>
  );
}
