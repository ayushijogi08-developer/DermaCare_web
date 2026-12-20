import React, { useEffect } from 'react';
import { siteContent } from '../siteContent';
import { ArrowUpRight, Clock } from 'lucide-react';
import './Treatments.css';

const groups = siteContent.treatmentGroups;
const flat = groups.flatMap((g) => g.treatments.map((t) => ({ g: g.slug, id: t.id, name: t.name })));
const PHOTO_ALT = {
  acne: 'A woman with a few blemishes on her cheek holding up a skincare bottle',
  pigmentation: 'Close-up of a face with freckles and uneven pigmentation',
  'hydra-facial': 'A patient with a headband lying back while a practitioner applies a serum to the face',
  'hair-prp': 'A dropper applying a treatment serum to the parting of a scalp',
  'hair-fall': 'A woman with thick curly hair looking over her shoulder',
  'laser-toning': 'A practitioner in protective eyewear using a laser handpiece on a patient’s cheek',
  'tattoo-removal': 'A practitioner in gloves guiding a laser handpiece over a tattoo',
};
// Phototype strip shown on the laser tab (Fitzpatrick III–V, typical for Indian skin)
const PHOTOTYPES = [{ t: 'III', c: '#D9AE86' }, { t: 'IV', c: '#B98458' }, { t: 'V', c: '#8A5A3A' }];

const TX_INFO = {
  acne: { sessions: 'Several visits, a few weeks apart', results: 'Gradual, often visible in 6–8 weeks', downtime: 'Little or none; mild dryness possible' },
  pigmentation: { sessions: 'A staged plan over a few months', results: 'Gradual; daily sun protection is essential', downtime: 'Minimal; mild peeling possible' },
  'hydra-facial': { sessions: 'One session, or monthly for upkeep', results: 'Instant freshness that builds with repeats', downtime: 'None' },
  'hair-prp': { sessions: 'Usually 3–4 sessions, about a month apart', results: 'New growth takes about 3–6 months', downtime: 'Minimal; mild scalp tenderness' },
  'hair-fall': { sessions: 'Review visits every few weeks', results: 'Shedding often settles in 2–3 months', downtime: 'None' },
  'laser-toning': { sessions: 'A course of sessions, 2–4 weeks apart', results: 'Brighter, smoother skin builds over the course', downtime: 'Virtually none' },
  'tattoo-removal': { sessions: 'Multiple sessions, 6–8 weeks apart', results: 'Fades step by step; depends on ink and depth', downtime: 'Mild redness or scabbing for a few days' },
};

export default function Treatments() {
  // Links elsewhere on the page ("About this treatment", footer) open a specific treatment
  useEffect(() => {
    const onSelect = (e) => {
      const i = flat.findIndex((f) => f.id === e.detail.id);
      if (i >= 0) setTimeout(() => document.getElementById(`tx-card-${flat[i].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
    };
    window.addEventListener('select-treatment', onSelect);
    return () => window.removeEventListener('select-treatment', onSelect);
  }, []);

  const enquire = (t) => window.dispatchEvent(new CustomEvent('prefill-appointment', { detail: { treatment: t.name } }));

  return (
    <section className="section on-dark treatments" id="treatments" aria-labelledby="tx-title">
      <div className="container">
        <div className="section-head tx-head" data-reveal>
          <h2 id="tx-title">Evidence-guided treatments.</h2>
          <p>Every treatment begins with a private medical evaluation. Here is what each one involves and how long a session usually takes.</p>
        </div>

        {groups.map((g, gi) => (
          <div className="tx2-group" key={g.slug}>
            <div className="tx2-group-head">
              <span className="tx2-num">0{gi + 1}</span>
              <div>
                <h3>{g.category}</h3>
                <p>{g.description}</p>
              </div>
            </div>
            {g.slug === 'laser' && (
              <div className="phototypes tx2-pt">
                <div className="swatches" aria-hidden="true">
                  {PHOTOTYPES.map((p) => <span key={p.t} style={{ background: p.c }}>{p.t}</span>)}
                </div>
                <p>Settings are matched to Indian skin phototypes (Fitzpatrick III–V).</p>
              </div>
            )}
            <div className="tx2-grid">
              {g.treatments.map((t) => (
                <article className="tx2-card" id={`tx-card-${t.id}`} key={t.id}>
                  <div className="tx2-media">
                    <img src={t.image} alt={PHOTO_ALT[t.id]} loading="lazy" width="800" height="600" />
                    <span className="tx2-time"><Clock size={14} aria-hidden="true" /> {t.duration}</span>
                  </div>
                  <div className="tx2-body">
                    <h4>{t.name}</h4>
                    <p className="tx2-desc">{t.description}</p>
                    <p className="tx2-detail">{t.details}</p>
                    <ul className="tx2-facts">
                      <li><b>Sessions</b><span>{TX_INFO[t.id].sessions}</span></li>
                      <li><b>Results</b><span>{TX_INFO[t.id].results}</span></li>
                      <li><b>Downtime</b><span>{TX_INFO[t.id].downtime}</span></li>
                    </ul>
                    <a href="#appointment-form" className="btn btn-signal" onClick={() => enquire(t)}>
                      Enquire about this <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
