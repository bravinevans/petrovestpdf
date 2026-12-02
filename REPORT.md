# Engineering & Post-Mortem Report — Petrovest PDF

* **Repository:** `bravinevans/petrovestpdf`
* **Maintainer:** `@bravinevans`
* **Live Production URL:** `https://petrovest.top`
* **Worker Endpoint:** `https://petrovestpdf-worker.onrender.com`
* **Status:** Production v1.2 — Locked in Maintenance Mode
* **Date:** December 2026

---

## 1. Executive Summary & System Architecture

Petrovest PDF is a 21-tool visual PDF editing, interactive AcroForm building, Office conversion, and cryptographic security suite designed around a **split-compute architecture**:

1. **Zero-Latency Edge Frontend (`petrovest.top`):** Serves 21 standalone static HTML workspaces (`tools/*.html`) powered by a shared client runtime (`assets/js/site-config.js` and `assets/js/pdf-engine.js`). Document rendering, existing-text replacement, vector annotations, AcroForm generation, page manipulation, batch renaming, and compression execute 100% locally in the browser via `pdf.js`, `pdf-lib`, `jsPDF`, `SheetJS`, `Mammoth`, `JSZip`, and `html2pdf.js`.
2. **Stateless Containerized Worker (`backend/`):** A Dockerized FastAPI service handling heavy Office-to-PDF/DOCX conversions and AES-256 encryption/decryption using headless **LibreOffice**, **`pdf2docx`**, **Ghostscript**, and **`qpdf`**.

---

## 2. Repository & Report Structure

```text
petrovestpdf/
├── index.html                  # Landing page, live tool search & category filter
├── README.md                   # Public documentation, Mermaid diagram & deploy guide
├── REPORT.md                   # Engineering post-mortem, bottlenecks & fix log
├── docker-compose.yml          # One-command local self-hosted stack (Nginx + FastAPI)
├── sitemap.xml / robots.txt    # Search engine discovery across all 21 tools
├── llms.txt                    # Structured manifest for AI crawlers
├── assets/
│   ├── Screenshot.png          # Production UI capture
│   ├── css/app.css             # Flat Graphite, Amber & Cyan design system
│   └── js/
│       ├── site-config.js      # Centralized nav chrome, SEO/JSON-LD & tool registry
│       └── pdf-engine.js       # Shared pdf.js renderer, download stage & worker client
├── tools/                      # 21 standalone client-side tool workspaces
└── backend/                    # FastAPI + LibreOffice + qpdf Docker worker

```

---

## 3. Bottlenecks, Bugs & Root-Cause Fixes

| Component | Symptom / Bottleneck | Root Cause | Resolution |
| --- | --- | --- | --- |
| **Visual PDF Editor (`tools/edit-pdf.html`)** | Severe UI lag when selecting, moving, or resizing elements on multi-page PDFs. | `selectItem()` triggered a full DOM rebuild across every page (`refreshPageOverlays`), and `renderAllPages()` awaited `pdf.js` canvas rasterization sequentially for all pages upfront. | Replaced full DOM rebuilds with an $O(1)$ CSS class toggle (`updateSelectionClasses()`), throttled drag/resize events via `requestAnimationFrame`, and implemented lazy viewport rasterization using `IntersectionObserver`. |
| **Whiteout Tool (`tools/edit-pdf.html`)** | Whiteout cover boxes rendered with a visible gray border box. | Hardcoded `el.style.border = "1px solid #cbd5e1"` on whiteout overlays. | Removed default borders on whiteout elements (`borderWidth: 0` in `pdf-lib`) so cover patches blend seamlessly into white page backgrounds while showing hover guides only during editing. |
| **Unscanned PDF Text Editing (`tools/edit-pdf.html`)** | Users could only cover text with whiteout and type on top manually rather than editing existing text in place. | No text-layer coordinate extraction was wired into the visual editor. | Built `extractEditableTextRuns()` on top of `pdf.js` `getTextContent()` to group baseline spans into clickable hitboxes that mask the original glyphs and open an inline `contentEditable` replacement box. |
| **Studio Action Sidebar (`assets/css/app.css`)** | Primary **Apply / Download** buttons were pushed far below the fold on multi-page PDFs. | `.studio-sidebar` grew vertically with the page thumbnail grid instead of locking to the viewport height. | Added a desktop sticky viewport constraint (`position: sticky; top: 4rem; height: calc(100vh - 4rem)`) so primary controls stay pinned at the bottom of the screen. |
| **Delete PDF Pages (`tools/delete-pages.html`)** | Deleting specific sections on long documents required tedious individual thumbnail clicks. | Tool only listened to click events on rendered page cards. | Added a bidirectional range parser (`1, 3, 5-12`) plus Odd/Even quick selectors synchronized live with the visual thumbnail grid. |
| **Post-Processing UX (`assets/js/pdf-engine.js`)** | Immediate auto-downloads gave users no opportunity to verify file size or rename outputs before saving. | `downloadBytes()` triggered an immediate synthetic anchor click without a confirmation stage. | Replaced auto-save with a unified **Task Complete & Download** view featuring an editable output filename input (with locked file extension), size badge, and cross-tool chaining links. |
| **Theme Migration (`assets/js/site-config.js`)** | Top navigation bar and tool card grid disappeared after automated string replacement during the dark-theme migration. | Multi-line string splicing left an unmatched brace/indentation mismatch in `TOOLS`, causing a JS `SyntaxError` before `mountChrome()` executed. | Rewrote `assets/js/site-config.js` cleanly with all 21 tools under the flat Graphite (`#101318`), Amber (`#F59E0B`), and Cyan (`#22D3EE`) palette and enforced `node --check` validation before commits. |
| **Backend Concurrency (`backend/main.py`)** | Concurrent LibreOffice conversions risked profile lock collisions and container OOM spikes. | Multiple `soffice` subprocesses sharing the default user installation directory. | Isolated each conversion job with `-env:UserInstallation=file:///tmp/...` and gated execution behind an async semaphore (`MAX_CONCURRENT_JOBS`). |

---

## 4. Verification & Maintenance Checklist

* **Frontend (`petrovest.top`):** All 21 tools, `sitemap.xml`, `robots.txt`, `llms.txt`, and `site-config.js` verified syntax-clean and deployed via Render Static Site.
* **Backend Worker (`petrovestpdf-worker.onrender.com`):** Verified `/health` returns `"status": "ok"` with LibreOffice and `qpdf` active; kept warm via external 14-minute health pings.
* **Local Self-Hosting:** Verified via `docker compose up --build` (`http://localhost:8080` frontend + `http://localhost:8000` worker).
