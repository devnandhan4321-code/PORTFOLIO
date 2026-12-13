// #new start - ⌘K command palette for navigation, projects and quick actions
import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Copy,
  FolderKanban,
  Github,
  Mail,
  Search,
  Sparkles,
} from 'lucide-react';
import { navItems } from '../data/content.js';
import { useFocusTrap, useScrollLock } from '../hooks/useOverlay.js';
import { useMotion } from '../lib/motion.jsx';

export function CommandPalette({ open, onClose, onNavigate, onOpenProject, projects, profile, onNotify }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const nodeRef = useFocusTrap(open, onClose);
  const { reduced, systemReduced, toggleReduced } = useMotion();
  useScrollLock(open);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [open]);

  const items = useMemo(() => {
    const sections = navItems.map((item) => ({
      id: `section-${item.id}`,
      type: 'Section',
      label: item.label,
      hint: `Go to ${item.label.toLowerCase()}`,
      icon: ArrowRight,
      run: () => onNavigate(item.id),
    }));

    const projectItems = projects.map((project) => ({
      id: `project-${project.id}`,
      type: 'Project',
      label: project.name,
      hint: project.category,
      icon: FolderKanban,
      run: () => onOpenProject(project),
    }));

    const actions = [
      {
        id: 'action-copy-email',
        type: 'Action',
        label: 'Copy email address',
        hint: profile.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            onNotify('Email copied to clipboard.');
          } catch {
            onNotify(`Could not copy — email ${profile.email}`);
          }
        },
      },
      {
        id: 'action-email',
        type: 'Action',
        label: 'Email Devnandhan',
        hint: 'Open your mail app',
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: 'action-github',
        type: 'Action',
        label: 'Open GitHub profile',
        hint: 'github.com/devnandhan4321-code',
        icon: Github,
        run: () => {
          window.open(profile.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-motion',
        type: 'Preference',
        label: systemReduced ? 'Motion reduced by your system' : reduced ? 'Enable motion' : 'Reduce motion',
        hint: systemReduced ? 'Change it in your OS settings' : 'Toggle interface animation',
        icon: Sparkles,
        run: () => {
          if (systemReduced) return;
          toggleReduced();
          onNotify(reduced ? 'Motion enabled.' : 'Motion reduced.');
        },
      },
      {
        id: 'action-top',
        type: 'Action',
        label: 'Back to top',
        hint: 'Return to the hero',
        icon: ArrowUp,
        run: () => onNavigate('home'),
      },
    ];

    return [...sections, ...projectItems, ...actions];
  }, [onNavigate, onOpenProject, onNotify, projects, profile, reduced, systemReduced, toggleReduced]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.type}`.toLowerCase().includes(needle),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (activeIndex > filtered.length - 1) setActiveIndex(0);
  }, [activeIndex, filtered.length]);

  const run = (item) => {
    if (!item) return;
    onClose();
    window.setTimeout(() => item.run(), 0);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (filtered.length ? (index - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(Math.max(0, filtered.length - 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(filtered[activeIndex]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  if (!open) return null;

  const active = filtered[activeIndex];
  const activeId = active ? `palette-option-${active.id}` : undefined;

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command menu" ref={nodeRef} tabIndex={-1}>
        <div className="palette-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label="Search sections, projects and actions"
            placeholder="Jump to a section, project or action…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            data-autofocus
          />
          <kbd>ESC</kbd>
        </div>

        {filtered.length ? (
          <ul className="palette-list" id="palette-list" role="listbox" aria-label="Command results">
            {filtered.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  id={`palette-option-${item.id}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  className={index === activeIndex ? 'is-active' : ''}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => run(item)}
                >
                  <span className="palette-icon">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="palette-label">
                    <strong>{item.label}</strong>
                    <small>{item.hint}</small>
                  </span>
                  <span className="palette-type">{item.type}</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="palette-empty">
            <p>No matches for “{query}”.</p>
            <button className="text-button" type="button" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        )}

        <div className="palette-foot" aria-hidden="true">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
          <span>{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}
// #new end
