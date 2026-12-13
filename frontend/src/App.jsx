/* #new start
 * Interactive redesign of the portfolio shell.
 * The previous monolithic App.jsx is preserved verbatim in src/legacy/App.previous.jsx.txt
 * (the discarded scroll/GSAP/form logic is also noted below with "previous:" comments).
 */
import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Marquee } from './components/Marquee.jsx';
import { Work } from './components/Work.jsx';
import { Skills } from './components/Skills.jsx';
import { About } from './components/About.jsx';
import { Background } from './components/Background.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { ProjectDialog } from './components/ProjectDialog.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';
import { Toast } from './components/Toast.jsx';
import { CursorGlow } from './components/CursorGlow.jsx';
import { usePortfolioData } from './hooks/usePortfolioData.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useReveal } from './hooks/useReveal.js';
import { useMotion } from './lib/motion.jsx';
import { navItems } from './data/content.js';

const sectionIds = navItems.map((item) => item.id);

export default function App() {
  const data = usePortfolioData();
  const { reduced } = useMotion();
  const [active, setActive] = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState(null);

  // previous: setScroll(0) + scroll listener re-rendering the whole App on every event.
  // #new start - only the header writes scroll progress (requestAnimationFrame, no re-render).
  useReveal(reduced, `${data.projects.length}:${data.skillGroups.length}:${data.source}`);
  // #new end

  const notify = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  const closeToast = useCallback(() => setToast(null), []);

  const navigate = useCallback(
    (id) => {
      setMenuOpen(false);
      setPaletteOpen(false);
      const node = document.getElementById(id);
      node?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      // previous: href="#" links relied on CSS smooth scrolling only.
      if (window.history?.replaceState) {
        const hash = id === 'home' ? window.location.pathname + window.location.search : `#${id}`;
        window.history.replaceState(null, '', hash);
      }
      setActive(id);
    },
    [reduced, setActive],
  );

  const openProject = useCallback((project) => {
    setMenuOpen(false);
    setPaletteOpen(false);
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => setSelectedProject(null), []);

  const openPalette = useCallback(() => {
    setMenuOpen(false);
    setPaletteOpen(true);
  }, []);

  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        active={active}
        onNavigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onOpenPalette={openPalette}
        profile={data.profile}
      />

      <main id="main" tabIndex={-1}>
        <Hero profile={data.profile} onOpenPalette={openPalette} />
        <Marquee />
        <Work projects={data.projects} onOpenProject={openProject} />
        <Skills groups={data.skillGroups} projects={data.projects} onOpenProject={openProject} />
        <About profile={data.profile} />
        <Background />
        <Contact profile={data.profile} onNotify={notify} />
      </main>

      <Footer profile={data.profile} source={data.source} onOpenPalette={openPalette} onNotify={notify} />

      <ProjectDialog project={selectedProject} profile={data.profile} onClose={closeProject} />
      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onNavigate={navigate}
        onOpenProject={openProject}
        projects={data.projects}
        profile={data.profile}
        onNotify={notify}
      />
      <Toast key={toast?.id} message={toast?.message} onDismiss={closeToast} />
      <CursorGlow />
    </div>
  );
}
/* #new end */
