import Link from "next/link";
import { FluidBackground } from "@/components/FluidBackground";
import { CopyButton } from "@/components/CopyButton";
import { HeroCurtainParallax } from "@/components/HeroCurtainParallax";
import { HeroTextEffects } from "@/components/HeroTextEffects";
import { IntroOverlay } from "@/components/IntroOverlay";
import { SiteFooter } from "@/components/SiteFooter";
import {
  assetUrl,
  EFFECT_CATEGORIES,
  HERO_COPY,
  RELEASE_INFO,
  SITE_LINKS,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <IntroOverlay />
      <HeroCurtainParallax />

      <main id="main">
        <section className="hero" id="top">
          <FluidBackground />
          <div className="hero-inner" id="heroInner">
            <HeroTextEffects
              headline={HERO_COPY.headline}
              subheadline={HERO_COPY.subheadline}
            />
            <div className="actions">
              <a
                className="btn liquid-glass-primary"
                href={SITE_LINKS.releases}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                </svg>
                <span>Download {RELEASE_INFO.version} (Windows)</span>
              </a>
              <Link className="btn liquid-glass" href="/docs/">
                Read Documentation
              </Link>
            </div>
            <p className="fine">
              <span className="fine-meta">
                {RELEASE_INFO.archive}
                {RELEASE_INFO.size ? ` · ${RELEASE_INFO.size}` : ""}
              </span>
              {` · Includes ${RELEASE_INFO.binaries} · `}
              <Link className="text-link" href="/changelog/">
                What&apos;s new in {RELEASE_INFO.version}
              </Link>
              {" · "}
              <a className="text-link" href="#setup">
                Build from source
              </a>
            </p>
          </div>
        </section>

        <div className="content-sheet">
          <section
            className="section"
            id="workspace"
            aria-labelledby="workspace-h"
          >
            <div className="wrap">
              <div className="section-head reveal">
                <h2 id="workspace-h">Layers, viewport, inspector, timeline.</h2>
                <p>
                  Layers on the left, the GPU viewport in the center, the
                  inspector on the right, and the timeline underneath.
                </p>
              </div>

              <figure
                className="shot reveal"
                id="shot"
                style={{ ["--d" as string]: "70ms" }}
              >
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl("/assets/screenshot.png")}
                    alt="Mosyn Studio desktop workspace showing the Layers panel, GPU viewport, Inspector, and multi-track Timeline"
                    width={1919}
                    height={1079}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </div>
          </section>

          <section
            className="section"
            id="features"
            aria-labelledby="features-h"
          >
            <div className="wrap split">
              <div className="side reveal">
                <h2 id="features-h">Features</h2>
                <p>Everything runs locally in one desktop app.</p>
              </div>

              <div>
                <article
                  className="feat lead reveal"
                  style={{ ["--d" as string]: "0ms" }}
                >
                  <h3>GPU compositor on wgpu</h3>
                  <p>
                    Layers composite on the GPU through wgpu. Each layer can use
                    any of 29 blend modes.
                  </p>
                </article>
                <article
                  className="feat reveal"
                  style={{ ["--d" as string]: "50ms" }}
                >
                  <h3>80 effects, compiled on first use</h3>
                  <p>
                    Each effect shader compiles the first time you apply it to a
                    layer, not at launch.
                  </p>
                </article>
                <article
                  className="feat reveal"
                  style={{ ["--d" as string]: "100ms" }}
                >
                  <h3>Timeline and Bezier curves</h3>
                  <p>
                    You keyframe properties on a multi-track timeline and shape
                    the motion between keyframes with Bezier easing curves.
                  </p>
                </article>
                <article
                  className="feat reveal"
                  style={{ ["--d" as string]: "150ms" }}
                >
                  <h3>20 Live Shapes</h3>
                  <p>
                    Parametric shapes that stay editable after you place them.
                  </p>
                </article>
                <article
                  className="feat reveal"
                  style={{ ["--d" as string]: "200ms" }}
                >
                  <h3>Editorial typography and Font Importer</h3>
                  <p>
                    Set tracking, leading and paragraph wrap, and import your
                    own TTF or OTF fonts.
                  </p>
                </article>
                <article
                  className="feat reveal"
                  style={{ ["--d" as string]: "250ms" }}
                >
                  <h3>FFmpeg export and a cpal audio clock</h3>
                  <p>
                    Export goes through an FFmpeg sidecar. Playback is timed by
                    a cpal audio clock.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="section" id="effects" aria-labelledby="effects-h">
            <div className="wrap">
              <div className="section-head reveal">
                <h2 id="effects-h">80 effects across 9 categories.</h2>
                <p>
                  Effects live inside <code>assets/effects/</code> as
                  declarative TOML definitions paired with WGSL shaders, so you
                  can write or adjust effects without recompiling Mosyn Studio.
                </p>
              </div>

              <div className="effects-grid">
                <article
                  className="effect-card reveal"
                  style={{ ["--d" as string]: "0ms" }}
                >
                  <h3>Lazy shader compilation</h3>
                  <p>
                    Only effects applied to a layer are compiled by wgpu,
                    keeping startup light as your effect library grows.
                  </p>
                </article>
                <article
                  className="effect-card reveal"
                  style={{ ["--d" as string]: "70ms" }}
                >
                  <h3>TOML schema + WGSL code</h3>
                  <p>
                    Each effect pairs a parameter definition (<code>.toml</code>
                    ) with its GPU shader (<code>.wgsl</code>) inside{" "}
                    <code>assets/effects/</code>.
                  </p>
                </article>
              </div>

              <div
                className="cat-list reveal"
                style={{ ["--d" as string]: "100ms" }}
                aria-label="Effect categories"
              >
                {EFFECT_CATEGORIES.map((category) => (
                  <span key={category} className="cat-item">
                    {category}
                  </span>
                ))}
              </div>

              <div
                className="effects-cta reveal"
                style={{ ["--d" as string]: "130ms" }}
              >
                <Link
                  className="btn liquid-glass"
                  href="/docs/#custom-fonts-effects"
                >
                  Read Effects &amp; Fonts Guide
                </Link>
              </div>
            </div>
          </section>

          <section className="section" id="setup" aria-labelledby="setup-h">
            <div className="wrap">
              <div className="section-head reveal">
                <h2 id="setup-h">Download or build it yourself.</h2>
                <p>
                  Windows builds are published on GitHub Releases (
                  <code>{RELEASE_INFO.archive}</code>
                  {RELEASE_INFO.size ? `, ${RELEASE_INFO.size}` : ""}) and
                  include both <code>Mosyn.exe</code> and{" "}
                  <code>MosynMCP.exe</code>. To build from source you need the
                  Rust toolchain.
                </p>
              </div>

              <div className="setup">
                <dl className="reqs reveal" style={{ ["--d" as string]: "0ms" }}>
                  <div>
                    <dt>System</dt>
                    <dd>Windows 10 or 11, x64</dd>
                  </div>
                  <div>
                    <dt>Graphics</dt>
                    <dd>DirectX 12 or Vulkan, through wgpu</dd>
                  </div>
                  <div>
                    <dt>Export</dt>
                    <dd>FFmpeg in PATH</dd>
                  </div>
                  <div>
                    <dt>Release</dt>
                    <dd>
                      {RELEASE_INFO.version}
                      {RELEASE_INFO.size ? ` (${RELEASE_INFO.size})` : ""}
                    </dd>
                  </div>
                  <div>
                    <dt>Portable</dt>
                    <dd>{RELEASE_INFO.binaries}</dd>
                  </div>
                  <div>
                    <dt>License</dt>
                    <dd>MIT</dd>
                  </div>
                </dl>

                <div
                  className="code reveal"
                  style={{ ["--d" as string]: "70ms" }}
                >
                  <div className="code-head">
                    <span>Build commands</span>
                    <CopyButton targetId="buildCmd" label="Copy commands" />
                  </div>
                  <pre
                    id="buildCmd"
                    tabIndex={0}
                    role="region"
                    aria-label="Build commands"
                  >{`git clone ${SITE_LINKS.repo}.git
cd mosyn-studio
cargo build --release -p dm-app
# Output: target/release/Mosyn.exe`}</pre>
                </div>
              </div>
            </div>
          </section>

          <SiteFooter mode="home" />
        </div>
      </main>
    </>
  );
}
