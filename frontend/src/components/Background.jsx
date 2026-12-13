// #new start - education and community timeline
import React from 'react';
import { activities, education } from '../data/content.js';

export function Background() {
  return (
    <section className="section background-section" id="background" aria-labelledby="background-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">04 / BACKGROUND</span>
            <h2 id="background-title">
              Learning &amp; <em>growing.</em>
            </h2>
          </div>
          <p>My education and the communities that helped me build confidence beyond the classroom.</p>
        </div>

        <div className="timeline-grid">
          <div className="timeline-column" data-reveal>
            <span className="column-label">EDUCATION</span>
            <ol className="timeline">
              {education.map((item) => (
                <li key={item.title}>
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="timeline-column" data-reveal>
            <span className="column-label">ACTIVITIES</span>
            <ol className="timeline">
              {activities.map((item) => (
                <li key={item.title}>
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  {item.detail && <p>{item.detail}</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
// #new end
