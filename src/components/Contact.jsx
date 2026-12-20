import React, { useState, useEffect, useMemo } from 'react';
import { siteContent, getOpenState } from '../siteContent';
import { MapPin, Phone, MessageCircle, CreditCard, ExternalLink, Check, Copy } from 'lucide-react';
import './Contact.css';

const { contact, location, hours } = siteContent;
const GENERAL = 'General dermatology consultation';
const BASE_OPTIONS = [GENERAL, ...siteContent.treatmentGroups.flatMap((g) => g.treatments.map((t) => t.name)), 'Laser hair reduction consultation'];
const DAYS = hours.filter((h) => h.isOpen);

const normalisePhone = (v) => v.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
const validate = (d) => {
  const e = {};
  if (!d.name.trim()) e.name = 'Enter your full name.';
  if (!/^[6-9]\d{9}$/.test(normalisePhone(d.phone))) e.phone = 'Enter a 10-digit Indian mobile number, for example 98765 43210.';
  return e;
};

export default function Contact() {
  const open = useMemo(() => getOpenState(), []);
  const today = open.day?.dayIndex;
  const [data, setData] = useState({ name: '', phone: '', treatment: GENERAL, day: DAYS[0].day, message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const options = BASE_OPTIONS.includes(data.treatment) ? BASE_OPTIONS : [...BASE_OPTIONS, data.treatment];

  useEffect(() => {
    const onPrefill = (e) => { if (e.detail?.treatment) { setData((d) => ({ ...d, treatment: e.detail.treatment })); setSent(false); } };
    window.addEventListener('prefill-appointment', onPrefill);
    return () => window.removeEventListener('prefill-appointment', onPrefill);
  }, []);

  const set = (e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
  };

  const summary = () =>
    `Hello Derma Care, I would like to request an appointment.\nName: ${data.name.trim()}\nMobile: ${normalisePhone(data.phone)}\nFor: ${data.treatment}\nPreferred day: ${data.day}\nNotes: ${data.message.trim() || 'None'}`;

  const submit = (e) => {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) { document.getElementById(Object.keys(found)[0] === 'name' ? 'f-name' : 'f-phone')?.focus(); return; }
    setSent(true);
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(summary()); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* clipboard unavailable */ }
  };

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <div data-reveal>
            <h2 id="contact-title">Visit Derma Care.</h2>
            <p className="contact-lead">Opposite Korde Hospital in Jatharpeth, Akola. Digital payments accepted.</p>
          </div>

          <div className="hours" data-reveal>
            <p className={`hours-now ${open.open ? 'is-open' : ''}`}><span aria-hidden="true" />{open.label}</p>
            <ul>
              {hours.map((h) => (
                <li key={h.day} className={h.dayIndex === today ? 'is-today' : ''}>
                  <span>{h.day}{h.dayIndex === today && <em>Today</em>}</span>
                  <span className={h.isOpen ? '' : 'is-closed'}>{h.hours}</span>
                </li>
              ))}
            </ul>
            <p className="hours-note">{contact.appointmentsNote}</p>
          </div>

          <ul className="details" data-reveal>
            <li><MapPin size={20} /><div><strong>{location.fullAddress}</strong><a href={location.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-link">Open in Google Maps <ExternalLink size={14} /></a></div></li>
            {contact.isConfigured && <li><Phone size={20} /><div><a href={`tel:${contact.phoneClean}`}><strong>{contact.phone}</strong></a><span>Calls answered during consultation hours</span></div></li>}
            {contact.whatsappConfigured && <li><MessageCircle size={20} /><div><a href={`https://wa.me/${contact.whatsappClean}`} target="_blank" rel="noopener noreferrer"><strong>{contact.whatsapp}</strong></a><span>WhatsApp for appointment queries</span></div></li>}
            <li><CreditCard size={20} /><div><span>{contact.paymentsNote}</span></div></li>
          </ul>
        </div>

        <div className="contact-action">
          <div className="form-card" id="appointment-form">
            <h3>Request an appointment</h3>
            {sent ? (
              <div className="sent" role="status">
                <span className="sent-icon"><Check size={26} /></span>
                <h4>Your request is ready.</h4>
                <p>Send it to the clinic desk to confirm a slot for <strong>{data.treatment}</strong> on <strong>{data.day}</strong>.</p>
                <pre className="sent-summary">{summary()}</pre>
                <div className="sent-actions">
                  {contact.whatsappConfigured && (
                    <a className="btn" href={`https://wa.me/${contact.whatsappClean}?text=${encodeURIComponent(summary())}`} target="_blank" rel="noopener noreferrer">Send on WhatsApp <ExternalLink size={16} /></a>
                  )}
                  <button type="button" className={`btn ${contact.whatsappConfigured ? 'btn-ghost' : ''}`} onClick={copy}>
                    {copied ? <><Check size={17} /> Copied</> : <><Copy size={17} /> Copy request</>}
                  </button>
                  <button type="button" className="text-link" onClick={() => setSent(false)}>Edit details</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="f-name">Full name</label>
                  <input id="f-name" name="name" value={data.name} onChange={set} autoComplete="name" placeholder="Ramesh Deshmukh" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                  {errors.name && <p className="err" id="e-name" role="alert">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="f-phone">Mobile number</label>
                  <input id="f-phone" name="phone" type="tel" inputMode="tel" value={data.phone} onChange={set} autoComplete="tel" placeholder="98765 43210" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} />
                  {errors.phone && <p className="err" id="e-phone" role="alert">{errors.phone}</p>}
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="f-treatment">Concern or treatment</label>
                    <select id="f-treatment" name="treatment" value={data.treatment} onChange={set}>{options.map((o) => <option key={o}>{o}</option>)}</select>
                  </div>
                  <div className="field">
                    <label htmlFor="f-day">Preferred day</label>
                    <select id="f-day" name="day" value={data.day} onChange={set}>
                      {DAYS.map((d) => <option key={d.day} value={d.day}>{d.day}, {/\d/.test(d.hours) ? d.hours : 'by appointment'}</option>)}
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-msg">Anything we should know? <span>Optional</span></label>
                  <textarea id="f-msg" name="message" rows={3} value={data.message} onChange={set} placeholder="Symptoms, how long you’ve had them, treatments tried" />
                </div>
                <button type="submit" className="btn btn-submit">Prepare my request</button>
                <p className="privacy">Your details are used only to arrange your appointment.</p>
              </form>
            )}
          </div>

          <div className="map">
            <iframe title="Derma Care Clinic on Google Maps" src={location.embedMapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </div>
    </section>
  );
}
