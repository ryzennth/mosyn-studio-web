"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient soft luminous bubble backdrop for the sticky hero.
 * Strictly GPU-composited (transform + opacity) and respects prefers-reduced-motion.
 */
export function BubbleBackground() {
  const leadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lead = leadRef.current;
    if (!lead) return;
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = true;

    function onMove(e: PointerEvent) {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 56;
      targetY = ny * 40;
      if (!raf) raf = window.requestAnimationFrame(step);
    }

    function step() {
      raf = 0;
      if (!active || !lead) return;
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      lead.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      if (
        Math.abs(targetX - currentX) > 0.2 ||
        Math.abs(targetY - currentY) > 0.2
      ) {
        raf = window.requestAnimationFrame(step);
      }
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      active = false;
      window.removeEventListener("pointermove", onMove);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bubble-field" aria-hidden="true">
      <div className="bubble-lead-wrap" ref={leadRef}>
        <span className="bubble b-1" />
      </div>
      <span className="bubble b-2" />
      <span className="bubble b-3" />
      <span className="bubble b-4" />
      <span className="bubble b-5" />
      <span className="bubble b-6" />
      <span className="hero-grain" />
      <span className="hero-scrim" />
    </div>
  );
}
