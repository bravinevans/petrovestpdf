window.PdfEngine = {
  _activeBlobUrl: null,

  initPdfJs() {
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
  },

  async loadPdfDocument(arrayBuffer) {
    this.initPdfJs();
    const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer.slice(0) });
    return loadingTask.promise;
  },

  async renderPageToCanvas(pdfDoc, pageNumber, canvas, scale = 1.35) {
    const page = await pdfDoc.getPage(pageNumber);
    const viewport = page.getViewport({ scale });
    const context = canvas.getContext("2d");

    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    await page.render({ canvasContext: context, viewport }).promise;
    return {
      width: canvas.width,
      height: canvas.height,
      pdfWidth: page.getViewport({ scale: 1 }).width,
      pdfHeight: page.getViewport({ scale: 1 }).height
    };
  },

  hexToRgbNormalized(hex) {
    const clean = (hex || "#000000").replace("#", "");
    const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
    return {
      r: ((num >> 16) & 255) / 255,
      g: ((num >> 8) & 255) / 255,
      b: (num & 255) / 255
    };
  },

  formatBytes(bytes) {
    if (!bytes) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
  },

  triggerBrowserSave(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  },

  downloadBytes(bytes, filename, mime = "application/pdf") {
    if (this._activeBlobUrl) {
      URL.revokeObjectURL(this._activeBlobUrl);
      this._activeBlobUrl = null;
    }

    const blob = bytes instanceof Blob ? bytes : new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    this._activeBlobUrl = url;
    const sizeLabel = this.formatBytes(blob.size);

    const dotIdx = filename.lastIndexOf(".");
    const baseName = dotIdx > 0 ? filename.slice(0, dotIdx) : filename;
    const ext = dotIdx > 0 ? filename.slice(dotIdx) : ".pdf";

    const uploadStage = document.getElementById("uploadStage");
    const workspaceStage = document.getElementById("workspaceStage");
    const editorStage = document.getElementById("editorStage");
    if (uploadStage) uploadStage.classList.add("hidden");
    if (workspaceStage) workspaceStage.classList.add("hidden");
    if (editorStage) editorStage.classList.add("hidden");

    let completeStage = document.getElementById("completeStage");
    if (!completeStage) {
      completeStage = document.createElement("section");
      completeStage.id = "completeStage";
      completeStage.className = "flex flex-grow flex-col items-center justify-center px-4 py-14 text-center";
      const footerEl = document.getElementById("app-footer");
      if (footerEl && footerEl.parentNode) {
        footerEl.parentNode.insertBefore(completeStage, footerEl);
      } else {
        document.body.appendChild(completeStage);
      }
    }

    completeStage.classList.remove("hidden");
    completeStage.innerHTML = `
      <div class="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-[#22d3ee]">
          <i class="bi bi-check-circle-fill text-4xl"></i>
        </div>

        <h1 class="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Your file is ready!
        </h1>
        <p class="mt-1.5 text-sm text-slate-500">
          Customize your output filename below, then click Download File.
        </p>

        <div class="mx-auto mt-5 max-w-md text-left">
          <label for="customOutputNameInput" class="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Output File Name</span>
            <span class="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-500">${sizeLabel}</span>
          </label>
          <div class="flex items-stretch overflow-hidden rounded-xl border border-slate-300 bg-slate-50 focus-within:border-[#22d3ee]">
            <input id="customOutputNameInput" type="text" value="${baseName.replace(/"/g, "&quot;")}" class="w-full border-0 bg-transparent px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:outline-none" placeholder="Enter file name">
            <span class="flex items-center border-l border-slate-300 bg-slate-100 px-3 font-mono text-xs font-extrabold text-slate-500">${ext}</span>
          </div>
        </div>

        <div class="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" id="finalDownloadBtn" class="btn-primary-red w-full justify-center px-8 py-4 text-base sm:w-auto">
            <i class="bi bi-download text-xl"></i>
            <span>Download File</span>
          </button>

          <button type="button" id="startOverBtn" class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-4 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto">
            <i class="bi bi-arrow-repeat"></i>
            <span>Process Another</span>
          </button>
        </div>

        <div class="mt-8 border-t border-slate-100 pt-5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Continue working with other tools</p>
          <div class="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
            <a href="/tools/compress-pdf.html" class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-[#22d3ee]">Compress PDF</a>
            <a href="/tools/protect-pdf.html" class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-[#22d3ee]">Protect PDF</a>
            <a href="/tools/rename-pdf.html" class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-[#22d3ee]">Rename PDF</a>
            <a href="/tools/edit-pdf.html" class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-[#22d3ee]">Edit PDF</a>
            <a href="/index.html#tools" class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700 hover:text-[#22d3ee]">All Tools</a>
          </div>
        </div>
      </div>
    `;

    const nameInput = document.getElementById("customOutputNameInput");
    nameInput.focus();
    nameInput.select();

    const executeDownload = () => {
      const cleaned = (nameInput.value || "")
        .trim()
        .replace(/[\\/:*?"<>|]+/g, "-")
        .replace(new RegExp(`\\${ext}$`, "i"), "");
      const finalName = `${cleaned || baseName}${ext}`;
      this.triggerBrowserSave(url, finalName);
    };

    document.getElementById("finalDownloadBtn").addEventListener("click", executeDownload);
    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") executeDownload();
    });

    document.getElementById("startOverBtn").addEventListener("click", () => {
      window.location.reload();
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  async convertViaWorker(endpoint, file, onStatus) {
    const base = (window.SITE_CONFIG?.API?.baseUrl || "").replace(/\/+$/, "");
    if (!base) return null;

    if (onStatus) onStatus("Uploading to conversion engine (first request may take ~30s to wake server)...");
    const form = new FormData();
    form.append("file", file);

    const res = await fetch(`${base}${endpoint}`, { method: "POST", body: form });
    if (!res.ok) {
      const errText = await res.text().catch(() => res.statusText);
      throw new Error(errText || `Server error ${res.status}`);
    }
    return res.arrayBuffer();
  }
};
