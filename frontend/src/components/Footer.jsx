// #new start - footer with API status, motion preference and back-to-top
import React from 'react';
import { ArrowUp, Github, Mail, Sparkles } from 'lucide-react';
import { useMotion } from '../lib/motion.jsx';

export function Footer({ profile, source, onOpenPalette, onNotify }) {
  const { reduced, systemReduced, canToggle, toggleReduced } = useMotion();

  const toggleMotion = () => {
    toggleReduced();
    onNotify(reduced ? 'Motion enabled.' : 'Motion reduced.');
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#home">
            DM<span>.</span>
          </a>
          <p>{profile.role} · {profile.location}</p>
        </div>

        <div className="footer-meta">
          {/* #new start - the status badge only makes sense when the API is actually connected */}
          {source === 'api' && (
            <span className="api-status api" title="Content served by the Django REST API.">
              <i aria-hidden="true" /> REST API connected
            </span>
          )}
          {/* #new end */}
          <span>© {new Date().getFullYear()} Devnandhan M</span>
        </div>

        <div className="footer-actions">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github size={16} aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Send an email">
            <Mail size={16} aria-hidden="true" />
          </a>
          <button
            className="footer-motion"
            type="button"
            onClick={toggleMotion}
            disabled={systemReduced}
            aria-pressed={reduced}
            title={systemReduced ? 'Your operating system asks for reduced motion.' : 'Toggle interface motion.'}
          >
            <Sparkles size={14} aria-hidden="true" />
            {systemReduced ? 'Motion: system' : reduced ? 'Motion: reduced' : 'Motion: full'}
          </button>
          <button className="footer-command" type="button" onClick={onOpenPalette}>
            Command <kbd>⌘K</kbd>
          </button>
          <a className="back-top" href="#home" aria-label="Back to top">
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
// #new end
