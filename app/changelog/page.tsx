import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { CHANGELOG_RELEASES } from "@/lib/changelog";
import { RELEASE_INFO, SITE_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog: Mosyn Studio",
  description:
    "Release history for Mosyn Studio on Windows: version notes, new tools, fixes, and improvements.",
};

export default function ChangelogPage() {
  return (
    <>
      <div className="changelog-shell">
        <main id="main" className="changelog-main">
          <div className="docs-hero reveal">
            <h1>Changelog</h1>
            <p>
              Notable releases and verified changes across Mosyn Studio (
              <code>Mosyn.exe</code> and <code>MosynMCP.exe</code>).
            </p>
            <div className="changelog-top-actions">
              <Link className="btn liquid-glass" href="/">
                Back to Home
              </Link>
              <a
                className="btn liquid-glass-primary"
                href={SITE_LINKS.releases}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Latest ({RELEASE_INFO.version})
              </a>
            </div>
          </div>

          <div className="release-list">
            {CHANGELOG_RELEASES.map((release) => (
              <article
                className="release-entry reveal"
                id={release.version}
                key={release.version}
                aria-labelledby={`rel-${release.version}`}
              >
                <header className="release-head">
                  <div className="release-title-row">
                    <h2 id={`rel-${release.version}`}>{release.version}</h2>
                    {release.isLatest && (
                      <span className="release-badge">Latest</span>
                    )}
                    <time className="release-date">{release.date}</time>
                  </div>
                  <a
                    className="text-link release-gh-link"
                    href={release.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Release
                  </a>
                </header>

                <p className="release-summary">{release.summary}</p>

                <div className="release-groups">
                  {release.groups.map((group) => (
                    <section
                      className="release-group"
                      key={group.category}
                      aria-label={`${release.version} ${group.category}`}
                    >
                      <h3
                        className={`release-cat release-cat-${group.category.toLowerCase()}`}
                      >
                        {group.category}
                      </h3>
                      <ul className="doc-list">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="doc-pager reveal">
            <Link className="btn liquid-glass" href="/docs/">
              Read Documentation
            </Link>
            <a
              className="btn liquid-glass"
              href={SITE_LINKS.allReleases}
              target="_blank"
              rel="noopener noreferrer"
            >
              All GitHub Releases
            </a>
          </div>
        </main>
      </div>

      <SiteFooter mode="changelog" />
    </>
  );
}
