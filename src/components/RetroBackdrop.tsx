import { useEffect, useRef, type CSSProperties } from "react";

const FULL_SEGMENTS = 12;
const HALF_SEGMENTS = 4;

export function RetroBackdrop() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollState = useRef({
    target: 0,
    current: 0,
    previous: 0,
  });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let rafId = 0;

    const maxScroll = () =>
      Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const syncTarget = () => {
      scrollState.current.target = window.scrollY / maxScroll();
    };

    const tick = () => {
      const state = scrollState.current;
      state.current += (state.target - state.current) * 0.08;

      const delta = state.current - state.previous;
      state.previous = state.current;

      const wheelRotation = state.current * -420;
      const driftX = Math.sin(state.current * Math.PI * 2) * 42;
      const driftY = Math.cos(state.current * Math.PI * 3) * 26;
      const glowX = 50 + Math.sin(state.current * Math.PI * 1.25) * 12;
      const glowY = 42 + Math.cos(state.current * Math.PI * 1.5) * 14;
      const glowStrength = 0.16 + Math.min(0.26, Math.abs(delta) * 7);

      frame.style.setProperty("--scroll-progress", state.current.toFixed(4));
      frame.style.setProperty("--wheel-rotation", `${wheelRotation}deg`);
      frame.style.setProperty("--wheel-drift-x", `${driftX}px`);
      frame.style.setProperty("--wheel-drift-y", `${driftY}px`);
      frame.style.setProperty("--glow-x", `${glowX}%`);
      frame.style.setProperty("--glow-y", `${glowY}%`);
      frame.style.setProperty("--glow-strength", `${glowStrength}`);

      rafId = window.requestAnimationFrame(tick);
    };

    syncTarget();
    window.addEventListener("scroll", syncTarget, { passive: true });
    window.addEventListener("resize", syncTarget);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", syncTarget);
      window.removeEventListener("resize", syncTarget);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={frameRef} className="retro-backdrop" aria-hidden="true">
      <div className="retro-backdrop__base" />
      <div className="retro-backdrop__glow retro-backdrop__glow--left" />
      <div className="retro-backdrop__glow retro-backdrop__glow--right" />
      <div className="retro-backdrop__beam retro-backdrop__beam--one" />
      <div className="retro-backdrop__beam retro-backdrop__beam--two" />
      <div className="retro-backdrop__grain" />

      <div className="retro-wheel-shell">
        <div
          className="retro-wheel retro-wheel--outer"
          style={{ "--segment-count": FULL_SEGMENTS } as CSSProperties}
        />
        <div
          className="retro-wheel retro-wheel--semi"
          style={{ "--segment-count": HALF_SEGMENTS } as CSSProperties}
        />
        <div className="retro-wheel__hub" />
      </div>
    </div>
  );
}
