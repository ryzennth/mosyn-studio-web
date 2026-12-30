"use client";

import { useEffect } from "react";
import { assetUrl } from "@/lib/site";

declare global {
  interface Window {
    __mosynIntroLeft?: boolean;
  }
}

export function IntroOverlay() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.location.hash) {
      window.__mosynIntroLeft = true;
      root.classList.remove("intro", "intro-leaving");
      return;
    }

    const MIN = 720;
    const CAP = 940;
    const OUT = 420;
    const t0 = performance.now();
    let left = false;
    let loadTimer: number | undefined;
    let outTimer: number | undefined;

    function leave() {
      if (left) return;
      left = true;
      window.__mosynIntroLeft = true;
      root.classList.add("intro-leaving");
      window.dispatchEvent(new CustomEvent("mosyn:intro-leaving"));
      outTimer = window.setTimeout(() => {
        root.classList.remove("intro", "intro-leaving");
      }, OUT + 60);
    }

    function afterLoad() {
      loadTimer = window.setTimeout(
        leave,
        Math.max(0, MIN - (performance.now() - t0))
      );
    }

    if (document.readyState === "complete") {
      afterLoad();
    } else {
      window.addEventListener("load", afterLoad, { once: true });
    }
    const capTimer = window.setTimeout(leave, CAP);

    return () => {
      window.removeEventListener("load", afterLoad);
      if (loadTimer) window.clearTimeout(loadTimer);
      if (outTimer) window.clearTimeout(outTimer);
      window.clearTimeout(capTimer);
    };
  }, []);

  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-core">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="intro-icon"
          src={assetUrl("/assets/icon.png")}
          alt=""
          width={52}
          height={52}
          decoding="sync"
        />
        <span className="intro-word">
          <span>M</span>
          <span>o</span>
          <span>s</span>
          <span>y</span>
          <span>n</span>
        </span>
        <div className="intro-bar">
          <i />
        </div>
      </div>
    </div>
  );
}
