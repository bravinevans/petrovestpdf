window.SITE_CONFIG = {
  BRAND: {
    name: "Petrovest",
    accent: "PDF",
    fullName: "Petrovest PDF",
    tagline: "All-in-One Visual PDF Suite",
    domain: "petrovest.top",
    footerNote: "100% private PDF & Office suite. Core PDF tools run locally in your browser."
  },

  API: {
    baseUrl: "https://petrovestpdf-worker.onrender.com"
  },

  CATEGORIES: [
    { id: "all", label: "All Tools (21)" },
    { id: "edit", label: "Edit & Sign" },
    { id: "organize", label: "Organize PDF" },
    { id: "optimize", label: "Optimize" },
    { id: "convert", label: "Convert" },
    { id: "security", label: "Security" }
  ],

  TOOLS: [
    {
      key: "edit-pdf",
      title: "Edit PDF",
      category: "edit",
      badge: "Visual Editor",
      icon: "bi-pencil-square",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Edit existing PDF text directly, add new text, borderless whiteout, redaction, shapes, stamps, and signatures.",
      url: "/tools/edit-pdf.html",
      accept: ".pdf"
    },
    {
      key: "pdf-form-maker",
      title: "PDF Form Maker",
      category: "edit",
      badge: "Interactive",
      icon: "bi-ui-checks-grid",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Create fillable interactive AcroForm PDFs with text inputs, multi-line boxes, checkboxes, and dropdowns.",
      url: "/tools/pdf-form-maker.html",
      accept: ".pdf"
    },
    {
      key: "merge-pdf",
      title: "Merge PDF",
      category: "organize",
      badge: "Organize",
      icon: "bi-files",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Combine multiple PDF files in the exact visual order you want with live page previews.",
      url: "/tools/merge-pdf.html",
      accept: ".pdf"
    },
    {
      key: "split-pdf",
      title: "Split PDF",
      category: "organize",
      badge: "Organize",
      icon: "bi-layout-split",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Visually click pages or enter page ranges to extract or split into separate PDF files.",
      url: "/tools/split-pdf.html",
      accept: ".pdf"
    },
    {
      key: "organize-pdf",
      title: "Organize PDF",
      category: "organize",
      badge: "Organize",
      icon: "bi-grid-1x2",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Drag and drop page thumbnails to reorder, duplicate, rotate, or delete pages visually.",
      url: "/tools/organize-pdf.html",
      accept: ".pdf"
    },
    {
      key: "rotate-pdf",
      title: "Rotate PDF",
      category: "organize",
      badge: "Organize",
      icon: "bi-arrow-clockwise",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Rotate individual pages or your entire PDF document permanently with instant visual preview.",
      url: "/tools/rotate-pdf.html",
      accept: ".pdf"
    },
    {
      key: "rename-pdf",
      title: "Rename PDF",
      category: "organize",
      badge: "Organize",
      icon: "bi-input-cursor-text",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Rename single or multiple PDF files cleanly, update internal PDF metadata titles, and export as PDF or ZIP.",
      url: "/tools/rename-pdf.html",
      accept: ".pdf"
    },
    {
      key: "delete-pages",
      title: "Delete PDF Pages",
      category: "organize",
      badge: "Organize",
      icon: "bi-file-earmark-x",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Click unwanted pages or type ranges (e.g. 1, 3, 5-10) to remove them and save a clean PDF.",
      url: "/tools/delete-pages.html",
      accept: ".pdf"
    },
    {
      key: "page-numbers",
      title: "Add Page Numbers",
      category: "edit",
      badge: "Edit",
      icon: "bi-123",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Stamp customizable page numbers onto your PDF with live position and format preview.",
      url: "/tools/page-numbers.html",
      accept: ".pdf"
    },
    {
      key: "watermark-pdf",
      title: "Watermark PDF",
      category: "edit",
      badge: "Edit",
      icon: "bi-stamp",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Overlay custom text watermarks with live preview of angle, size, color, and opacity.",
      url: "/tools/watermark-pdf.html",
      accept: ".pdf"
    },
    {
      key: "compress-pdf",
      title: "Compress PDF",
      category: "optimize",
      badge: "Optimize",
      icon: "bi-arrows-angle-contract",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Optimize and shrink PDF file size right in your browser while preserving readability.",
      url: "/tools/compress-pdf.html",
      accept: ".pdf"
    },
    {
      key: "pptx-to-pdf",
      title: "PowerPoint to PDF",
      category: "convert",
      badge: "To PDF",
      icon: "bi-filetype-pptx",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Convert PPTX and PPT presentations to crisp PDF documents with slide preview.",
      url: "/tools/pptx-to-pdf.html",
      accept: ".pptx,.ppt"
    },
    {
      key: "excel-to-pdf",
      title: "Excel to PDF",
      category: "convert",
      badge: "To PDF",
      icon: "bi-filetype-xlsx",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Convert XLSX, XLS, and CSV spreadsheets to formatted PDF tables with live sheet preview.",
      url: "/tools/excel-to-pdf.html",
      accept: ".xlsx,.xls,.csv"
    },
    {
      key: "word-to-pdf",
      title: "Word to PDF",
      category: "convert",
      badge: "To PDF",
      icon: "bi-filetype-docx",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Convert DOCX and DOC Word documents to clean PDFs with live document preview.",
      url: "/tools/word-to-pdf.html",
      accept: ".docx,.doc"
    },
    {
      key: "pdf-to-word",
      title: "PDF to Word",
      category: "convert",
      badge: "From PDF",
      icon: "bi-file-earmark-word",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Turn PDF files into editable Microsoft Word (.docx) documents in seconds.",
      url: "/tools/pdf-to-word.html",
      accept: ".pdf"
    },
    {
      key: "jpg-to-pdf",
      title: "JPG / PNG to PDF",
      category: "convert",
      badge: "To PDF",
      icon: "bi-file-earmark-image",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Convert JPG, PNG, and WebP images to PDF with custom page size, orientation, and margins.",
      url: "/tools/jpg-to-pdf.html",
      accept: ".jpg,.jpeg,.png,.webp"
    },
    {
      key: "pdf-to-jpg",
      title: "PDF to JPG",
      category: "convert",
      badge: "From PDF",
      icon: "bi-file-image",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Render each PDF page into high-resolution JPG images and download individually or as a ZIP.",
      url: "/tools/pdf-to-jpg.html",
      accept: ".pdf"
    },
    {
      key: "html-to-pdf",
      title: "HTML to PDF",
      category: "convert",
      badge: "To PDF",
      icon: "bi-filetype-html",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Write or paste HTML code with live visual preview and export directly to PDF.",
      url: "/tools/html-to-pdf.html",
      accept: ".html,.htm"
    },
    {
      key: "pdf-to-text",
      title: "PDF to Text",
      category: "convert",
      badge: "From PDF",
      icon: "bi-file-text",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Extract readable text from any PDF document directly in your browser and save as TXT.",
      url: "/tools/pdf-to-text.html",
      accept: ".pdf"
    },
    {
      key: "protect-pdf",
      title: "Protect PDF",
      category: "security",
      badge: "Security",
      icon: "bi-shield-lock-fill",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Encrypt your PDF with AES-256 password protection and control printing or copying permissions.",
      url: "/tools/protect-pdf.html",
      accept: ".pdf"
    },
    {
      key: "unlock-pdf",
      title: "Unlock PDF",
      category: "security",
      badge: "Security",
      icon: "bi-unlock-fill",
      color: "bg-cyan-500/10 text-[#22d3ee] border-cyan-500/25",
      description: "Remove open passwords and print/copy restrictions from your PDF file instantly.",
      url: "/tools/unlock-pdf.html",
      accept: ".pdf"
    }
  ],

  mountChrome(activeKey = null) {
    const { BRAND, TOOLS } = this;
    document.title = document.title.replace(/Petrovest PDF/g, BRAND.fullName);

    if (!document.querySelector('link[rel="icon"]')) {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.href = "/favicon.svg";
      document.head.appendChild(link);
    }

    const activeTool = activeKey ? TOOLS.find((t) => t.key === activeKey) : null;
    const canonicalUrl = `https://${BRAND.domain}${activeTool ? activeTool.url : "/"}`;
    const pageDesc =
      document.querySelector('meta[name="description"]')?.content ||
      (activeTool ? activeTool.description : BRAND.footerNote);

    if (!document.querySelector('link[rel="canonical"]')) {
      const canon = document.createElement("link");
      canon.rel = "canonical";
      canon.href = canonicalUrl;
      document.head.appendChild(canon);
    }

    const ogTags = {
      "og:type": "website",
      "og:site_name": BRAND.fullName,
      "og:title": document.title,
      "og:description": pageDesc,
      "og:url": canonicalUrl,
      "twitter:card": "summary"
    };
    Object.entries(ogTags).forEach(([prop, content]) => {
      if (!document.querySelector(`meta[property="${prop}"], meta[name="${prop}"]`)) {
        const m = document.createElement("meta");
        m.setAttribute(prop.startsWith("twitter:") ? "name" : "property", prop);
        m.content = content;
        document.head.appendChild(m);
      }
    });

    if (!document.querySelector('script[type="application/ld+json"]')) {
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: activeTool ? `${activeTool.title} — ${BRAND.fullName}` : BRAND.fullName,
        url: canonicalUrl,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: pageDesc
      });
      document.head.appendChild(ld);
    }

    const headerEl = document.getElementById("app-header");
    if (headerEl) {
      const quickLinks = ["edit-pdf", "pdf-form-maker", "merge-pdf", "split-pdf", "word-to-pdf"]
        .map((k) => TOOLS.find((t) => t.key === k))
        .filter(Boolean);

      headerEl.innerHTML = `
        <header class="sticky top-0 z-50 border-b border-slate-200 bg-white">
          <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="/index.html" class="inline-flex items-center gap-2.5 text-decoration-none">
              <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f59e0b] text-slate-950">
                <i class="bi bi-file-earmark-pdf-fill text-lg"></i>
              </span>
              <span class="flex flex-col leading-none">
                <span class="text-lg font-extrabold tracking-tight text-slate-900">
                  ${BRAND.name}<span class="text-[#f59e0b]">${BRAND.accent}</span>
                </span>
                <span class="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">${BRAND.tagline}</span>
              </span>
            </a>

            <nav class="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              ${quickLinks
                .map(
                  (t) => `
                <a href="${t.url}" class="rounded-lg px-2.5 py-2 text-xs font-bold uppercase tracking-wide transition ${
                  activeKey === t.key ? "bg-amber-500/15 text-[#f59e0b]" : "text-slate-700 hover:text-[#22d3ee]"
                }">${t.title}</a>`
                )
                .join("")}
              <a href="/index.html#tools" class="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-700 transition hover:text-[#22d3ee]">
                <i class="bi bi-grid-3x3-gap-fill"></i> All Tools (${TOOLS.length})
              </a>
            </nav>

            <a href="/tools/edit-pdf.html" class="inline-flex items-center gap-1.5 rounded-lg bg-[#f59e0b] px-3.5 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-[#d97706]">
              <i class="bi bi-pencil-square"></i> Edit PDF
            </a>
          </div>
        </header>
      `;
    }

    const footerEl = document.getElementById("app-footer");
    if (footerEl) {
      const byCat = (cat) => TOOLS.filter((t) => t.category === cat)
        .map((t) => `<li><a href="${t.url}" class="hover:text-[#22d3ee]">${t.title}</a></li>`)
        .join("");

      footerEl.innerHTML = `
        <footer class="mt-auto border-t border-slate-200 bg-white py-10 text-xs text-slate-500">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="grid gap-6 pb-8 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <p class="font-extrabold uppercase tracking-wider text-slate-800">Edit &amp; Sign</p>
                <ul class="mt-2.5 space-y-1.5 font-semibold">${byCat("edit")}</ul>
              </div>
              <div>
                <p class="font-extrabold uppercase tracking-wider text-slate-800">Organize PDF</p>
                <ul class="mt-2.5 space-y-1.5 font-semibold">${byCat("organize")}</ul>
              </div>
              <div>
                <p class="font-extrabold uppercase tracking-wider text-slate-800">Convert to PDF</p>
                <ul class="mt-2.5 space-y-1.5 font-semibold">${TOOLS.filter((t) => t.category === "convert" && t.url.includes("-to-pdf")).map((t) => `<li><a href="${t.url}" class="hover:text-[#22d3ee]">${t.title}</a></li>`).join("")}</ul>
              </div>
              <div>
                <p class="font-extrabold uppercase tracking-wider text-slate-800">Convert from PDF</p>
                <ul class="mt-2.5 space-y-1.5 font-semibold">${TOOLS.filter((t) => t.category === "convert" && !t.url.includes("-to-pdf")).map((t) => `<li><a href="${t.url}" class="hover:text-[#22d3ee]">${t.title}</a></li>`).join("")}</ul>
              </div>
              <div>
                <p class="font-extrabold uppercase tracking-wider text-slate-800">Optimize &amp; Security</p>
                <ul class="mt-2.5 space-y-1.5 font-semibold">${byCat("optimize")}${byCat("security")}</ul>
              </div>
            </div>
            <div class="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row">
              <div><strong class="text-slate-800">${BRAND.fullName}</strong> (${BRAND.domain}) — ${BRAND.footerNote}</div>
              <div class="flex items-center gap-4 font-semibold">
                <a href="/index.html" class="hover:text-[#22d3ee]">Home</a>
                <a href="/sitemap.xml" class="hover:text-[#22d3ee]">Sitemap</a>
                <a href="/llms.txt" class="hover:text-[#22d3ee]">LLMs.txt</a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
  }
};
