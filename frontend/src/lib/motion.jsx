// #new start - shared motion preference (system + manual override) and CSS flag
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const MotionContext = createContext({
  reduced: false,
  systemReduced: false,
  manualReduced: false,
  canToggle: true,
  toggleReduced: () => {},
});

function readManualPreference() {
  try {
    return window.localStorage.getItem('dm-motion') === 'reduced';
  } catch {
    return false;
  }
}

export function MotionProvider({ children }) {
  const systemQuery = useMemo(
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null),
    [],
  );
  const [systemReduced, setSystemReduced] = useState(() => Boolean(systemQuery?.matches));
  const [manualReduced, setManualReduced] = useState(readManualPreference);

  useEffect(() => {
    if (!systemQuery) return undefined;
    const onChange = (event) => setSystemReduced(event.matches);
    systemQuery.addEventListener?.('change', onChange);
    return () => systemQuery.removeEventListener?.('change', onChange);
  }, [systemQuery]);

  const reduced = systemReduced || manualReduced;

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced]);

  const toggleReduced = useCallback(() => {
    if (systemReduced) return;
    setManualReduced((previous) => {
      const next = !previous;
      try {
        window.localStorage.setItem('dm-motion', next ? 'reduced' : 'full');
      } catch {
        // Private mode can block storage; the in-memory choice still works.
      }
      return next;
    });
  }, [systemReduced]);

  const value = useMemo(
    () => ({ reduced, systemReduced, manualReduced, canToggle: !systemReduced, toggleReduced }),
    [reduced, systemReduced, manualReduced, toggleReduced],
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion() {
  return useContext(MotionContext);
}
// #new end
