import React from 'react';
import { siteContent } from '../siteContent';
import { ArrowUpRight, ShieldAlert } from 'lucide-react';
import './Footer.css';

const { location } = siteContent;
const YEAR = new Date().getFullYear();
const pick = (id) => () => window.dispatchEvent(new CustomEvent('select-treatment', { detail: { id } }));
const FOCUS = [
  ['Acne & blemish management', 'acne'], ['Pigmentation & melasma', 'pigmentation'], ['Medical Hydra Facial', 'hydra-facial'],
  ['Hair PRP', 'hair-prp'], ['Q-Switched laser toning', 'laser-toning'], ['Laser tattoo removal', 'tattoo-removal'],
];

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="footer-logo-wrap" aria-label={`${siteContent.clinicName}, back to top`}>
              <img
                src="/images/logo.png"
                alt={`${siteContent.clinicName} — ${siteContent.clinicSubtitle}`}
                className="footer-logo"
                width="132"
                height="132"
              />
            </a>
            <p>{siteContent.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <h4>Explore</h4>
            <ul>
              <li><a href="#concerns">Find your treatment</a></li>
              <li><a href="#doctor">Meet Dr. Shruti</a></li>
              <li><a href="#process">Your visit</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Visit &amp; hours</a></li>
              <li><a href={siteContent.location.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </nav>
          <div>
            <h4>Treatments</h4>
            <ul>{FOCUS.map(([label, id]) => <li key={id}><a href="#treatments" onClick={pick(id)}>{label}</a></li>)}</ul>
          </div>
          <div>
            <h4>Find us</h4>
            <address>
              <p>{location.street}</p>
              <p>{location.city}, {location.state} {location.pincode}</p>
              <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-link">Google Maps <ArrowUpRight size={14} /></a>
            </address>
            <p className="footer-hours">Mon–Fri: 10:30 AM – 7:30 PM<br />Saturday: 10:30 AM – 12:00 PM<br />Sunday: closed</p>
          </div>
        </div>

        <div className="disclaimer">
          <ShieldAlert size={18} aria-hidden="true" />
          <p>{siteContent.disclaimer}</p>
        </div>

        <div className="footer-bottom">
          <p>© {YEAR} {siteContent.clinicName} {siteContent.clinicSubtitle}</p>
          <p>UPI and cash accepted. Appointments recommended.</p>
        </div>
      </div>
    </footer>
  );
}
