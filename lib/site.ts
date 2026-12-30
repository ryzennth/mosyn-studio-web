export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/mosyn-studio-web" : "";

export function assetUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export const SITE_LINKS = {
  repo: "https://github.com/ryzennth/mosyn-studio",
  releases: "https://github.com/ryzennth/mosyn-studio/releases/latest",
  issues: "https://github.com/ryzennth/mosyn-studio/issues",
  discord: "https://discord.gg/7YWGY32xYR",
} as const;

export const RELEASE_INFO = {
  version: "v1.0.0",
  archive: "MosynStudio-v1.0.0-windows-x64.zip",
  size: "11.10 MB",
} as const;

export const HERO_COPY = {
  headline: "Motion graphics editor for Windows.",
  subheadline:
    "Mosyn Studio is a native Rust app that renders on the GPU through wgpu. It has a multi-track timeline with Bezier easing, 80 effects, and export through FFmpeg.",
} as const;

export const EFFECT_CATEGORIES = [
  "Color & Light",
  "Blur & Sharpen",
  "Distort & Warp",
  "Move & Transform",
  "Stylize",
  "Procedural",
  "Matte / Mask / Key",
  "Repeat & Echo",
  "Utility / Copy Background",
] as const;

export const KEYBOARD_SHORTCUTS = [
  { keys: ["Space"], action: "Play or pause preview playback." },
  { keys: ["J", "K", "L"], action: "Shuttle reverse, pause, or play forward." },
  { keys: ["←", "→"], action: "Step backward or forward along the timeline." },
  { keys: ["Ctrl+Z"], action: "Undo the last action." },
  { keys: ["Ctrl+Shift+Z", "Ctrl+Y"], action: "Redo the undone action." },
  { keys: ["Ctrl+S"], action: "Save the current project." },
  { keys: ["Ctrl+D"], action: "Duplicate selected layer(s)." },
  { keys: ["Ctrl+G"], action: "Group selected layers." },
  { keys: ["Ctrl+Shift+G"], action: "Ungroup the selected group." },
  { keys: ["Shift+Click"], action: "Select a contiguous range of layers." },
  { keys: ["Ctrl+Click"], action: "Toggle individual layers in a multi-selection." },
  { keys: ["Esc"], action: "Deselect layers or dismiss open pop-ups." },
  { keys: ["Del"], action: "Delete selected layer(s) or keyframes." },
] as const;

export const EXPORT_FORMATS = [
  {
    format: "MP4 (H.264)",
    notes:
      "General delivery, social video, and broad device compatibility. Keep bitrate matched to resolution and frame rate (higher motion or grain benefits from higher bitrate).",
  },
  {
    format: "WebM (VP9)",
    notes:
      "Web embeds and lightweight motion loops with strong compression efficiency. Increase quality settings if gradients show banding.",
  },
  {
    format: "GIF",
    notes:
      "Short, silent previews and README demos. Keep duration brief and resolution modest to avoid oversized files.",
  },
  {
    format: "PNG Sequence",
    notes:
      "Frame-by-frame compositing, alpha transparency, or handing frames off to another editor without re-encoding loss.",
  },
  {
    format: "M4A (AAC)",
    notes:
      "Audio-only export for voiceovers, music mixes, or checking timing separately from video.",
  },
] as const;

export const DOCS_TOC = [
  { id: "quick-start", label: "Quick Start" },
  { id: "workspace-tour", label: "Workspace Tour" },
  { id: "keyboard-shortcuts", label: "Keyboard Shortcuts" },
  { id: "export-guide", label: "Export Guide" },
  { id: "custom-fonts-effects", label: "Custom Fonts & Effects" },
  { id: "storage-troubleshooting", label: "Storage & Troubleshooting" },
] as const;
