// #new start - one shared IntersectionObserver for section reveals
import { useEffect } from 'react';

export function useReveal(reduced, signature = '') {
  useEffect(() => {
    const observer = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            });
          },
          // #new start - a 12% threshold left tall mobile blocks (e.g. the About copy)
          // permanently hidden, because they could never expose that much area at once.
          { rootMargin: '0px 0px -6% 0px', threshold: 0.02 },
          // #new end
        );

    const watched = new WeakSet();

    const watch = (node) => {
      if (!(node instanceof HTMLElement) || watched.has(node)) return;
      watched.add(node);
      if (observer) observer.observe(node);
      else node.classList.add('is-visible');
    };

    const scan = (root) => {
      if (!(root instanceof HTMLElement)) return;
      if (root.matches('[data-reveal]')) watch(root);
      root.querySelectorAll?.('[data-reveal]').forEach(watch);
    };

    scan(document.body);

    // #new start - filtering the project list mounts fresh cards; without this
    // they kept the hidden reveal state because the effect had already run.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(scan));
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    // #new end

    return () => {
      mutations.disconnect();
      observer?.disconnect();
    };
  }, [reduced, signature]);
}
// #new end
