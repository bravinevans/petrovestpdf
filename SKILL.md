# Petrovest PDF — Architecture & Maintenance Rules

## Stack & Split-Compute Boundaries
- **Static Edge Frontend (`petrovest.top`):** Pure static HTML + Tailwind CDN + Bootstrap Icons + vanilla ES2022 (`assets/js/site-config.js`, `assets/js/pdf-engine.js`). No build step or bundler.
- **Stateless Docker Worker (`backend/`):** FastAPI + headless LibreOffice (`-env:UserInstallation` per job) + `pdf2docx` + `qpdf`, gated by `MAX_CONCURRENT_JOBS`. Keep `backend/` untouched unless modifying server-side Office conversions or AES-256 encryption.

## Visual Design System (Strict)
- **Theme:** Flat high-contrast Graphite, Amber & Cyan (`#101318` canvas, `#181D24` cards, `#262D3A` 1px borders, `#F59E0B` primary actions, `#22D3EE` tool icons/links).
- **Banned:** Never add CSS gradients, neon glows, or drop-shadow animations.

## Mandatory Engineering Conventions
1. **Adding or Modifying a Tool (`tools/<slug>.html`):**
   - Call `SITE_CONFIG.mountChrome("<slug>")` on load.
   - Route all file outputs through `PdfEngine.downloadBytes(bytes, filename, mime)` so the unified **Task Complete & Custom Filename** stage handles saving.
   - Register the tool in `assets/js/site-config.js` (`TOOLS` array + `All Tools (N)` count), `sitemap.xml`, `llms.txt`, and `README.md`.
2. **Performance & Layout:**
   - Desktop `.studio-sidebar` stays pinned to viewport height (`calc(100vh - 4rem)`) via `assets/css/app.css`.
   - Multi-page PDF previews must use `IntersectionObserver` lazy rendering and `requestAnimationFrame` for drag/resize—never rebuild all page DOM overlays on selection changes.
   - Whiteout overlays must remain borderless (`borderWidth: 0` in `pdf-lib`).
3. **Pre-Commit Gate:**
   - Run `node --check assets/js/site-config.js assets/js/pdf-engine.js` before committing and pushing to `origin/main`.
