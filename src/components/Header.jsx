import React, { useState, useEffect } from 'react';
import { siteContent } from '../siteContent';
import { Menu, X, Phone, MessageCircle, MapPin, CalendarCheck } from 'lucide-react';
import './Header.css';

const NAV = [
  { label: 'Find treatment', id: 'concerns' },
  { label: 'Treatments', id: 'treatments' },
  { label: 'Results', id: 'results' },
  { label: 'Conditions', id: 'conditions' },
  { label: 'Doctor', id: 'doctor' },
  { label: 'Your visit', id: 'process' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'FAQ', id: 'faq' },
];
const { contact, location } = siteContent;
const waLink = (text) => `https://wa.me/${contact.whatsappClean}?text=${encodeURIComponent(text)}`;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = [...NAV.map((n) => n.id), 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-row">
          <a href="#" className="wordmark" aria-label={`${siteContent.clinicName}, back to top`}>
            <img
              src="/images/logo.png"
              alt={`${siteContent.clinicName} — ${siteContent.clinicSubtitle}`}
              className="header-logo"
              width="92"
              height="92"
            />
          </a>

          <nav className="desktop-nav" aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            {contact.isConfigured && (
              <a href={`tel:${contact.phoneClean}`} className="header-call" aria-label="Call the clinic"><Phone size={18} /></a>
            )}
            <a href="#appointment-form" className="btn btn-header">Book appointment</a>
            <button type="button" className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer-scrim ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <aside className={`drawer on-dark ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open ? '' : undefined}>
        <div className="drawer-top">
          <img
            src="/images/logo.png"
            alt={`${siteContent.clinicName} — ${siteContent.clinicSubtitle}`}
            className="drawer-logo"
            width="52"
            height="52"
          />
          <button type="button" className="menu-toggle" onClick={close} aria-label="Close menu"><X size={24} /></button>
        </div>
        <ul className="drawer-links">
          {NAV.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={close}>{n.label}</a></li>
          ))}
          <li><a href="#contact" onClick={close}>Visit &amp; hours</a></li>
        </ul>
        <div className="drawer-foot">
          <p>{siteContent.doctor.name}<br />{location.street}, {location.city}</p>
          <a href="#appointment-form" onClick={close} className="btn btn-signal">Book appointment</a>
        </div>
      </aside>

      {/* Desktop: one quiet floating action, not a stack that covers content */}
      <a
        className="fab"
        href={contact.whatsappConfigured ? waLink('Hello Derma Care, I would like to enquire about a consultation.') : '#appointment-form'}
        {...(contact.whatsappConfigured ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-label={contact.whatsappConfigured ? 'Chat on WhatsApp' : 'Book an appointment'}
      >
        {contact.whatsappConfigured ? <MessageCircle size={24} /> : <CalendarCheck size={24} />}
        <span>{contact.whatsappConfigured ? 'WhatsApp' : 'Book'}</span>
      </a>

      {/* Mobile: sticky action bar (only shows actions that work) */}
      <nav className="sticky-bar" aria-label="Quick actions">
        {contact.isConfigured && <a href={`tel:${contact.phoneClean}`}><Phone size={19} /><span>Call</span></a>}
        {contact.whatsappConfigured && (
          <a href={waLink('Hello Derma Care, I would like to enquire about an appointment.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /><span>WhatsApp</span></a>
        )}
        <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={19} /><span>Directions</span></a>
        <a href="#appointment-form" className="is-primary"><CalendarCheck size={19} /><span>Book</span></a>
      </nav>
    </>
  );
}
