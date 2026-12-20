import React from 'react';
import { siteContent } from '../siteContent';
import './Doctor.css';

const { doctor, principles } = siteContent;
const initials = doctor.name.replace(/\(.*?\)/g, '').replace(/^Dr\.?\s*/i, '').split(/\s+/).filter(Boolean).map((w) => w[0]).join('');

export default function Doctor() {
  return (
    <section className="section doctor" id="doctor" aria-labelledby="doctor-title">
      <div className="container doctor-grid">
        <div className="doctor-card" data-reveal>
          {doctor.image ? (
            <img src={doctor.image} alt={`Portrait of ${doctor.name}`} loading="lazy" />
          ) : (
            <>
              <span className="doctor-initials" aria-hidden="true">{initials}</span>
              <div className="doctor-card-foot">
                <strong>{doctor.name}</strong>
                <span>{doctor.title}</span>
              </div>
            </>
          )}
        </div>

        <div className="doctor-copy">
          <h2 id="doctor-title">{doctor.name.replace(/\s*\(.*\)/, '')}</h2>
          <p className="doctor-role">
            {doctor.title}
            {doctor.hasCredentials && <> · {doctor.qualifications}</>}
            {doctor.hasRegistration && <> · {doctor.registrationNumber}</>}
          </p>
          {doctor.bio.map((p, i) => <p key={i} className="doctor-bio">{p}</p>)}
          <blockquote className="doctor-quote">{doctor.philosophy}</blockquote>
        </div>

        <div className="principles" data-reveal>
          <h3>How care works here</h3>
          <ul>
            {principles.map((p) => (
              <li key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
