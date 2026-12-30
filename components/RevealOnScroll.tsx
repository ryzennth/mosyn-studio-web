"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!els.length) return;

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );

    els.forEach((el) => observer.observe(el));

    function sweep() {
      const cutoff = window.innerHeight * 0.98;
      els.forEach((el) => {
        if (
          !el.classList.contains("is-in") &&
          el.getBoundingClientRect().top < cutoff
        ) {
          el.classList.add("is-in");
          observer.unobserve(el);
        }
      });
    }

    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("hashchange", sweep);
    const t = window.setTimeout(sweep, 80);
    sweep();

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", sweep);
      window.removeEventListener("hashchange", sweep);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
