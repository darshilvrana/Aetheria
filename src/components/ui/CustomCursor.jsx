import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, label, [data-cursor="pointer"]';

export function CustomCursor() {
  const dotRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Only activate on devices with a fine pointer (desktop mouse/trackpad)
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointerQuery.matches) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const target = { x: -100, y: -100 };
    const halo = { x: -100, y: -100 };
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = null;
    let lastTime = performance.now();

    const applyDotTransform = () => {
      const dot = dotRef.current;
      if (!dot) return;
      const scale = isPressed ? 0.8 : isInteractive ? 1.25 : 1;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      dot.style.opacity = isVisible ? '1' : '0';
    };

    const applyHaloTransform = () => {
      const ring = haloRef.current;
      if (!ring) return;
      const scale = isPressed ? 0.85 : isInteractive ? 1.35 : 1;
      ring.style.transform = `translate3d(${halo.x}px, ${halo.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.opacity = isVisible ? (isInteractive ? '0.95' : '0.75') : '0';
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (reducedMotion) {
        halo.x = target.x;
        halo.y = target.y;
        applyHaloTransform();
        rafId = null;
        return;
      }

      // Frame-rate independent exponential smoothing (tight & responsive at 60-240Hz)
      const factor = 1 - Math.exp(-26 * dt);
      const dx = target.x - halo.x;
      const dy = target.y - halo.y;

      if (Math.abs(dx) < 0.08 && Math.abs(dy) < 0.08) {
        halo.x = target.x;
        halo.y = target.y;
        applyHaloTransform();
        rafId = null;
        return;
      }

      halo.x += dx * factor;
      halo.y += dy * factor;
      applyHaloTransform();
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateInteractiveState = (el) => {
      const nextInteractive = Boolean(el && el.closest && el.closest(INTERACTIVE_SELECTOR));
      if (nextInteractive !== isInteractive) {
        isInteractive = nextInteractive;
        if (haloRef.current) {
          haloRef.current.dataset.active = isInteractive ? 'true' : 'false';
        }
        if (dotRef.current) {
          dotRef.current.dataset.active = isInteractive ? 'true' : 'false';
        }
      }
    };

    const handlePointerMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!isVisible) {
        isVisible = true;
        halo.x = target.x;
        halo.y = target.y;
        applyHaloTransform();
      }

      updateInteractiveState(e.target);
      applyDotTransform();
      ensureLoop();
    };

    const handlePointerDown = () => {
      isPressed = true;
      applyDotTransform();
      applyHaloTransform();
    };

    const handlePointerUp = () => {
      isPressed = false;
      applyDotTransform();
      applyHaloTransform();
    };

    const handlePointerLeave = () => {
      isVisible = false;
      applyDotTransform();
      applyHaloTransform();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="custom-cursor-layer hidden lg:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Instant GPU-Composited Emerald Core Dot */}
      <div
        ref={dotRef}
        style={{
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 140ms ease, background-color 140ms ease, box-shadow 140ms ease',
        }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-1 ring-white/60 shadow-[0_0_10px_rgba(0,255,157,0.85)] data-[active=true]:bg-gold-400 data-[active=true]:shadow-[0_0_12px_rgba(252,211,77,0.9)]"
      />

      {/* Snappy GPU-Composited Gold Outer Ring */}
      <div
        ref={haloRef}
        style={{
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 160ms ease, border-color 160ms ease, box-shadow 160ms ease',
        }}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-gold-400/75 shadow-[0_0_14px_rgba(245,158,11,0.35)] data-[active=true]:border-emerald-400/85 data-[active=true]:shadow-[0_0_18px_rgba(0,255,157,0.45)]"
      />
    </div>
  );
}
