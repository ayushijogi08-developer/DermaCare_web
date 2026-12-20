# Derma Care Skin, Hair & Laser Clinic — Website

React 19 + Vite. All content lives in `src/siteContent.js`.

## Run
```
npm install
npm run dev      # local
npm run build    # production build in dist/
npm run lint
```

## Before launch: fill these in `src/siteContent.js`
Anything still containing `PLACEHOLDER` or `XXXX` is hidden from the public page, and dead `tel:`/`wa.me` links are never rendered. Real values switch the features on automatically.

- `contact.phone` / `phoneClean` — enables Call buttons (header, mobile bar, contact section)
- `contact.whatsapp` / `whatsappClean` — enables WhatsApp button, "Send on WhatsApp" in the booking form
- `doctor.qualifications`, `doctor.registrationNumber` — shown under the doctor's name
- `doctor.image` — a real portrait replaces the typographic card
- `testimonials` — replace the four sample quotes (`placeholder: true` shows a "Sample" tag; remove that key for real reviews)

## Design system (`src/theme.css`)
- Palette: deep jade `#0E3A32` (brand), celadon `#DCE8DE`, turmeric `#E6A31C` (signal), clay `#8A4B2D` (small accent text on light), warm ink. No purple, blue or pink.
- Type: Bricolage Grotesque (UI + headings) and Newsreader (reading text), self-hosted via Fontsource.
- Motif: a measurement ruler. It plots each treatment's session length on one 0–60 minute scale (`Ruler.jsx`), and the hero's dermoscope lens echoes it.
- Motion: one orchestrated hero entrance; everything else answers a user action. Scroll drift uses CSS `animation-timeline` and degrades to static. `prefers-reduced-motion` is respected.

## Structure
`Header` · `Hero` (dermoscope lens) · `ConcernSelector` (expanding photo panels) · `Treatments` · `Doctor` (with care principles) · `Process` · `Reviews` · `FAQ` · `Contact` · `Footer`

Components talk through two window events: `prefill-appointment` (sets the booking form's treatment) and `select-treatment` (opens a treatment in the catalogue).
