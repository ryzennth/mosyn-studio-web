import Link from "next/link";
import { SITE_LINKS } from "@/lib/site";

interface SiteFooterProps {
  mode: "home" | "docs";
}

export function SiteFooter({ mode }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <span>&copy; 2026 Mosyn Studio. MIT License.</span>
        <nav aria-label="Project links">
          {mode === "home" ? (
            <Link href="/docs/">Docs</Link>
          ) : (
            <Link href="/">Home</Link>
          )}
          <a href={SITE_LINKS.repo} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href={SITE_LINKS.releases}
            target="_blank"
            rel="noopener noreferrer"
          >
            Releases
          </a>
          <a href={SITE_LINKS.issues} target="_blank" rel="noopener noreferrer">
            Issues
          </a>
          <a
            href={SITE_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discord
          </a>
        </nav>
      </div>
    </footer>
  );
}
