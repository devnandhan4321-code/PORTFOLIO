// #new start - keyboard-accessible tabs that connect skills to real projects
import React, { useRef, useState } from 'react';
import { ArrowUpRight, Code2, Database, Layers3, Monitor } from 'lucide-react';

const icons = { code: Code2, layers: Layers3, monitor: Monitor, database: Database };

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9+#]/g, '');

function relatedProjects(group, projects) {
  if (!group) return [];
  const items = group.items.map(normalize).filter((item) => item.length >= 3);
  return projects.filter((project) =>
    project.stack.some((tech) => {
      const candidate = normalize(tech);
      return items.some((item) => candidate.includes(item) || item.includes(candidate));
    }),
  );
}

export function Skills({ groups, projects, onOpenProject }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const activeGroup = groups[active] || groups[0];

  const onKeyDown = (event, index) => {
    const last = groups.length - 1;
    let next = null;
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const ActiveIcon = icons[activeGroup?.icon] || Code2;
  const related = relatedProjects(activeGroup, projects);

  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">02 / TOOLKIT</span>
            <h2 id="skills-title">
              Tools of the <em>trade.</em>
            </h2>
          </div>
          <p>
            Technologies I&apos;ve worked with through coursework, practice and projects. Labels are exposure, not
            percentage-based proficiency claims.
          </p>
        </div>

        <div className="skills-layout" data-reveal>
          <div className="skills-tabs" role="tablist" aria-label="Skill groups" aria-orientation="horizontal">
            {groups.map((group, index) => {
              const Icon = icons[group.icon] || Code2;
              return (
                <button
                  key={group.id}
                  id={`skill-tab-${group.id}`}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  className="skill-tab"
                  aria-selected={active === index}
                  aria-controls={`skill-panel-${group.id}`}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span className="skill-tab-index">{String(index + 1).padStart(2, '0')}</span>
                  <Icon size={18} aria-hidden="true" />
                  <span>{group.title}</span>
                </button>
              );
            })}
          </div>

          <div className="skill-panels">
            {groups.map((group, index) => {
              const Icon = icons[group.icon] || Code2;
              const groupProjects = relatedProjects(group, projects);
              return (
                <div
                  key={group.id}
                  id={`skill-panel-${group.id}`}
                  role="tabpanel"
                  aria-labelledby={`skill-tab-${group.id}`}
                  hidden={active !== index}
                  tabIndex={0}
                  className="skill-panel"
                >
                  <div className="skill-panel-head">
                    <span className="skill-panel-icon">
                      <Icon size={26} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.items.length} tools · selected exposure</p>
                    </div>
                  </div>

                  <ul className="skill-tags" aria-label={`${group.title} skills`}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="skill-related">
                    <span className="mini-label">Appears in</span>
                    {groupProjects.length ? (
                      <div className="skill-related-list">
                        {groupProjects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            className="related-link"
                            onClick={() => onOpenProject(project)}
                          >
                            {project.name} <ArrowUpRight size={13} aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p>Coursework, practice and independent study.</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="skills-aside" aria-hidden="true">
            <ActiveIcon size={64} strokeWidth={1.1} />
            <span>{String(active + 1).padStart(2, '0')} / {String(groups.length).padStart(2, '0')}</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
// #new end
