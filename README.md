# Petrovest PDF

All-in-one visual PDF editor, interactive PDF form maker, document converter, and PDF security suite built on a zero-latency split-compute architecture.

![Petrovest PDF Interface](assets/Screenshot.png)

## System Architecture

```mermaid
flowchart LR
    User([User Browser]) --> Edge[Static Edge Frontend<br/>petrovest.top]

    subgraph ClientSide [100% Browser-Side Execution — Zero Latency]
        Edge --> Edit[Edit PDF & Form Maker<br/>pdf.js + pdf-lib]
        Edge --> Org[Merge / Split / Organize / Rotate<br/>pdf-lib]
        Edge --> Opt[Compress / Images / HTML<br/>pdf-lib + html2pdf.js]
    end

    subgraph WorkerTier [Stateless Docker Worker — Render]
        Edge -- Multipart POST --> API[FastAPI Worker<br/>petrovestpdf-worker]
        API --> LO[LibreOffice Headless<br/>PPTX / XLSX / DOCX → PDF]
        API --> P2D[pdf2docx<br/>PDF → Editable DOCX]
        API --> QPDF[qpdf<br/>AES-256 Encrypt & Unlock]
    end

    LO -- Fallback if offline --> Edge
    ClientSide --> Done([Task Complete & Download Stage])
    WorkerTier --> Done
