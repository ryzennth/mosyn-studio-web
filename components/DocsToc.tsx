"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DOCS_TOC } from "@/lib/site";

export function DocsToc() {
  const [activeId, setActiveId] = useState<string>(DOCS_TOC[0].id);
  const mobileRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function updateSpy() {
      const probe = Math.min(220, window.innerHeight * 0.3);
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(DOCS_TOC[DOCS_TOC.length - 1].id);
        return;
      }
      let current: string = DOCS_TOC[0].id;
      for (const item of DOCS_TOC) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= probe) {
          current = item.id;
        }
      }
      setActiveId(current);
    }

    window.addEventListener("scroll", updateSpy, { passive: true });
    window.addEventListener("resize", updateSpy, { passive: true });
    updateSpy();
    return () => {
      window.removeEventListener("scroll", updateSpy);
      window.removeEventListener("resize", updateSpy);
    };
  }, []);

  const backIcon = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );

  return (
    <>
      <aside className="docs-toc" aria-label="Documentation table of contents">
        <Link className="toc-back liquid-glass" href="/">
          {backIcon}
          <span>Back to Home</span>
        </Link>

        <nav className="toc-group" aria-label="On this page">
          <div className="toc-label">On this page</div>
          <div className="toc-links">
            {DOCS_TOC.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeId === item.id ? "is-active" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </aside>

      <details className="docs-toc-mobile" ref={mobileRef}>
        <summary>
          <span>On this page</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <Link
          className="toc-back liquid-glass"
          href="/"
          onClick={() => {
            if (mobileRef.current) mobileRef.current.open = false;
          }}
        >
          {backIcon}
          <span>Back to Home</span>
        </Link>
        <nav className="toc-links" aria-label="On this page">
          {DOCS_TOC.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? "is-active" : undefined}
              onClick={() => {
                if (mobileRef.current) mobileRef.current.open = false;
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </details>
    </>
  );
}
