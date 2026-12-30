"use client";

import { useEffect } from "react";

export function HeroCurtainParallax() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const inner = document.getElementById("heroInner");
    if (!hero || !inner) return;
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    function update() {
      raf = 0;
      if (!hero || !inner) return;
      if (document.documentElement.classList.contains("intro")) return;
      const y = window.scrollY;
      if (y <= 0) {
        inner.style.opacity = "";
        inner.style.transform = "";
        return;
      }
      const h = hero.offsetHeight || window.innerHeight;
      const p = Math.min(1, Math.max(0, y / h));
      inner.style.opacity = (1 - p * 0.72).toFixed(3);
      inner.style.transform = `translate3d(0, ${(p * 28).toFixed(1)}px, 0) scale(${(1 - p * 0.04).toFixed(4)})`;
    }

    function onScroll() {
      if (!raf) raf = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      inner.style.opacity = "";
      inner.style.transform = "";
    };
  }, []);

  return null;
}
