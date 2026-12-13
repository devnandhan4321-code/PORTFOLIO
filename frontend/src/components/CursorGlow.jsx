// #new start - subtle pointer spotlight (fine pointers only, disabled for reduced motion)
import React, { useEffect, useRef } from 'react';
import { useMotion } from '../lib/motion.jsx';

export function CursorGlow() {
  const ref = useRef(null);
  const { reduced } = useMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reduced || !window.matchMedia('(pointer: fine)').matches) {
      node.classList.remove('is-visible');
      return undefined;
    }

    let frame = 0;
    let point = null;

    const apply = () => {
      frame = 0;
      if (!point || !node) return;
      node.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`;
    };

    const onMove = (event) => {
      point = { x: event.clientX, y: event.clientY };
      node.classList.add('is-visible');
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => node.classList.remove('is-visible');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return <div className="cursor-glow" ref={ref} aria-hidden="true" />;
}
// #new end
