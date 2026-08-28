# 🧾 Saikrishna Agency - Professional GST Invoice System

A modern, high-performance **GST Invoice Generation Web Application** built with **React**, **Vite**, and **Tailwind CSS**. Designed for commercial enterprises, wholesale traders, and small businesses to generate, preview, print, and export official 1-page A4 GST Tax Invoices cleanly.

---

## 📊 Application Workflow & Architecture

```mermaid
flowchart TD
    A[🚀 Start Application] --> B[📋 Load Invoice Metadata]
    B --> C[🔢 Auto-Generate Next Invoice #]
    
    C --> D[✍️ User Form Input & Line Items]
    D --> E1[⚡ Quick-Add from Catalog Pills]
    D --> E2[➕ Custom Line Items & Select GST %]
    
    E1 --> F[🧮 Calculate Subtotal, CGST, SGST & Grand Total]
    E2 --> F
    
    F --> G[🔤 Convert Grand Total to Indian Rupees Words]
    G --> H[🖼️ Real-Time A4 Tax Invoice Rendering]
    
    H --> I{🖱️ User Action}
    I -->|Toggle View| J[Switch Editor Form ↔️ Live A4 Preview]
    I -->|Click Print| K[Trigger Browser Print Dialog]
    I -->|Click Download PDF| L[Capture Off-Screen Target via html2canvas]
    
    L --> M[🎨 Neutralize Tailwind oklch Colors to RGB/HEX]
    M --> N[📏 Proportional Single-Page Fit Calculation]
    N --> O[📥 Download Official Invoice-INV-XXXX.pdf]
```

---

## ✨ Key Features

* **📜 Tax-Compliant Invoice Layout**: Official Indian GST Tax Invoice format displaying HSN/SAC, CGST/SGST splits, state codes, and Reverse Charge indicators.
* **⚡ 1-Click Catalog Quick-Add**: Pre-configured catalog pills for rapid line item entry (*Moong Dal, Onion Rings, Potato Twists, etc.*).
* **✏️ Custom Line Item Entry**: Complete freedom to add custom product descriptions, quantities, unit prices, and tax rates (0%, 2.5%, 5%, 9%, 12%, 18%, 28%).
* **🔤 Automated Amount in Words**: Built-in converter that automatically transforms numerical totals into Indian Rupees in words (*e.g., "Four Hundred Ninety Three Rupees and Fifty Paise Only"*).
* **📄 Guaranteed Single-Page A4 PDF Export**: Advanced `html2canvas` + `jsPDF` pipeline with single-page proportional scaling to eliminate blank secondary pages.
* **🔢 Automatic Invoice Numbering**: Persistent invoice sequence counter stored in `localStorage` with a 1-click auto-generation and refresh button.
* **📱 Responsive Tab Views**: Switch seamlessly between **Editor Form** and **Live A4 Preview** modes.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 19** | UI components and reactive state management |
| **Vite 7** | Next-generation fast development server & bundler |
| **Tailwind CSS 4** | Glassmorphism, animations, and modern responsive layout |
| **html2canvas** | High-resolution DOM element canvas rendering |
| **jsPDF** | Client-side A4 PDF document generation |
| **Google Fonts** | `Plus Jakarta Sans`, `Playfair Display`, `Montserrat`, `Inter` |

---

## ⚙️ How PDF Export Works

To ensure 100% reliable PDF exports across all tabs without CSS parsing errors or blank overflow pages:

1. **Dedicated Off-Screen Target**: Maintains an invisible `<Invoice />` DOM element (`position: fixed; left: -9999px`) so capturing is always available.
2. **Tailwind v4 `oklch` Color Sanitizer**: Replaces modern CSS `oklch()` color declarations in cloned stylesheets with standard HEX values inside `html2canvas`'s `onclone` hook.
3. **Single-Page Fit Scaling**: Automatically scales canvas dimensions to fit within `297mm` height, ensuring the invoice fits on **exactly 1 page**.

```javascript
const canvas = await html2canvas(invoiceRef.current, {
  scale: 2,
  useCORS: true,
  backgroundColor: "#ffffff",
  windowWidth: 794,
  onclone: (clonedDoc) => {
    clonedDoc.querySelectorAll("style").forEach((styleTag) => {
      if (styleTag.textContent) {
        styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]+\)/g, "#0f172a");
      }
    });
  },
});

const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
const pageWidth = 210, pageHeight = 297;
const imgWidth = pageWidth;
const imgHeight = (canvas.height * pageWidth) / canvas.width;

if (imgHeight > pageHeight) {
  const scaleFactor = pageHeight / imgHeight;
  pdf.addImage(imgData, "PNG", (pageWidth - pageWidth * scaleFactor) / 2, 0, pageWidth * scaleFactor, pageHeight);
} else {
  pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
}
pdf.save(`Invoice-${invNo}.pdf`);
```

---

## 📁 Directory Structure

```
SaiKrishna-Agency/
 ├── public/
 │    ├── Logo.png              # Official Agency Brand Logo
 │    └── vite.svg
 ├── src/
 │    ├── assets/
 │    ├── Components/
 │    │    ├── Header.jsx       # Brand Header with Live Invoice Value Tracker
 │    │    ├── InvoiceDetails.jsx # Client Metadata & Auto-Invoice Number Form
 │    │    ├── ItemsEditor.jsx  # Catalog Quick-Add Pills & Line Items Form
 │    │    ├── Invoice.jsx      # Official Printable A4 GST Tax Invoice Template
 │    │    └── fotter.jsx       # Footer with System Features & Links
 │    ├── App.jsx               # Main App State, PDF Handler & View Toggle
 │    ├── App.css               # Animations, Glassmorphism & Custom Scrollbars
 │    └── main.jsx              # React Entrypoint
 ├── index.html                 # HTML Template with Google Fonts Imports
 ├── package.json
 └── vite.config.js
```

---

## 🚀 Installation & Local Setup

### Prerequisites
* **Node.js** (v18 or higher)
* **npm** or **yarn**

### Quick Start

1. **Clone Repository**:
   ```bash
   git clone https://github.com/SNSAIKRISHNA/SaiKrishna-Agency.git
   cd SaiKrishna-Agency
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch Dev Server**:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`.

---

## 👨‍💻 Developer & Team

* **Lead Developer**: **Saikrishna S.N**
  * 📧 Email: [saikrishnasn@outlook.com](mailto:saikrishnasn@outlook.com)
  * 🐙 GitHub: [@SNSAIKRISHNA](https://github.com/SNSAIKRISHNA)

* **Contributor**: **Yaswanth Kumar V**
  * 📧 Email: [kumaryaswanth769@mail.com](mailto:kumaryaswanth769@mail.com)

---

## 📜 License

This project is open-source and intended for learning, development, and enterprise commercial billing usage.
