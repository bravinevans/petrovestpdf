The diagram you're thinking of is an **Architecture Diagram** (using Mermaid syntax so GitHub renders it automatically right inside the README).

Here is the complete, updated **`README.md`** in a single unbroken block—with the Mermaid **Architecture Diagram** added, all `[cite: 1]` artifacts stripped, and all **20 tools** (including `pdf-form-maker.html` and the unified download screen) documented:

```markdown
# Petrovest PDF

All-in-one visual PDF editor, interactive PDF form maker, document converter, and PDF security suite built on a zero-latency split-compute architecture.

![Petrovest PDF Interface](assets/Screenshot.png)

## Architecture Diagram

```mermaid
flowchart LR
    User([User Browser]) -->|Zero-Latency Client Engine| Static[Static Edge Frontend<br/>petrovest.top]
    
    subgraph Browser [100% Client-Side Execution]
        Static --> PDFJS[pdf.js + pdf-lib<br/>Edit, Forms, Merge, Split, Compress]
        Static --> ClientConv[jsPDF / SheetJS / Mammoth<br/>Images, HTML, Text & Fallback]
    end

    User -->|Heavy Office & Crypto Jobs| Worker[FastAPI Docker Worker<br/>petrovestpdf-worker.onrender.com]

    subgraph Container [Stateless Linux Container]
        Worker --> Sem{Async Semaphore<br/>MAX_CONCURRENT_JOBS}
        Sem --> LO[LibreOffice Headless<br/>Isolated User Profiles]
        Sem --> P2D[pdf2docx<br/>PDF to Editable DOCX]
        Sem --> QPDF[qpdf<br/>AES-256 Lock & Unlock]
    end

    PDFJS --> Done[Unified Task Complete & Download Stage]
    ClientConv --> Done
    LO --> Done
    P2D --> Done
    QPDF --> Done

```

## Split-Compute Architecture

Petrovest PDF splits workloads across two tiers so core PDF operations run instantaneously on the client with zero server overhead, while heavy Office and cryptographic jobs run on a dedicated containerized worker:

1. **Static Edge Frontend (`petrovest.top`)**
* Serves all 20 tool interfaces globally with zero cold start.
* Executes client-side PDF rendering, visual canvas editing, interactive AcroForm building, page manipulation, image conversion, and compression locally in the browser using `pdf.js`, `pdf-lib`, `jsPDF`, `SheetJS`, `Mammoth`, and `html2pdf.js`.


2. **Conversion & Security Worker (`petrovestpdf-worker.onrender.com`)**
* Stateless FastAPI container (`backend/`) equipped with **LibreOffice** (Writer, Calc, Impress), **`pdf2docx`**, **Ghostscript**, and **`qpdf`**.
* Uses isolated per-job LibreOffice user profiles (`-env:UserInstallation`) and an async concurrency semaphore (`MAX_CONCURRENT_JOBS`) to prevent process lock collisions and memory spikes.
* Includes automatic client-side fallbacks across Office conversion tools.



---

## Tool Suite (20 Tools)

| Category | Tools | Execution Engine |
| --- | --- | --- |
| **Edit & Sign** | Edit PDF, PDF Form Maker, Add Page Numbers, Watermark PDF | Browser (`pdf.js` + `pdf-lib` AcroForm & canvas) |
| **Organize PDF** | Merge PDF, Split PDF, Organize PDF, Rotate PDF, Delete PDF Pages | Browser (`pdf.js` + `pdf-lib`) |
| **Optimize** | Compress PDF | Browser (`pdf-lib` object/stream optimization) |
| **Convert** | PowerPoint to PDF, Excel to PDF, Word to PDF, PDF to Word, JPG/PNG to PDF, PDF to JPG, HTML to PDF, PDF to Text | LibreOffice / `pdf2docx` Worker + Browser Fallback |
| **Security** | Protect PDF (AES-256 + permissions), Unlock PDF | `qpdf` Worker |

---

## Repository Structure

```text
petrovestpdf/
├── index.html                  # Main landing page & live tool search/filter
├── favicon.svg                 # Vector brand favicon
├── robots.txt                  # Search engine crawl rules
├── sitemap.xml                 # XML sitemap covering all 20 tools
├── llms.txt                    # AI search & crawler index manifest
├── assets/
│   ├── Screenshot.png          # UI preview screenshot
│   ├── css/
│   │   └── app.css             # Shared design system & studio workspace layout
│   └── js/
│       ├── site-config.js      # Centralized brand, API URL, nav chrome & SEO injection
│       └── pdf-engine.js       # Shared pdf.js renderer, download stage & worker client
├── tools/                      # 20 standalone visual tool workspaces
│   ├── edit-pdf.html
│   ├── pdf-form-maker.html
│   ├── merge-pdf.html
│   ├── split-pdf.html
│   ├── organize-pdf.html
│   ├── rotate-pdf.html
│   ├── delete-pages.html
│   ├── page-numbers.html
│   ├── watermark-pdf.html
│   ├── compress-pdf.html
│   ├── pptx-to-pdf.html
│   ├── excel-to-pdf.html
│   ├── word-to-pdf.html
│   ├── pdf-to-word.html
│   ├── jpg-to-pdf.html
│   ├── pdf-to-jpg.html
│   ├── html-to-pdf.html
│   ├── pdf-to-text.html
│   ├── protect-pdf.html
│   └── unlock-pdf.html
└── backend/                    # Dockerized FastAPI + LibreOffice + qpdf worker
    ├── Dockerfile
    ├── requirements.txt
    └── main.py

```

---

## Deployment Setup

### 1. Backend Worker (Render Web Service)

* **Root Directory:** `backend`
* **Runtime:** `Docker`
* **Health Check Endpoint:** `GET /health` (keep warm via a 14-minute external ping on `cron-job.org`)

### 2. Frontend (Render Static Site)

* **Root Directory:** *(blank / repo root)*
* **Build Command:** *(blank)*
* **Publish Directory:** `.`
* **Custom Domain:** `petrovest.top`

---

## Rebranding Guide

All brand titles, navigation headers, footers, canonical URLs, and JSON-LD metadata are centralized in **`assets/js/site-config.js`**. To rebrand the entire 20-tool suite:

1. Update `BRAND` (`name`, `accent`, `fullName`, `domain`) in `assets/js/site-config.js`.
2. Update the domain URLs in `robots.txt`, `sitemap.xml`, and `llms.txt`.
3. Attach the new custom domain in your deployment site.

```

---
