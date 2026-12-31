import { SITE_LINKS } from "@/lib/site";

export type ChangeCategory = "Added" | "Fixed" | "Improved";

export interface ChangeGroup {
  category: ChangeCategory;
  items: readonly string[];
}

export interface ChangelogRelease {
  version: string;
  date: string;
  isLatest?: boolean;
  summary: string;
  releaseUrl: string;
  groups: readonly ChangeGroup[];
}

/**
 * Structured release history for /changelog.
 * Add new versions at the top of this array and move `isLatest: true` to the newest entry.
 */
export const CHANGELOG_RELEASES: readonly ChangelogRelease[] = [
  {
    version: "v1.4.1",
    date: "31 Des 2026",
    isLatest: true,
    summary:
      "MosynMCP.exe expanded from 38 to 49 tools with batch_ops, render_filmstrip, inline return_image PNG blocks, editor parity tools, strict effect validation, and group-safe layer operations. Portable archive: 18.40 MB (SHA-256 published alongside the release).",
    releaseUrl: `${SITE_LINKS.repo}/releases/tag/v1.4.1`,
    groups: [
      {
        category: "Added",
        items: [
          "MosynMCP.exe Stage 3 speed and inspection tools (38 to 49 tools, backwards-compatible): batch_ops (single round-trip with 1x deferred auto-save), get_layer (full snapshot including nested groups), probe_media, and render_filmstrip (contact sheet up to 16 timestamps in one PNG grid).",
          "Inline MCP image blocks: added return_image: true support to render_preview_frame, export_frame_png, and render_filmstrip (emits standard image/png base64 content blocks).",
          "Editor parity tools: update_scene (metadata and bookmarks), set_audio (gain, muted, fade_in_ms, fade_out_ms), set_edge_style (stroke, drop_shadow, glow), set_gradient, set_shape_params, save_preset, and delete_preset.",
          "Extended layer controls: added bg_highlight_pad_x, bg_highlight_pad_y, bg_highlight_radius, typewriter_start, and typewriter_end to set_text, plus media_fill_mode to add_layer and set_fill_or_blend.",
        ],
      },
      {
        category: "Fixed",
        items: [
          "Strict add_effect parameter validation rejects unknown or typo parameter names with explicit errors listing valid parameters instead of silently ignoring them.",
          "Group-safe duplicate_layers and nested layer ops: added deep ID allocation (next_element_id_deep) and recursive child ID and internal parent pointer remapping; delete_layers, duplicate_layers, and reorder_layer now work inside nested groups.",
          "Auto-probed audio layers and transform warnings: add_layer(audio) automatically probes duration (reporting probe_warning on failure), and set_transform warns via animated_warning when editing base values of already-keyframed properties.",
          "Auto-save performance and docs: added fonts_dirty tracking to avoid redundant font bundling scans on non-text mutations, deferred auto-save in batch_ops, and updated docs/MCP_SETUP.md from 26 to 49 tools.",
        ],
      },
    ],
  },
  {
    version: "v1.4.0",
    date: "31 Des 2026",
    summary:
      "Real Dashboard project thumbnails, Audio gain/mute/fade controls with FFmpeg afade export filters, multi-keyframe Timeline selection, GitHub Actions CI/CD, and MosynMCP.exe Stage 2 (34 to 38 tools).",
    releaseUrl: `${SITE_LINKS.repo}/releases/tag/v1.4.0`,
    groups: [
      {
        category: "Added",
        items: [
          "Real Dashboard project thumbnails (dm-app): automatically renders aspect-correct offscreen preview thumbnails (max side 360px) into cache/thumbnails/<id>.png on save with mtime-based texture cache invalidation and wireframe fallback.",
          "Audio controls and fade filters (dm-core, dm-media, dm-app): added fade_in_ms and fade_out_ms on SceneElement, compact Audio controls in the Inspector (Volume 0% to 200%, Mute toggle, Fade In/Out ms), and FFmpeg afade=t=in / afade=t=out export filter wiring.",
          "Multi-keyframe Timeline selection (dm-app): added Shift+Click multi-keyframe toggle, coordinated drag shifting across selected keyframes on the same layer, and atomic multi-keyframe deletion.",
          "GitHub Actions CI/CD (.github/workflows/): added ci.yml (windows-latest: plugins/registry.json check, FFmpeg setup, cargo check / cargo test --workspace) and release.yml (automated v* tag build, flat portable .zip + .sha256, and GitHub Release publishing).",
          "MosynMCP.exe Stage 2 tools (34 to 38 tools, backwards-compatible): export_frame_png (optional straight-alpha transparency), split_layer (root and nested groups, project_ms/local_ms, single Undo), list_presets, and apply_effect_preset (single Undo with unique instance_ids).",
        ],
      },
      {
        category: "Improved",
        items: [
          "LRU video frame cache (dm-media): upgraded VideoFrameCache::get_or_decode to true LRU touch-on-hit eviction and increased default SceneMediaLoader cache capacity from 24 to 96 frames for smoother MP4 timeline scrubbing.",
        ],
      },
    ],
  },
  {
    version: "v1.3.1",
    date: "30 Des 2026",
    summary:
      "Patch release fixing Dashboard card row overflow across window sizes and displaying real project titles in the Recent Projects strip.",
    releaseUrl: `${SITE_LINKS.repo}/releases/tag/v1.3.1`,
    groups: [
      {
        category: "Fixed",
        items: [
          "Dashboard card row overflow: fixed bottom card action row width math and frame stroke/scrollbar reserve so project cards wrap cleanly into balanced rows without right-edge clipping across window sizes.",
          "Recent Projects display titles: resolved .dmproj entries in the Dashboard Recent Projects strip to their real project title from the project index instead of raw UUID filenames (keeping the full path in tooltip).",
        ],
      },
    ],
  },
  {
    version: "v1.3.0",
    date: "30 Des 2026",
    summary:
      "Shared default projects folder with direct .dmproj open, Plugin Standard (API v1) and offline-first Plugin Store (dm-plugins), Fullscreen Preview (F11), keyframe copy/paste, child layer effects inside groups, and dynamic multi-clip M4A export.",
    releaseUrl: `${SITE_LINKS.repo}/releases/tag/v1.3.0`,
    groups: [
      {
        category: "Added",
        items: [
          "Shared default projects folder (<Documents>\\Mosyn Studio\\Projects\\, customizable in Settings) shared by Mosyn.exe and MosynMCP.exe, with Dashboard auto-scan, Refresh, Open Project..., Open Projects Folder, Recent Projects strip (max 10), Ctrl+O shortcut, drag-and-drop .dmproj, and CLI launch (Mosyn.exe path\\to\\project.dmproj).",
          "Plugin Standard (API v1) and offline-first Plugin Store (crates/dm-plugins): mosyn-plugin.toml manifest (effect, sidecar_tool, template_pack, script_pack, font_pack), pure-Rust FIPS 180-4 SHA-256 verifier, zip-slip and size-guarded installer, PluginRegistry, StoreCatalog client, JSON-RPC 2.0 sidecar_tool host runner, starter plugin scaffolding, docs/PLUGIN_STANDARD.md, plugins/registry.json, and example warm_vintage_effect plugin.",
          "Editor navigation and preview: ArrowUp/ArrowDown jump to selected layer end/start (or composition end/start), smooth playback timeline auto-follow with lookahead, Fullscreen Preview (F11 / Esc) with floating transport bar up to 1920x1080, and keyframe copy/paste (Ctrl+C / Ctrl+V).",
          "Refreshed README.md and CONTRIBUTING.md with the 8-crate architecture overview, links to docs/PLUGIN_STANDARD.md, docs/MCP_SETUP.md, and docs/XML_TEMPLATE.md, and updated keyboard shortcuts.",
        ],
      },
      {
        category: "Fixed",
        items: [
          "Child layer effects inside groups: encode_group_into_layer() in dm-render now executes each child element's enabled effect stack (including Dual Kawase / Edge Blur and backdrop reads) in isolated scratch buffers for Normal, Mask, and Exclude groups.",
          "Dynamic M4aAudio multi-clip export: replaced hardcoded [1:a]..[4:a] stream replacement with build_audio_filter_complex_with_offset(..., 0) so audio-only exports work reliably with 5+ audio clips.",
        ],
      },
    ],
  },
  {
    version: "v1.2.0",
    date: "30 Des 2026",
    summary:
      "MCP Server expanded to 34 tools, Export Current Frame (PNG), live .dmproj hot-reload, media/audio/font fixes, and 59/59 workspace tests passing.",
    releaseUrl: `${SITE_LINKS.repo}/releases/tag/v1.2.0`,
    groups: [
      {
        category: "Added",
        items: [
          "MosynMCP.exe expanded to 34 tools: set_camera (camera_type, fov, DoF, fog), keyframe_effect_param per instance_id, atomic batch_keyframes with single Undo, get_keyframes, measure_text (line_box vs glyph_bounds), undo/redo, and collect_project_assets.",
          "Recursive intra-group parenting (parent_id) with cycle validation across Scene::set_parent, resolve_world_matrix, and MCP update_layer.",
          "Export Current Frame as PNG at the playhead (Ctrl+Shift+E) with optional transparent alpha and linear premultiplied to straight sRGB RGBA8 conversion.",
          "Live Sync hot-reload in Mosyn.exe paired with atomic MOSYN_AUTO_SAVE in MosynMCP.exe so external .dmproj edits appear without losing playhead, zoom, or scroll.",
          "Pexels Stock Media Browser (BYOK) caching downloaded photos/videos locally under %LOCALAPPDATA%\\Mosyn\\media_cache\\pexels\\.",
          "Preview resolution scale (Full / Half / Quarter), collapsible Inspector and Timeline panels, Touch-Friendly Targets mode, periodic autosave recovery, and Collect Assets / Relink Missing Media.",
        ],
      },
      {
        category: "Fixed",
        items: [
          "Imported PNG and MP4 media now bind to real wgpu textures (GpuMediaTexture + SceneMediaLoader) instead of white fallback boxes.",
          "Late-start audio export truncation resolved by replacing -shortest with explicit -t and FFmpeg -filter_complex (atrim, adelay, apad, amix).",
          "Recursive font bundling, preview sync, and asset collection now traverse nested groups (Group, Mask Group, Exclude Group).",
          "set_text(color) syncs solid fill_color immediately while preserving Gradient and Media fills.",
          "Short png_sequence exports honor exact duration when auto_duration is false (no forced 1000ms floor).",
          "FFmpeg preflight checks verify executable path, rawvideo demuxer, and target encoder before encoding begins.",
        ],
      },
      {
        category: "Improved",
        items: [
          "Release Mosyn.exe builds use windows_subsystem = \"windows\" (no stray console window) while MosynMCP.exe stays a separate console stdio binary.",
          "list_effects now returns richer parameter metadata (name, min, max, default, unit, animatable).",
          "Timeline keyframe selection and dragging require layer focus and matching active property or effect context.",
        ],
      },
    ],
  },
  {
    version: "v1.1.0",
    date: "30 Des 2026",
    summary:
      "Introduced MosynMCP.exe for AI coding agent integration, Open XML Templates import/export, and project synchronization foundations.",
    releaseUrl: `${SITE_LINKS.repo}/releases`,
    groups: [
      {
        category: "Added",
        items: [
          "MCP Server (MosynMCP.exe) over stdio JSON-RPC 2.0 wrapping dm-core, dm-storage, dm-render, and dm-media with path confinement (--root / MOSYN_MCP_ROOT), overwrite guards, and stderr-only logging.",
          "Open XML Template import and export (<mosyn-template version=\"1\">) powered by pure-Rust quick-xml with lossless round-trip for scenes, groups, transforms, keyframes, easing curves, gradients, blend modes, typography, and effects.",
          "XML parser security limits: 16 MiB size cap, max nesting depth 64, max 50,000 elements, XXE/DOCTYPE rejection, and finite numeric validation.",
          "Desktop UI actions for Import XML Template and Export XML Template, assigning a fresh project UUID on import.",
          "Setup documentation for Antigravity, Claude Desktop, and Cursor alongside XML template specification docs.",
        ],
      },
    ],
  },
  {
    version: "v1.0.0",
    date: "29 Des 2026",
    summary:
      "First public Windows x64 release of Mosyn Studio: offline-first Rust + wgpu motion graphics editor with 80 effects and FFmpeg export.",
    releaseUrl: `${SITE_LINKS.repo}/releases`,
    groups: [
      {
        category: "Added",
        items: [
          "Modular pure-Rust workspace (dm-core, dm-storage, dm-render, dm-media, dm-script, dm-app) shipping Mosyn.exe with linear premultiplied Rgba16Float wgpu compositor and 29 blend modes.",
          "80 original data-driven .toml + .wgsl effects across 9 categories with lazy GPU pipeline compilation.",
          "14 bundled SIL OFL 1.1 font families with dynamic scale-aware font atlas buckets (24px to 384px) plus custom TTF/OTF Font Importer.",
          "MSAA 4x vector tessellation, multi-pass Dual Kawase blur pyramid, 20 parametric Live Shapes, and freehand Drawing layers (Pen, Brush, Eraser).",
          "Multi-track Timeline with Ctrl+Wheel cursor-anchored zoom, magnetic snapping, Bezier graph editor, unified Z-order, Multi-select, Group, Mask Group, and Exclude Group.",
          "Interactive 8-handle + rotate bounding box, GPU Eyedropper, lock-free cpal audio clock, FFmpeg export worker (MP4, WebM, GIF, PNG Sequence, M4A), and atomic local .dmproj storage.",
        ],
      },
    ],
  },
] as const;
