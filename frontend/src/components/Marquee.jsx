// #new start - marquee with pause control (WCAG 2.2.2) and exact 50% loop
import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useMotion } from '../lib/motion.jsx';

const items = ['PYTHON', 'DJANGO', 'REACT', 'REST APIS', 'SQL', 'JAVASCRIPT'];

export function Marquee() {
  const [paused, setPaused] = useState(false);
  const { reduced } = useMotion();

  const group = (
    <div className="marquee-group" aria-hidden="true">
      {items.map((item) => (
        <span key={item}>
          {item}
          <b>✳</b>
        </span>
      ))}
    </div>
  );

  return (
    <section className="marquee" aria-label="Technologies I work with" data-paused={paused || reduced}>
      <div className="marquee-track">
        {group}
        {group}
      </div>
      {!reduced && (
        <button
          className="marquee-toggle"
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Resume scrolling technologies' : 'Pause scrolling technologies'}
          aria-pressed={paused}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
// #new end
