// #new start - filterable project index with dialog-based case notes
import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projectFilters } from '../data/content.js';

export function Work({ projects, onOpenProject }) {
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.filters?.includes(filter))),
    [filter, projects],
  );

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2 id="work-title">
              Things I&apos;ve <em>built.</em>
            </h2>
          </div>
          <p>
            A few projects where I turn ideas into working software. Open any project for the stack, status and code
            links.
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter projects">
          {projectFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter-chip"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
          <span className="filter-count" aria-live="polite">
            {String(visible.length).padStart(2, '0')} {visible.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div className="project-list">
          {visible.map((project) => (
            <article
              key={project.id}
              className={`project-card tone-${project.tone}`}
              data-reveal
              onClick={() => onOpenProject(project)}
            >
              <span className="project-no" aria-hidden="true">
                {project.no}
              </span>

              <div className="project-body">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="tag-list" aria-label={`${project.name} stack`}>
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              <div className="project-side">
                <span className="status-pill">{project.status}</span>
                <div className="project-side-actions">
                  {project.link && (
                    <a
                      className="icon-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name} repository on GitHub`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <Github size={16} aria-hidden="true" />
                    </a>
                  )}
                  <button
                    className="icon-button project-open"
                    type="button"
                    aria-label={`Open details for ${project.name}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onOpenProject(project);
                    }}
                  >
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!visible.length && (
          <div className="empty-state">
            <p>No projects match that filter yet.</p>
            <button className="text-button" type="button" onClick={() => setFilter('all')}>
              Show all work
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
// #new end
