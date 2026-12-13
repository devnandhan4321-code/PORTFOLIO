// #new start - editorial hero with code-split GSAP entrance and pointer parallax
import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useMotion } from '../lib/motion.jsx';
import heroLarge from '../assets/dev3-1086.webp';
import heroSmall from '../assets/dev3-720.webp';

function istTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Hero({ profile, onOpenPalette }) {
  const rootRef = useRef(null);
  const mediaRef = useRef(null);
  const frameRef = useRef(0);
  const pointRef = useRef({ x: 0, y: 0 });
  const { reduced } = useMotion();
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(istTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    let cancelled = false;
    let context;

    import('gsap')
      .then(({ gsap }) => {
        if (cancelled || !rootRef.current) return;
        context = gsap.context(() => {
          const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
          timeline
            .from('.hero-eyebrow, .hero-topline', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 })
            .from('.hero-title-line span', { yPercent: 112, opacity: 0, duration: 1, stagger: 0.14 }, '-=0.3')
            .from('.hero-lead, .hero-actions', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.55')
            .from('.hero-portrait', { y: 34, opacity: 0, duration: 0.95 }, '-=0.8')
            .from('.hero-meta > div', { y: 12, opacity: 0, duration: 0.5, stagger: 0.07 }, '-=0.55')
            .from('.hero-foot, .hero-badge', { y: 10, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.35');
        }, rootRef);
      })
      .catch(() => {
        // Animation is a progressive enhancement; the static layout stays usable.
      });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const node = rootRef.current;
    if (!node) return undefined;
    const media = mediaRef.current;

    const apply = () => {
      frameRef.current = 0;
      if (media) {
        media.style.setProperty('--shift-x', `${pointRef.current.x * 10}px`);
        media.style.setProperty('--shift-y', `${pointRef.current.y * 8}px`);
      }
    };

    const onMove = (event) => {
      const rect = node.getBoundingClientRect();
      pointRef.current = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      if (!frameRef.current) frameRef.current = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      pointRef.current = { x: 0, y: 0 };
      apply();
    };

    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, [reduced]);

  return (
    <section className="hero" id="home" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-topline">
          <span>PORTFOLIO / 2026</span>
          <span>
            KERALA, INDIA <b aria-hidden="true">·</b> {time} IST
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              PYTHON <i>·</i> DJANGO <i>·</i> REACT
            </p>

            <h1 className="hero-title" id="hero-title">
              <span className="hero-title-line">
                <span>DEV</span>
              </span>
              <span className="hero-title-line accent">
                <span>NANDHAN</span>
              </span>
            </h1>

            <p className="hero-lead">
              I build useful web applications, thoughtful APIs and intelligent software that solves real problems.
            </p>

            <div className="hero-actions">
              <a className="button button-light" href="#work">
                Explore my work <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <button className="text-button hero-command" type="button" onClick={onOpenPalette}>
                Quick actions <kbd>⌘K</kbd>
              </button>
            </div>

            <dl className="hero-meta">
              <div>
                <dt>Focus</dt>
                <dd>{profile.focus.slice(0, 3).join(' · ')}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd className="status-line">
                  <i aria-hidden="true" /> {profile.availability}
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-portrait-wrap">
            <div className="hero-portrait">
              <div className="hero-portrait-frame" ref={mediaRef}>
                <img
                  src={heroLarge}
                  srcSet={`${heroSmall} 720w, ${heroLarge} 1086w`}
                  sizes="(max-width: 900px) 86vw, 40vw"
                  width="1086"
                  height="1448"
                  alt="Devnandhan M, Python full-stack developer, standing outdoors in a brown sweater."
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <span className="portrait-index" aria-hidden="true">
                PORTRAIT / 01
              </span>
              <span className="portrait-side" aria-hidden="true">
                BUILD · LEARN · IMPROVE
              </span>
            </div>
            <div className="hero-badge">
              <span className="live-dot" aria-hidden="true" />
              Open to internships &amp; entry-level roles
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <a className="scroll-cue" href="#work">
            <span>Scroll to explore</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <span className="hero-foot-right">REACT · DJANGO REST · 100% HAND-BUILT</span>
        </div>
      </div>
    </section>
  );
}
// #new end
