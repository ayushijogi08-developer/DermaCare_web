import React from 'react';
import { parseDuration } from '../siteContent';
import './Ruler.css';

/** Session length on a fixed 0–60 minute scale so treatments can be compared at a glance. */
export default function Ruler({ duration }) {
  const [a, b] = parseDuration(duration);
  const max = 60;
  const left = (a / max) * 100;
  const width = Math.max(((b - a) / max) * 100, 1.6);
  return (
    <div className="ruler" role="img" aria-label={`Typical session: ${duration}`}>
      <div className="ruler-ticks" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} className={i % 3 === 0 ? 'major' : ''} />
        ))}
      </div>
      <div className="ruler-range" aria-hidden="true" style={{ left: `${left}%`, width: `${width}%` }} />
      <div className="ruler-scale" aria-hidden="true"><span>0</span><span>15</span><span>30</span><span>45</span><span>60 min</span></div>
    </div>
  );
}
