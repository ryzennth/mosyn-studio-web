import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { DocsToc } from "@/components/DocsToc";
import { SiteFooter } from "@/components/SiteFooter";
import {
  EXPORT_FORMATS,
  KEYBOARD_SHORTCUTS,
  MCP_TOOL_GROUPS,
  RELEASE_INFO,
  SITE_LINKS,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation: Mosyn Studio",
  description:
    "User guide for Mosyn Studio on Windows: quick start, workspace tour, keyboard shortcuts, export formats, custom fonts and effects, MCP server, XML templates, and troubleshooting.",
};

export default function DocsPage() {
  return (
    <>
      <div className="docs-shell">
        <DocsToc />

        <main id="main" className="docs-article">
          <div className="docs-hero reveal">
            <h1>Documentation</h1>
            <p>
              Setup, workspace controls, keyboard shortcuts, export options, and
              file paths for Mosyn Studio on Windows.
            </p>
          </div>

          <section
            className="doc-section reveal"
            id="quick-start"
            aria-labelledby="qs-h"
          >
            <h2 id="qs-h">Quick Start</h2>
            <p>
              Download the latest release archive from{" "}
              <a
                className="text-link"
                href={SITE_LINKS.releases}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Releases
              </a>{" "}
              and set up FFmpeg for media decoding and export.
            </p>

            <h3>1. Extract the release archive</h3>
            <ol className="doc-steps">
              <li>
                Download <code>{RELEASE_INFO.archive}</code>
                {RELEASE_INFO.size ? ` (${RELEASE_INFO.size})` : ""} from the
                Releases page.
              </li>
              <li>
                Extract the zip into a folder you control (for example{" "}
                <code>C:\Apps\MosynStudio\</code>).
              </li>
              <li>
                Keep the <code>assets/</code> folder directly next to{" "}
                <code>Mosyn.exe</code> and <code>MosynMCP.exe</code>. Do not
                move either executable out on its own, or built-in fonts and
                effects will not load.
              </li>
              <li>
                Launch <code>Mosyn.exe</code> to open the editor, pass a project
                path directly (<code>Mosyn.exe path\to\project.dmproj</code>),
                or point an MCP client at <code>MosynMCP.exe</code>.
              </li>
            </ol>

            <div className="doc-note">
              <strong>Folder layout:</strong> ensure your extracted directory
              places <code>Mosyn.exe</code>, <code>MosynMCP.exe</code>, and{" "}
              <code>assets/</code> together in the same parent folder.
            </div>

            <h3>Shared Projects Folder</h3>
            <p>
              Starting in v1.3.0, <code>Mosyn.exe</code> and{" "}
              <code>MosynMCP.exe</code> share one default projects directory:{" "}
              <code>&lt;Documents&gt;\Mosyn Studio\Projects\</code>{" "}
              (customizable in Settings). Open any <code>.dmproj</code> file
              using <strong>Open Project</strong> (<kbd>Ctrl+O</kbd>),
              drag-and-drop onto the Dashboard or Editor, or CLI launch:
            </p>
            <div className="code">
              <div className="code-head">
                <span>Open a project from CLI</span>
                <CopyButton targetId="cmdOpenCli" label="Copy" />
              </div>
              <pre
                id="cmdOpenCli"
                tabIndex={0}
                role="region"
                aria-label="Open a project from CLI"
              >{`Mosyn.exe "C:\\Users\\YOU\\Documents\\Mosyn Studio\\Projects\\intro.dmproj"`}</pre>
            </div>

            <h3>2. Install FFmpeg on Windows</h3>
            <p>
              Mosyn Studio uses FFmpeg as an external sidecar for video and
              audio export. Install it with Winget in PowerShell or Windows
              Terminal, then reopen the terminal and verify the command works.
            </p>

            <div className="code">
              <div className="code-head">
                <span>Install FFmpeg (PowerShell)</span>
                <CopyButton targetId="cmdFfmpeg" label="Copy" />
              </div>
              <pre
                id="cmdFfmpeg"
                tabIndex={0}
                role="region"
                aria-label="Install FFmpeg commands"
              >{`winget install Gyan.FFmpeg
ffmpeg -version`}</pre>
            </div>
          </section>

          <section
            className="doc-section reveal"
            id="workspace-tour"
            aria-labelledby="wt-h"
          >
            <h2 id="wt-h">Workspace Tour</h2>
            <p>
              Mosyn Studio splits the desktop window into a project dashboard
              and a four-pane motion editor.
            </p>

            <ul className="doc-list">
              <li>
                <strong>Dashboard:</strong> auto-scans the shared default
                projects folder with real project preview thumbnails,{" "}
                <strong>Refresh</strong>, <strong>Open Project</strong>, and{" "}
                <strong>Open Projects Folder</strong>, plus a Recent Projects
                strip (up to 10 entries, resolved to real project titles).
              </li>
              <li>
                <strong>Layers:</strong> manage layer stacking order,
                visibility, selection, and grouping directly on the left pane.
                Enabled child layer effects now render inside{" "}
                <code>Normal</code>, <code>Mask</code>, and <code>Exclude</code>{" "}
                groups.
              </li>
              <li>
                <strong>GPU Preview Canvas:</strong> center wgpu viewport with
                resolution scale (<code>Full</code> / <code>Half</code> /{" "}
                <code>Quarter</code>), <strong>Fullscreen Preview</strong> (
                <kbd>F11</kbd> / <kbd>Esc</kbd>) with floating transport bar up
                to 1920x1080, zoom and pan, 8 resize handles plus rotation
                handle, Eyedropper color sampling, and click-outside
                deselection.
              </li>
              <li>
                <strong>Inspector:</strong> context panel on the right
                containing these tabs and controls:
                <ul className="doc-list doc-sublist">
                  <li>
                    <strong>Move &amp; Transform:</strong> XY pad, rotation
                    dial, and numeric scrubbers for position, scale, rotation,
                    and anchor values.
                  </li>
                  <li>
                    <strong>Text &amp; Font Browser:</strong> text content,
                    tracking, leading, paragraph wrap, and grouped font picker.
                  </li>
                  <li>
                    <strong>Color:</strong> fill and swatch controls paired with
                    the canvas Eyedropper.
                  </li>
                  <li>
                    <strong>Border &amp; Shadow:</strong> stroke width, border
                    color, and shadow offset/softness settings.
                  </li>
                  <li>
                    <strong>Blending:</strong> selector for all 29 standard
                    blend modes.
                  </li>
                  <li>
                    <strong>Audio:</strong> compact Volume (<code>0%</code> to{" "}
                    <code>200%</code>), Mute toggle, and Fade In/Out (ms) wired
                    to FFmpeg <code>afade</code> export filters.
                  </li>
                  <li>
                    <strong>Effects:</strong> pop-up browser that lets you
                    search and stack any of the 80 lazy-compiled shader effects
                    across 9 categories.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Timeline:</strong> bottom multi-track panel with
                vertical scrolling, smooth playback auto-follow with lookahead,{" "}
                <kbd>Ctrl+Scroll</kbd> zoom, <kbd>Shift+Scroll</kbd> pan,
                magnetic snapping, keyframe copy/paste (<kbd>Ctrl+C</kbd> /{" "}
                <kbd>Ctrl+V</kbd>), multi-keyframe selection (
                <kbd>Shift+Click</kbd>), Bezier Graph Editor for easing curves,{" "}
                <code>Group</code> / <code>Mask Group</code> /{" "}
                <code>Exclude Group</code> actions, and{" "}
                <code>Auto-duration</code>.
              </li>
            </ul>
          </section>

          <section
            className="doc-section reveal"
            id="keyboard-shortcuts"
            aria-labelledby="ks-h"
          >
            <h2 id="ks-h">Keyboard Shortcuts</h2>
            <p>
              Single-key playback shortcuts yield while a text field has focus.
            </p>

            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th scope="col">Shortcut</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {KEYBOARD_SHORTCUTS.map((row) => (
                    <tr key={row.action}>
                      <td>
                        {row.keys.map((key, idx) => (
                          <span key={key}>
                            {idx > 0 ? " / " : ""}
                            <kbd>{key}</kbd>
                          </span>
                        ))}
                      </td>
                      <td>{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            className="doc-section reveal"
            id="export-guide"
            aria-labelledby="eg-h"
          >
            <h2 id="eg-h">Export Guide</h2>
            <p>
              Mosyn Studio encodes renders through FFmpeg in the background.
              Choose the output format based on where the render will be used.
            </p>

            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th scope="col">Format</th>
                    <th scope="col">Best For &amp; Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {EXPORT_FORMATS.map((item) => (
                    <tr key={item.format}>
                      <td>
                        <strong>{item.format}</strong>
                      </td>
                      <td>{item.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              <strong>Quality and bitrate tips:</strong> test a short segment
              before exporting a long composition, avoid doubling bitrate far
              past source detail, and prefer PNG Sequence when you need lossless
              intermediate frames.
            </p>

            <h3>Export Current Frame (PNG)</h3>
            <p>
              Press <kbd>Ctrl+Shift+E</kbd> (or choose{" "}
              <strong>Export Current Frame</strong> in the toolbar) to save the
              exact frame at the playhead as a PNG image. Enable transparent
              alpha when needed; colors convert cleanly from linear
              premultiplied <code>Rgba16Float</code> to straight sRGB{" "}
              <code>RGBA8</code>.
            </p>
          </section>

          <section
            className="doc-section reveal"
            id="custom-fonts-effects"
            aria-labelledby="cfe-h"
          >
            <h2 id="cfe-h">Custom Fonts &amp; Effects</h2>

            <h3>Importing Custom Fonts</h3>
            <p>
              Mosyn Studio supports custom <code>.ttf</code> and{" "}
              <code>.otf</code> font files through the Font Importer.
            </p>
            <ol className="doc-steps">
              <li>
                Open the <strong>Text</strong> tab inside the Inspector and open
                the Font Browser.
              </li>
              <li>
                Import a local <code>.ttf</code> or <code>.otf</code> file.
                Imported fonts appear under the <strong>Imported</strong>{" "}
                category.
              </li>
              <li>
                When you save or share a project, Mosyn Studio bundles
                referenced fonts with the project so typography stays consistent
                on another machine.
              </li>
            </ol>

            <h3>Adding Custom Effects (TOML + WGSL)</h3>
            <p>
              Effects live inside <code>assets/effects/</code> next to{" "}
              <code>Mosyn.exe</code>. Each effect consists of a declarative{" "}
              <code>.toml</code> definition paired with a GPU shader written in{" "}
              <code>.wgsl</code>.
            </p>
            <ol className="doc-steps">
              <li>
                Open the <code>assets/effects/</code> directory alongside{" "}
                <code>Mosyn.exe</code> (or in the repo root when running from
                source).
              </li>
              <li>
                Add a matching pair of files: one <code>.toml</code> file
                defining the effect name, category, and parameters, and one{" "}
                <code>.wgsl</code> file implementing the shader pass.
              </li>
              <li>
                Relaunch Mosyn Studio or reopen the Effects browser. Because
                shaders are lazy-compiled, your new effect only compiles when
                applied to a layer.
              </li>
            </ol>
          </section>

          <section
            className="doc-section reveal"
            id="plugin-standard"
            aria-labelledby="ps-h"
          >
            <h2 id="ps-h">Plugin Standard (API v1) &amp; Plugin Store</h2>
            <p>
              Added in v1.3.0, the offline-first Plugin Store (
              <code>dm-plugins</code>) loads community extensions defined by a{" "}
              <code>mosyn-plugin.toml</code> manifest without recompiling{" "}
              <code>Mosyn.exe</code>.
            </p>

            <h3>Supported Plugin Kinds</h3>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th scope="col">Kind</th>
                    <th scope="col">Contents &amp; Behavior</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>effect</code>
                    </td>
                    <td>
                      <code>.wgsl</code> shader and <code>.toml</code> schema in{" "}
                      <code>effects/</code>, loaded into the GPU compositor for
                      live preview and export.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>sidecar_tool</code>
                    </td>
                    <td>
                      Standalone executable in <code>bin/</code> communicating
                      via newline-delimited JSON-RPC 2.0 over{" "}
                      <code>stdio</code> (<code>plugin/info</code>,{" "}
                      <code>plugin/run</code>).
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>template_pack</code>
                    </td>
                    <td>
                      Reusable Open XML <code>&lt;mosyn-template version=&quot;1&quot;&gt;</code>{" "}
                      files in <code>templates/</code>.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>script_pack</code>
                    </td>
                    <td>
                      Rhai expression presets (<code>.rhai</code>) in{" "}
                      <code>scripts/</code>.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>font_pack</code>
                    </td>
                    <td>
                      Openly licensed <code>.ttf</code>/<code>.otf</code> fonts
                      in <code>fonts/</code> with accompanying license files.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="doc-note">
              <strong>Security &amp; local install:</strong> packages are
              checked with a pure-Rust FIPS 180-4 SHA-256 verifier plus zip-slip
              and size guards. Test local folders through{" "}
              <strong>Plugins &gt; Installed &gt; Install Folder</strong>. Read
              the full spec in{" "}
              <a
                className="text-link"
                href={SITE_LINKS.pluginStandardSpec}
                target="_blank"
                rel="noopener noreferrer"
              >
                docs/PLUGIN_STANDARD.md
              </a>{" "}
              and the registry schema in{" "}
              <a
                className="text-link"
                href={SITE_LINKS.pluginRegistrySpec}
                target="_blank"
                rel="noopener noreferrer"
              >
                plugins/README.md
              </a>
              .
            </div>
          </section>

          <section
            className="doc-section reveal"
            id="mcp-server"
            aria-labelledby="mcp-h"
          >
            <h2 id="mcp-h">MCP Server (MosynMCP.exe)</h2>
            <p>
              <code>{RELEASE_INFO.archive}</code> ships with{" "}
              <code>MosynMCP.exe</code>, a standalone console{" "}
              <code>stdio</code> binary separate from the windowless desktop GUI{" "}
              <code>Mosyn.exe</code>. It speaks JSON-RPC 2.0 over{" "}
              <code>stdio</code> (logs go strictly to <code>stderr</code>) and
              exposes <strong>49 tools</strong> so AI coding agents such as
              Antigravity, Claude Desktop, and Cursor can create, inspect,
              animate, preview, and export projects directly.
            </p>

            <div className="doc-note">
              <strong>Live Sync &amp; Safety:</strong>{" "}
              <code>MOSYN_AUTO_SAVE=1</code> (default) saves every mutation
              atomically so <code>Mosyn.exe</code> hot-reloads external{" "}
              <code>.dmproj</code> edits without losing playhead or zoom. Use{" "}
              <code>--root &lt;dir&gt;</code> (or <code>MOSYN_MCP_ROOT</code>)
              to confine file access to a project directory. When{" "}
              <code>--root</code> is unset, <code>create_project</code> and{" "}
              <code>save_project</code> default to{" "}
              <code>&lt;Documents&gt;\Mosyn Studio\Projects\</code> so
              generated projects appear automatically on the Dashboard.
            </div>

            <h3>Client Configuration (mcp_config.json)</h3>
            <p>
              Add the entry below to your MCP client config (for example
              Antigravity <code>mcp_config.json</code>, Claude Desktop{" "}
              <code>claude_desktop_config.json</code>, or Cursor{" "}
              <code>.cursor/mcp.json</code>), adjusting the Windows paths to
              your extracted folder and setting <code>MOSYN_ASSETS_DIR</code> so
              fonts and effects resolve reliably:
            </p>

            <div className="code">
              <div className="code-head">
                <span>mcp_config.json</span>
                <CopyButton targetId="cmdMcp" label="Copy config" />
              </div>
              <pre
                id="cmdMcp"
                tabIndex={0}
                role="region"
                aria-label="MCP server JSON configuration"
              >{`{
  "mcpServers": {
    "mosyn-studio": {
      "command": "C:\\\\Apps\\\\MosynStudio\\\\MosynMCP.exe",
      "args": ["--root", "C:\\\\Users\\\\YOU\\\\MosynProjects"],
      "env": {
        "MOSYN_ASSETS_DIR": "C:\\\\Apps\\\\MosynStudio\\\\assets"
      }
    }
  }
}`}</pre>
            </div>

            <h3>Tool Groups (49 Tools in {RELEASE_INFO.version})</h3>
            <p>
              Core capabilities include <code>batch_ops</code> (single
              round-trip with deferred auto-save), <code>get_layer</code>,{" "}
              <code>probe_media</code>, <code>render_filmstrip</code>, inline{" "}
              <code>return_image</code> PNG blocks, <code>split_layer</code>,{" "}
              <code>set_audio</code>, <code>set_edge_style</code>,{" "}
              <code>set_gradient</code>, <code>set_shape_params</code>, preset
              management, <code>null</code> control layers, recursive
              intra-group <code>parent_id</code> parenting,{" "}
              <code>set_camera</code>, per-<code>instance_id</code> effect
              parameter keyframes, atomic <code>batch_keyframes</code>,{" "}
              <code>measure_text</code>, and <code>collect_project_assets</code>.
            </p>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th scope="col">Group</th>
                    <th scope="col">Tools &amp; Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {MCP_TOOL_GROUPS.map((item) => (
                    <tr key={item.group}>
                      <td>
                        <code>{item.group}</code>
                      </td>
                      <td>{item.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Full reference:{" "}
              <a
                className="text-link"
                href={SITE_LINKS.mcpSetupSpec}
                target="_blank"
                rel="noopener noreferrer"
              >
                docs/MCP_SETUP.md on GitHub
              </a>
              .
            </p>
          </section>

          <section
            className="doc-section reveal"
            id="xml-templates"
            aria-labelledby="xml-h"
          >
            <h2 id="xml-h">XML Templates</h2>
            <p>
              Mosyn Studio supports an open XML template format rooted at{" "}
              <code>&lt;mosyn-template version=&quot;1&quot;&gt;</code> so
              compositions can be shared, versioned in Git, or generated
              programmatically by tools and MCP agents.
            </p>

            <h3>Importing &amp; Exporting in Mosyn.exe</h3>
            <ol className="doc-steps">
              <li>
                Run <strong>Export XML Template</strong> inside{" "}
                <code>Mosyn.exe</code> to serialize a project or reusable scene
                as a <code>.xml</code> template file.
              </li>
              <li>
                Run <strong>Import XML Template</strong> inside{" "}
                <code>Mosyn.exe</code> (or invoke the <code>xml_template</code>{" "}
                tool group via <code>MosynMCP.exe</code>) to load a template
                into your workspace.
              </li>
            </ol>

            <div className="doc-note">
              <strong>Format reference:</strong> read the full schema and
              element reference in{" "}
              <a
                className="text-link"
                href={SITE_LINKS.xmlTemplateSpec}
                target="_blank"
                rel="noopener noreferrer"
              >
                docs/XML_TEMPLATE.md on GitHub
              </a>
              .
            </div>
          </section>

          <section
            className="doc-section reveal"
            id="storage-troubleshooting"
            aria-labelledby="st-h"
          >
            <h2 id="st-h">Storage &amp; Troubleshooting</h2>

            <h3>Local Storage Locations</h3>
            <p>
              Mosyn Studio keeps all configuration, projects, and cache files
              locally on your machine:
            </p>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th scope="col">Path</th>
                    <th scope="col">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>&lt;Documents&gt;\Mosyn Studio\Projects\</code>
                    </td>
                    <td>
                      Shared default projects folder scanned by the Dashboard
                      and used by <code>MosynMCP.exe</code> when{" "}
                      <code>--root</code> is unset (customizable in Settings).
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <code>%APPDATA%\Mosyn\</code>
                    </td>
                    <td>Application configuration, preferences, and user data.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>%LOCALAPPDATA%\Mosyn\</code>
                    </td>
                    <td>
                      Local caches, temporary files, and generated workspace
                      data.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>FFmpeg Not Detected</h3>
            <ul className="doc-list">
              <li>
                <strong>Verify PATH:</strong> open a fresh PowerShell window and
                run <code>ffmpeg -version</code>. If Windows reports the command
                is not recognized, restart your shell or sign out and back in
                after running <code>winget install Gyan.FFmpeg</code>.
              </li>
              <li>
                <strong>Check sidecar placement:</strong> if you installed
                FFmpeg manually instead of Winget, add its <code>bin/</code>{" "}
                directory to your Windows <code>PATH</code> environment
                variable, then relaunch <code>Mosyn.exe</code>.
              </li>
              <li>
                <strong>Confirm <code>assets/</code> path:</strong> if built-in
                fonts or effects are missing on startup, make sure{" "}
                <code>assets/</code> sits in the exact same folder as{" "}
                <code>Mosyn.exe</code>.
              </li>
            </ul>

            <p>
              Still stuck? Ask in the{" "}
              <a
                className="text-link"
                href={SITE_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
              >
                Discord
              </a>{" "}
              community or open an issue on{" "}
              <a
                className="text-link"
                href={SITE_LINKS.issues}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Issues
              </a>{" "}
              with your Windows version, GPU model, and the output of{" "}
              <code>ffmpeg -version</code>.
            </p>
          </section>

          <div className="doc-pager reveal">
            <Link className="btn liquid-glass" href="/">
              Back to Home
            </Link>
            <a
              className="btn liquid-glass-primary"
              href={SITE_LINKS.releases}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download for Windows
            </a>
          </div>
        </main>
      </div>

      <SiteFooter mode="docs" />
    </>
  );
}
