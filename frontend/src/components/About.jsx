// #new start - about section with responsive portrait and focus chips
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { aboutFacts } from '../data/content.js';
import casualLarge from '../assets/casual-960.webp';
import casualSmall from '../assets/casual-640.webp';

export function About({ profile }) {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <figure className="about-photo" data-reveal>
          <img
            src={casualLarge}
            srcSet={`${casualSmall} 640w, ${casualLarge} 960w`}
            sizes="(max-width: 650px) 92vw, (max-width: 1000px) 42vw, 480px"
            width="960"
            height="960"
            alt="Devnandhan seated on steps wearing a denim jacket and hoodie."
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>OFF-DUTY / 02</span>
            <span>KERALA, IN</span>
          </figcaption>
        </figure>

        <div className="about-copy" data-reveal>
          <span className="eyebrow">03 / A LITTLE ABOUT ME</span>
          <h2 id="about-title">
            Developer in progress.
            <br />
            <em>Problem solver</em> by nature.
          </h2>
          <p>
            I&apos;m Devnandhan, with a background in Computer Science and Engineering, based in Kerala, India. I enjoy
            understanding how applications work behind the scenes — from database design and APIs to the interface
            people use every day.
          </p>
          <p>
            My current focus is Python full-stack development with Django and React. I also explore computer vision and
            AI through projects like DriveMate AI. I learn best by building, testing, fixing and building again.
          </p>

          <ul className="about-facts">
            {aboutFacts.map((fact) => (
              <li key={fact.no}>
                <b>{fact.no}</b>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>

          <div className="about-focus">
            <span className="mini-label">Current focus</span>
            <ul>
              {profile.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <a className="text-button" href="#contact">
            Let&apos;s connect <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
// #new end
