// #new start - accessible project dialog (focus trap, scroll lock, Escape, restore focus)
import React from 'react';
import { ArrowUpRight, Github, Mail, X } from 'lucide-react';
import { useFocusTrap, useScrollLock } from '../hooks/useOverlay.js';

export function ProjectDialog({ project, profile, onClose }) {
  const dialogRef = useFocusTrap(Boolean(project), onClose);
  useScrollLock(Boolean(project));

  if (!project) return null;

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Question about ${project.name}`)}`;

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`project-dialog tone-${project.tone}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        ref={dialogRef}
        tabIndex={-1}
      >
        <div className="dialog-top">
          <span className="eyebrow">PROJECT / {project.no}</span>
          <button className="icon-button dialog-close" type="button" onClick={onClose} aria-label="Close project details" data-autofocus>
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h2 id="project-dialog-title">{project.name}</h2>
        <p className="dialog-category">{project.category}</p>

        <dl className="dialog-meta">
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.length} technologies</dd>
          </div>
        </dl>

        <p className="dialog-description">{project.description}</p>

        <ul className="tag-list" aria-label={`${project.name} stack`}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="dialog-actions">
          {project.link ? (
            <a className="button button-light" href={project.link} target="_blank" rel="noreferrer">
              <Github size={16} aria-hidden="true" /> Open repository
            </a>
          ) : (
            <a className="button button-light" href={mailto}>
              <Mail size={16} aria-hidden="true" /> Ask about this project
            </a>
          )}
          <a className="text-button" href={mailto}>
            Email me <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <p className="dialog-note">More details and code are available on request.</p>
      </div>
    </div>
  );
}
// #new end
