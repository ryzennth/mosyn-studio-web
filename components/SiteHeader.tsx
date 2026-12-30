"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { assetUrl, SITE_LINKS } from "@/lib/site";

const SECTION_LINKS = [
  { id: "workspace", label: "Workspace" },
  { id: "features", label: "Features" },
  { id: "effects", label: "Effects" },
  { id: "setup", label: "Setup" },
] as const;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const isDocs = pathname.startsWith("/docs");
  const isChangelog = pathname.startsWith("/changelog");
  const isSubpage = isDocs || isChangelog;
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    function update() {
      const y = window.scrollY;
      setScrolled(y > 16);

      if (progressRef.current) {
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (!isSubpage) {
        const probe = Math.min(220, window.innerHeight * 0.3);
        const atBottom =
          window.innerHeight + y >=
          document.documentElement.scrollHeight - 4;
        let current = "";
        if (atBottom) {
          current = SECTION_LINKS[SECTION_LINKS.length - 1].id;
        } else {
          for (const item of SECTION_LINKS) {
            const el = document.getElementById(item.id);
            if (el && el.getBoundingClientRect().top <= probe) {
              current = item.id;
            }
          }
        }
        setActiveId(current);
      } else {
        setActiveId("");
      }

      ticking = false;
    }

    function onScroll() {
      update();
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isSubpage]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    const mq = window.matchMedia("(min-width: 721px)");
    function onMq(e: MediaQueryListEvent) {
      if (e.matches) setMenuOpen(false);
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClickOutside);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClickOutside);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  const headerClasses = [
    "site-header",
    scrolled || isSubpage ? "solid" : "",
    menuOpen ? "open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClasses} id="siteHeader" ref={headerRef}>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="bar">
        <Link className="brand" href={isSubpage ? "/" : "/#top"} onClick={() => setMenuOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="mark"
            src={assetUrl("/assets/icon.png")}
            alt="Mosyn Studio"
            width={24}
            height={24}
            decoding="async"
          />
          <span>Mosyn Studio</span>
        </Link>

        <button
          ref={menuBtnRef}
          className="menu-btn liquid-glass"
          id="menuBtn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="siteMenu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg
            className="i-open"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg
            className="i-close"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
          <span>Menu</span>
        </button>

        <div className="menu" id="siteMenu">
          <nav className="links" aria-label="Primary">
            {SECTION_LINKS.map((item) => {
              const href = isSubpage ? `/#${item.id}` : `#${item.id}`;
              const isActive = !isSubpage && activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={href}
                  className={isActive ? "is-active" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/docs/"
              aria-current={isDocs ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              Docs
            </Link>
            <Link
              href="/changelog/"
              aria-current={isChangelog ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              Changelog
            </Link>
          </nav>

          <a
            className="gh liquid-glass"
            href={SITE_LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.7 5.39-5.26 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
            </svg>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
