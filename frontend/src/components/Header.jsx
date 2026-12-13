// #new start - sticky header, scroll progress, scroll spy and accessible mobile menu
import React, { useEffect, useRef } from 'react';
// #new start - the menu is portalled to <body>; see the comment at the menu markup.
import { createPortal } from 'react-dom';
// #new end
import { ArrowUpRight, Github, Mail, Menu, Search, X } from 'lucide-react';
import { navItems } from '../data/content.js';
import { useFocusTrap, useScrollLock } from '../hooks/useOverlay.js';

export function Header({ active, onNavigate, menuOpen, setMenuOpen, onOpenPalette, profile }) {
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const menuRef = useFocusTrap(menuOpen, () => setMenuOpen(false));
  useScrollLock(menuOpen);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      headerRef.current?.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // previous: Header handled scrolling + history itself (duplicated App navigation).
  // #new start - single navigation path owned by App.
  const go = (id) => (event) => {
    event.preventDefault();
    onNavigate(id);
  };
  // #new end

  const shortcut = /Mac|iPhone|iPad/i.test(navigator.platform || '') ? '⌘K' : 'Ctrl K';

  return (
    <header className={`site-header${menuOpen ? ' menu-open' : ''}`} ref={headerRef}>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={go('home')} aria-label="Devnandhan — back to top">
          DM<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={go(item.id)}
            >
              <small>{item.index}</small>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <span className="availability">
            <i aria-hidden="true" />
            Available
          </span>

          <button className="palette-trigger" type="button" onClick={onOpenPalette} aria-label="Open command menu">
            <Search size={15} aria-hidden="true" />
            <span>Command</span>
            <kbd>{shortcut}</kbd>
          </button>

          <a className="button button-light header-cta" href="#contact" onClick={go('contact')}>
            Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* previous: the menu lived inside <header class="site-header">, whose
          backdrop-filter made the header a containing block, so the fixed
          overlay collapsed to the header's height (~90px). */}
      {menuOpen &&
        createPortal(
          <div
            className="mobile-menu"
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            tabIndex={-1}
          >
            <div className="container mobile-menu-inner">
              <div className="mobile-menu-top">
                <p className="eyebrow">MENU / 2026</p>
                <button
                  className="icon-button mobile-menu-close"
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  data-autofocus
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile">
                {navItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`} onClick={go(item.id)} className={active === item.id ? 'is-active' : ''}>
                    <small>{item.index}</small>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mobile-menu-foot">
                <a href={`mailto:${profile.email}`} onClick={() => setMenuOpen(false)}>
                  <Mail size={17} aria-hidden="true" /> {profile.email}
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
                  <Github size={17} aria-hidden="true" /> GitHub
                </a>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPalette();
                  }}
                >
                  Open command menu <kbd>{shortcut}</kbd>
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
// #new end
