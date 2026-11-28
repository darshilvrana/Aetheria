import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a 3D canvas container is near/in the viewport AND the browser tab is active.
 * Pauses expensive WebGL render loops when offscreen or backgrounded.
 */
export function useCanvasVisibility(rootMargin = '140px') {
  const containerRef = useRef(null);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );

  useEffect(() => {
    const handleVisibility = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return {
    containerRef,
    isActive: inViewport && tabVisible,
  };
}
