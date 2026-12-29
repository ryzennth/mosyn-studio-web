# DESIGN.md — Universal Design Direction

Companion file to **`anti-slop`** (`miqdadbadjuber/anti-slop`).
`anti-slop` acts as the **filter** (rejecting generic AI UI, copy, and code noise); this file supplies the **visual direction** so output has a clear, intentional point of view instead of falling back to plain defaults.

> **How to reuse across projects:** Copy this file into a project root and fill out the **Project Overrides** table at the bottom. Everything above it stays consistent as the baseline.

---

## 1. Design Philosophy

- **Function carries the aesthetic.** Precision, alignment, and contrast do the heavy lifting—never decorative gradients, glowing borders, or filler cards.
- **Quiet chrome, vivid content.** Workspace surfaces stay neutral and calm so the user's actual work (canvas, data, imagery, copy, code) holds the focus.
- **Tactile clarity over visual noise.** Every interactive element must look unmistakably interactive and respond instantly with clear hover, focus, active, and disabled states.
- **Earned complexity.** Only add a border, shadow, badge, or icon when it removes ambiguity or speeds up recognition.

---

## 2. Color System (Surface-First Neutrals + One Accent)

Define colors semantically—never hardcode random hex values inside components.

### Default Dark Palette (Creative Tools, Editors, Dev Tools)
| Token | Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#0E0F12` | Deepest backdrop / viewport surround |
| `--bg-surface` | `#16181D` | Primary panels, sidebars, cards |
| `--bg-elevated` | `#1E2128` | Modals, popovers, dropdowns, hovered rows |
| `--bg-input` | `#111318` | Text fields, numeric scrubbers, search inputs |
| `--border-subtle` | `#262A33` | Hairline structural dividers (1px) |
| `--border-strong` | `#3A404D` | Active control outlines, hover card edges |
| `--text-primary` | `#ECEEF2` | Titles, primary labels, active values |
| `--text-secondary` | `#9CA3B2` | Supporting metadata, inactive tabs, hints |
| `--text-muted` | `#666E7F` | Placeholders, disabled labels, ruler ticks |

### Default Light Palette (Docs, Editorial, Reading-First Web)
| Token | Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#FAFAFB` | Page background |
| `--bg-surface` | `#FFFFFF` | Cards, panels, sheets |
| `--bg-elevated` | `#F3F4F6` | Subtle wells, hovered rows, table headers |
| `--border-subtle` | `#E4E6EB` | Hairline dividers |
| `--border-strong` | `#C7CCD6` | Input borders, hover outlines |
| `--text-primary` | `#111318` | Headlines, body copy |
| `--text-secondary` | `#525866` | Captions, metadata, secondary actions |
| `--text-muted` | `#8A909E` | Placeholders, disabled states |

### Accent & Semantic Colors
- **One primary accent per project** (pick in Project Overrides). Default: `#3B82F6` (clean cobalt) or `#6366F1` (studio indigo) — used **sparingly** for primary CTAs, active playhead/selection rings, focus outlines, and checked toggles.
- **Avoid rainbow UI** and avoid default purple-to-pink hero gradients.
- Semantic states only when signaling real state:
  - Success: `#22C55E` (dark) / `#16A34A` (light)
  - Warning: `#F59E0B` (dark) / `#D97706` (light)
  - Danger: `#EF4444` (dark) / `#DC2626` (light)
- **Contrast floor:** body text >= `4.5:1`; large headings and UI icons >= `3:1`.

---

## 3. Typography

- **Primary UI Font:** Clean neo-grotesk or geometric sans (`Inter`, `Geist`, `Plus Jakarta Sans`, or OS native UI sans).
- **Monospace Font (numbers, timecodes, code, hex values):** `JetBrains Mono` / `Geist Mono` / tabular numerals (`tabular-nums`) so numbers never jitter when scrubbing or ticking.
- **Scale & Hierarchy (clear jump, tight discipline):**
  - Display / Hero (marketing pages only): `40–56px`, weight `700`, line-height `1.08`, tracking `-0.03em`
  - Page Title / Modal Header: `20–24px`, weight `600`, line-height `1.25`, tracking `-0.015em`
  - Section Heading: `14–15px`, weight `600`, line-height `1.35`
  - Body / Primary UI Label: `13–14px` (desktop apps) / `15–16px` (web), weight `400–500`, line-height `1.5`
  - Meta / Badge / Ruler Tick: `11–12px`, weight `500`, line-height `1.3`
- **Hard rules:**
  - Never use sub-`11px` unreadable labels.
  - Never stretch text across an entire ultra-wide monitor (cap prose lines at `60–72ch`).
  - Always use `text-overflow: ellipsis` or clean wrapping—never clip titles into single letters.

---

## 4. Spacing, Layout & Density

Use a strict **`4px` base grid** (`4, 8, 12, 16, 20, 24, 32, 48, 64`).

- **No overlapping layouts:** Never squeeze fixed-width media + text + multiple action buttons into one narrow horizontal row. Use vertical card grids or explicit flex/grid columns that reflow cleanly.
- **Consistent card anatomy (dashboards / project lists):**
  1. Media/preview slot on top (locked aspect ratio, e.g., `16:9`).
  2. Full-width title + 1 compact metadata line in the middle.
  3. Clean action row at the bottom (primary action on the left, icon actions spaced evenly on the right).
- **Radius scale (pick one calm level and stick to it):**
  - Controls/inputs/buttons: `6px`
  - Cards/panels/popovers: `8–10px`
  - Modals/app icons: `12px` (or squircle for OS icon)
  - Pills/badges: `999px`
- **Depth strategy:** On dark UIs, separate layers with **surface luminance steps + `1px` subtle borders** instead of heavy drop shadows. Reserve soft shadows strictly for floating overlays (modals, dropdowns, tooltips).
- **Reflow check:** Every screen must hold up with zero overlap or clipping at both **`1280×720`** and **`1920×1080`** (and **`390×844`** for web/mobile views).

---

## 5. Iconography & Assets

- **Icon set:** **Lucide** across all projects (stroke `1.5–1.75`, uniform optical sizing: `14px` dense controls, `16px` buttons/menus, `18–20px` headers).
- **No emoji as UI chrome.** Use Lucide icons or clean custom marks.
- **No missing glyphs / raw ASCII arrows (`↑ ↓ ◇`)** where an icon font or vector belongs.
- **Every icon-only button requires a tooltip** (include keyboard shortcut when applicable, e.g., `Undo (Ctrl+Z)`).

---

## 6. Interaction, Motion & Feedback

- **States required on every control:** default, hover, focus-visible ring, active/pressed, and disabled.
- **Immediate motion feel:** micro-transitions `120–180ms` with crisp ease-out (`cubic-bezier(0.2, 0.8, 0.2, 1)`). Zero sluggish bounce or gratuitous floating animations.
- **Direct manipulation where valuable:** drag-and-drop reordering shows a crisp insertion line + reduced opacity on the dragged item; scrubbing updates live without blocking input.
- **Keyboard safety:** single-key shortcuts (`Space`, `J/K/L`, `Del`, etc.) **must yield** whenever a text input or search box has focus.
- **Destructive actions** (`Delete`, `Clear Cache`, `Reset`) use danger styling and require confirmation or full Undo support.

---

## 7. Copywriting & Microcopy

- Plain, concrete, human language—zero corporate hype, buzzwords, or filler ("Next-Gen", "Supercharge", "Seamless AI-Powered Experience").
- Buttons name the exact action: `New Project`, `Export Video`, `Import Font`, `Clear Cache`.
- Empty states explain *what goes here* and give *one clear next action*—no fake stats, fake testimonials, or invented metrics.
- Error messages state what went wrong and how to fix it in one sentence.

---

## 8. Working With `anti-slop`

- Run **`anti-slop`** in `during` mode when building new UI, and `after` mode when auditing existing screens.
- Use this **`DESIGN.md`** as the single source of visual direction; let `anti-slop` reject generic fallbacks and enforce the Delivery Gate PASS/FAIL report.
- Never silently invent brand names, fake dashboard metrics, placeholder links, or third-party assets.

---

## 9. Project Overrides (Fill Per Project)

| Field | Value (Example: Mosyn Studio) |
| --- | --- |
| **Product Name** | `Mosyn Studio` |
| **Platform / Stack** | Desktop native (`eframe` / `egui` + `wgpu`) |
| **Default Theme** | Dark (`--bg-canvas: #0E0F12`) + optional Desaturated Gray |
| **Primary Accent** | `#6366F1` (Studio Indigo) or project-specific hex |
| **UI Font / Mono Font** | System sans + Lucide embedded icon font / tabular mono for timecode |
| **Density** | Compact-comfortable (motion editor workspace) |
| **Brand Mark** | Film reel + flowing motion ribbon (`assets/icon.png` / `assets/icon.ico`) |
| **Key Breakpoints** | `1280×720` min desktop, `1920×1080` full studio |
