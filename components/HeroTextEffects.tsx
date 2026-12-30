"use client";

import { useEffect, useRef } from "react";

const POOL_NARROW = "iljfrtI1";
const POOL_WIDE = "MWmw#%&";
const POOL_NORMAL = "ABCDEFGHJKLNOPQRSTUVXYZabcdefghknopqsuvxyz023456789*+";
const GLYPH_STEP_MS = 50;

function pickGlyph(ch: string): string {
  let pool = POOL_NORMAL;
  if (POOL_NARROW.includes(ch)) pool = POOL_NARROW;
  else if ("MWmw".includes(ch)) pool = POOL_WIDE;
  return pool.charAt(Math.floor(Math.random() * pool.length));
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function isStaticChar(ch: string): boolean {
  return ch === " " || ch === "." || ch === "," || ch === "+" || ch === "-";
}

interface HeroTextEffectsProps {
  headline: string;
  subheadline: string;
}

export function HeroTextEffects({ headline, subheadline }: HeroTextEffectsProps) {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const ledeRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const h1 = h1Ref.current;
    const lede = ledeRef.current;
    if (!h1 || !lede) return;

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let started = false;
    let h1Scrambling = false;
    let typing = false;
    const cleanups: Array<() => void> = [];

    function scrambleHeadline(el: HTMLElement, durationMs: number, delayMs: number) {
      if (h1Scrambling) return;
      h1Scrambling = true;
      const original = headline;
      const len = original.length;

      const sizer = document.createElement("span");
      sizer.className = "scramble-sizer";
      sizer.setAttribute("aria-hidden", "true");
      sizer.textContent = original;

      const live = document.createElement("span");
      live.className = "scramble-live";
      live.setAttribute("aria-hidden", "true");

      el.classList.add("scramble-host");
      el.replaceChildren(sizer, live);

      const glyphs = new Array<string>(len);
      let lastChurn = 0;

      function refreshGlyphs() {
        for (let i = 0; i < len; i++) {
          const ch = original.charAt(i);
          glyphs[i] = isStaticChar(ch) ? ch : pickGlyph(ch);
        }
      }
      refreshGlyphs();

      function render(lockedCount: number) {
        const locked = original.slice(0, lockedCount);
        let tail = "";
        for (let i = lockedCount; i < len; i++) {
          const ch = original.charAt(i);
          tail += isStaticChar(ch) ? ch : glyphs[i];
        }
        if (tail) {
          live.innerHTML = `${escapeHtml(locked)}<span class="sc-glyph">${escapeHtml(tail)}</span>`;
        } else {
          live.textContent = locked;
        }
      }

      render(0);

      let startAt: number | null = null;
      let rafId = 0;
      let done = false;

      function finish() {
        if (done) return;
        done = true;
        window.clearTimeout(delayTimer);
        window.clearTimeout(capTimer);
        if (rafId) window.cancelAnimationFrame(rafId);
        el.classList.remove("scramble-host");
        el.textContent = original;
        h1Scrambling = false;
      }

      function tick(now: number) {
        if (done) return;
        if (startAt === null) startAt = now;
        const progress = Math.min(1, (now - startAt) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 1.55);
        const lockedCount = Math.floor(eased * len);
        if (now - lastChurn >= GLYPH_STEP_MS) {
          refreshGlyphs();
          lastChurn = now;
        }
        if (progress >= 1) {
          finish();
          return;
        }
        render(lockedCount);
        rafId = window.requestAnimationFrame(tick);
      }

      const delayTimer = window.setTimeout(() => {
        rafId = window.requestAnimationFrame(tick);
      }, delayMs);
      const capTimer = window.setTimeout(finish, delayMs + durationMs + 500);
      cleanups.push(finish);
    }

    function runTypewriter(el: HTMLElement, startDelayMs: number) {
      if (typing) return;
      typing = true;
      const original = subheadline;
      const len = original.length;

      const sizer = document.createElement("span");
      sizer.className = "type-sizer";
      sizer.setAttribute("aria-hidden", "true");
      sizer.textContent = original;

      const live = document.createElement("span");
      live.className = "type-live";
      live.setAttribute("aria-hidden", "true");

      const typed = document.createElement("span");
      const cursor = document.createElement("span");
      cursor.className = "type-cursor";
      live.appendChild(typed);
      live.appendChild(cursor);

      el.classList.add("type-host");
      el.replaceChildren(sizer, live);

      let idx = 0;
      let stepTimer = 0;
      let doneTimer = 0;
      let finished = false;

      function finish() {
        if (finished) return;
        finished = true;
        window.clearTimeout(stepTimer);
        window.clearTimeout(doneTimer);
        window.clearTimeout(capTimer);
        el.classList.remove("type-host");
        el.textContent = original;
        typing = false;
      }

      function step() {
        if (finished) return;
        idx += 1;
        typed.textContent = original.slice(0, idx);
        if (idx >= len) {
          cursor.classList.add("is-done");
          doneTimer = window.setTimeout(finish, 480);
          return;
        }
        const ch = original.charAt(idx - 1);
        const wait = ch === "." ? 140 : ch === "," ? 65 : 16;
        stepTimer = window.setTimeout(step, wait);
      }

      stepTimer = window.setTimeout(step, startDelayMs);
      const capTimer = window.setTimeout(finish, startDelayMs + 5000);
      cleanups.push(finish);
    }

    function start() {
      if (started) return;
      started = true;
      scrambleHeadline(h1!, 2000, 40);
      runTypewriter(lede!, 1650);
    }

    const root = document.documentElement;
    let fallbackTimer = 0;
    if (
      !root.classList.contains("intro") ||
      root.classList.contains("intro-leaving") ||
      window.__mosynIntroLeft
    ) {
      start();
    } else {
      window.addEventListener("mosyn:intro-leaving", start, { once: true });
      fallbackTimer = window.setTimeout(start, 1100);
    }

    const hoverMedia =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)");
    function onEnter() {
      if (started && (!hoverMedia || hoverMedia.matches) && !h1Scrambling) {
        scrambleHeadline(h1!, 1250, 0);
      }
    }
    h1.addEventListener("pointerenter", onEnter);

    return () => {
      window.removeEventListener("mosyn:intro-leaving", start);
      window.clearTimeout(fallbackTimer);
      h1.removeEventListener("pointerenter", onEnter);
      cleanups.forEach((fn) => fn());
    };
  }, [headline, subheadline]);

  return (
    <>
      <h1 ref={h1Ref} data-scramble-hover aria-label={headline}>
        {headline}
      </h1>
      <p ref={ledeRef} className="lede" aria-label={subheadline}>
        {subheadline}
      </p>
    </>
  );
}
