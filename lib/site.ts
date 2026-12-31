export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/mosyn-studio-web" : "";

export function assetUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

export const SITE_LINKS = {
  repo: "https://github.com/ryzennth/mosyn-studio",
  releases: "https://github.com/ryzennth/mosyn-studio/releases/latest",
  allReleases: "https://github.com/ryzennth/mosyn-studio/releases",
  issues: "https://github.com/ryzennth/mosyn-studio/issues",
  mcpSetupSpec:
    "https://github.com/ryzennth/mosyn-studio/blob/main/docs/MCP_SETUP.md",
  xmlTemplateSpec:
    "https://github.com/ryzennth/mosyn-studio/blob/main/docs/XML_TEMPLATE.md",
  pluginStandardSpec:
    "https://github.com/ryzennth/mosyn-studio/blob/main/docs/PLUGIN_STANDARD.md",
  pluginRegistrySpec:
    "https://github.com/ryzennth/mosyn-studio/blob/main/plugins/README.md",
  discord: "https://discord.gg/7YWGY32xYR",
} as const;

export const RELEASE_INFO = {
  version: "v1.4.1",
  archive: "MosynStudio-v1.4.1-windows-x64.zip",
  // Verified from GitHub release API: 19,292,149 bytes (18.40 MiB).
  size: "18.40 MB",
  binaries: "Mosyn.exe + MosynMCP.exe + assets/",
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
  { keys: ["←", "→"], action: "Step backward or forward 1 frame." },
  {
    keys: ["↑", "↓"],
    action:
      "Jump to selected layer end or start (or composition end or start).",
  },
  { keys: ["F11", "Esc"], action: "Toggle or exit Fullscreen Preview." },
  { keys: ["Ctrl+O", "Ctrl+S"], action: "Open or save a .dmproj project bundle." },
  { keys: ["Ctrl+Shift+E"], action: "Export current frame as PNG." },
  { keys: ["Ctrl+Z"], action: "Undo the last action." },
  { keys: ["Ctrl+Shift+Z", "Ctrl+Y"], action: "Redo the undone action." },
  {
    keys: ["Ctrl+C", "Ctrl+V"],
    action: "Copy or paste the selected keyframe at the playhead.",
  },
  { keys: ["Ctrl+D"], action: "Duplicate selected layer(s)." },
  { keys: ["Ctrl+G"], action: "Group selected layers." },
  { keys: ["Ctrl+Shift+G"], action: "Ungroup the selected group." },
  {
    keys: ["Shift+Click"],
    action:
      "Select a contiguous range of layers, or toggle multiple keyframes in the Timeline.",
  },
  { keys: ["Ctrl+Click"], action: "Toggle individual layers in a multi-selection." },
  { keys: ["Esc"], action: "Cancel modal or Eyedropper, or clear selection." },
  { keys: ["Del"], action: "Delete selected keyframe or layer(s)." },
  {
    keys: ["Ctrl+Wheel", "Shift+Wheel"],
    action: "Zoom or pan horizontally over the Timeline.",
  },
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

export const MCP_TOOL_GROUPS = [
  {
    group: "project & batch",
    summary:
      "create_project, open_project, save_project (defaults to <Documents>\\Mosyn Studio\\Projects\\ when --root is unset), update_scene (incl. bookmarks), get_scene_info, list_layers, get_layer, batch_ops (single round-trip, 1x auto-save), probe_media, and collect_project_assets.",
  },
  {
    group: "layers & grouping",
    summary:
      "add_layer (shape, text, media, audio, null, camera; auto-probes audio duration), update_layer (intra-group parent_id), delete_layers, duplicate_layers (group-safe ID/parent remapping), reorder_layer, split_layer (root & nested, single Undo), group_layers (normal/mask/exclude), and ungroup_layer.",
  },
  {
    group: "animation, camera & style",
    summary:
      "set_transform, set_camera, set_keyframe, keyframe_effect_param, batch_keyframes (atomic + single Undo), get_keyframes, remove_keyframe, measure_text, set_text (highlight padding/radius & typewriter range), set_fill_or_blend (incl. media_fill_mode), set_audio (gain/muted/fade), set_edge_style, set_gradient, set_shape_params, and list_fonts.",
  },
  {
    group: "effects & presets",
    summary:
      "list_effects (min/max/default/unit/animatable metadata), add_effect (strict param validation), update_effect_param, remove_effect, list_presets, apply_effect_preset, save_preset, and delete_preset.",
  },
  {
    group: "xml_template",
    summary:
      "import_xml_template and export_xml_template for <mosyn-template version=\"1\"> files.",
  },
  {
    group: "history",
    summary: "undo and redo.",
  },
  {
    group: "render & export",
    summary:
      "render_preview_frame, render_filmstrip (up to 16 timestamps), export_frame_png (optional straight-alpha transparency), and export_media (mp4, webm, gif, png_sequence, m4a via FFmpeg). Preview, filmstrip, and frame tools support inline return_image PNG blocks.",
  },
] as const;

export const DOCS_TOC = [
  { id: "quick-start", label: "Quick Start" },
  { id: "workspace-tour", label: "Workspace Tour" },
  { id: "keyboard-shortcuts", label: "Keyboard Shortcuts" },
  { id: "export-guide", label: "Export Guide" },
  { id: "custom-fonts-effects", label: "Custom Fonts & Effects" },
  { id: "plugin-standard", label: "Plugin Standard" },
  { id: "mcp-server", label: "MCP Server" },
  { id: "xml-templates", label: "XML Templates" },
  { id: "storage-troubleshooting", label: "Storage & Troubleshooting" },
] as const;
