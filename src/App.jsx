import "./App.css";
import { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import Invoice from "./Components/Invoice";
import InvoiceDetails from "./Components/InvoiceDetails";
import ItemsEditor from "./Components/ItemsEditor";
import Header from "./Components/Header";
import Footer from "./Components/fotter";

export default function App() {
  const invoiceRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState("editor"); // "editor", "preview", "split"
  const [toastMessage, setToastMessage] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("app_theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("app_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const [agency] = useState({
    name: "Saikrishna Agency",
    address: "123 Commercial Complex, Tamil Nadu, India",
    phone: "+91 8489014499",
    gst: "33ABCDE1234F1Z5",
  });

  const [details, setDetails] = useState({
    to: "Sai Traders",
    place: "Vellore, Tamil Nadu",
    date: new Date().toISOString().split("T")[0],
    invoiceNo: "INV-0031",
  });

  const [items, setItems] = useState([
    { id: 1, name: "Jai Moong Dal 1kg", qty: 2, price: 110, gst: 5 },
    { id: 2, name: "PopX Basil Seed Drink 290ml", qty: 5, price: 50, gst: 5 },
  ]);

  // Toast notification trigger
  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }

  // Auto-generate invoice number
  function generateInvoiceNumber() {
    const last = localStorage.getItem("lastInvoiceNo") || "INV-0030";
    const parts = last.split("-");
    const nextNum = Number(parts[1] || 0) + 1;
    const nextInvoiceNo = `INV-${String(nextNum).padStart(4, "0")}`;
    localStorage.setItem("lastInvoiceNo", nextInvoiceNo);
    setDetails((prev) => ({ ...prev, invoiceNo: nextInvoiceNo }));
    showToast(`Generated Invoice #: ${nextInvoiceNo}`);
    return nextInvoiceNo;
  }

  function updateItem(id, field, value) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [field]: value } : it))
    );
  }

  function addItem(newItem) {
    const itemToAdd = newItem || {
      id: Date.now(),
      name: "",
      qty: 1,
      price: 0,
      gst: 5,
    };
    setItems((prev) => [...prev, itemToAdd]);
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function handleClearItems() {
    setItems([]);
    showToast("Cleared all line items");
  }

  function handleFillSample() {
    setDetails({
      to: "Vellore Supermarket Pvt Ltd",
      place: "Vellore, Tamil Nadu",
      date: new Date().toISOString().split("T")[0],
      invoiceNo: details.invoiceNo || "INV-0031",
    });
    setItems([
      { id: 1, name: "Jai Moong Dal 1kg", qty: 10, price: 110, gst: 5 },
      { id: 2, name: "Wooper LD 50ml Pouch", qty: 5, price: 220, gst: 18 },
      { id: 3, name: "Onion Rings 200g", qty: 15, price: 85, gst: 5 },
    ]);
    showToast("Sample data loaded successfully");
  }

  function subtotal() {
    return items.reduce((sum, it) => sum + (it.qty || 0) * (it.price || 0), 0);
  }

  function totalGST() {
    return items.reduce((sum, it) => {
      const base = (it.qty || 0) * (it.price || 0);
      return sum + (base * (it.gst || 0)) / 100;
    }, 0);
  }

  function total() {
    return subtotal() + totalGST();
  }

  function fmt(val) {
    return `₹${(val || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  async function downloadPDF() {
    if (!details.to || !details.place || !details.date) {
      alert("Please fill in all invoice details (Bill To, Place, Date)");
      return;
    }

    if (items.length === 0 || items.every((item) => !item.name)) {
      alert("Please add at least one line item to the invoice");
      return;
    }

    setIsGenerating(true);

    try {
      // Generate next invoice number if empty
      const invNo = details.invoiceNo || generateInvoiceNumber();

      await new Promise((resolve) => setTimeout(resolve, 300));

      if (!invoiceRef.current) {
        throw new Error("Invoice preview DOM element not ready");
      }

      const canvas = await html2canvas(invoiceRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
        windowWidth: 794,
        onclone: (clonedDoc) => {
          // Replace oklch() color functions in cloned stylesheet text to prevent html2canvas parsing errors
          clonedDoc.querySelectorAll("style").forEach((styleTag) => {
            if (styleTag.textContent) {
              styleTag.textContent = styleTag.textContent.replace(/oklch\([^)]+\)/g, "#0f172a");
            }
          });
        },
      });

      const imgData = canvas.toDataURL("image/png");

      if (!imgData || imgData === "data:,") {
        throw new Error("Failed to capture invoice screenshot");
      }

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * pageWidth) / canvas.width;

      // Single-Page Fit Guarantee: Scale image proportionally if height exceeds 297mm
      if (imgHeight > pageHeight) {
        const scaleFactor = pageHeight / imgHeight;
        const fitWidth = pageWidth * scaleFactor;
        const xOffset = (pageWidth - fitWidth) / 2;
        pdf.addImage(imgData, "PNG", xOffset, 0, fitWidth, pageHeight);
      } else {
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      }

      pdf.save(`Invoice-${invNo}.pdf`);
      showToast(`✅ Invoice ${invNo} downloaded!`);
    } catch (error) {
      console.error("PDF Export Error:", error);
      alert(`❌ Failed to export PDF: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  }

  const isDark = theme === "dark";

  return (
    <div
      className={`relative w-full min-h-screen flex flex-col font-['Plus_Jakarta_Sans',sans-serif] transition-colors duration-300 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Background Animated Blobs & Pattern */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className={`absolute top-10 left-10 w-[500px] h-[500px] rounded-full blur-[120px] animate-blob-slow ${
            isDark ? "bg-amber-500/10" : "bg-amber-500/15"
          }`}
        ></div>
        <div
          className={`absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full blur-[120px] animate-blob-slow animation-delay-2000 ${
            isDark ? "bg-indigo-500/10" : "bg-blue-500/15"
          }`}
        ></div>
        <div
          className={`absolute inset-0 bg-grid-subtle ${
            isDark ? "opacity-40" : "opacity-20"
          }`}
        ></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex-grow flex flex-col">
        {/* Top Header */}
        <Header
          itemCount={items.length}
          totalAmount={total()}
          fmt={fmt}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Floating Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-2xl border border-amber-300 animate-slide-up flex items-center gap-2">
            <span>✨</span>
            <span>{toastMessage}</span>
          </div>
        )}

        {/* View Toggle Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full mb-4 flex items-center justify-between no-print">
          <div
            className={`flex items-center gap-1.5 p-1 rounded-xl border transition-colors ${
              isDark
                ? "bg-slate-900/90 border-slate-800"
                : "bg-white/90 border-slate-200 shadow-sm"
            }`}
          >
            <button
              onClick={() => setActiveTab("editor")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "editor"
                  ? isDark
                    ? "bg-amber-400 text-slate-950 shadow-md"
                    : "bg-amber-500 text-slate-950 shadow-md"
                  : isDark
                  ? "text-slate-400 hover:text-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              ✏️ Editor Form
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === "preview"
                  ? isDark
                    ? "bg-amber-400 text-slate-950 shadow-md"
                    : "bg-amber-500 text-slate-950 shadow-md"
                  : isDark
                  ? "text-slate-400 hover:text-slate-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              👁️ Live A4 Preview
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className={`px-3.5 py-2 border rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isDark
                  ? "bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-amber-300"
                  : "bg-white border-slate-200 hover:border-slate-300 text-slate-700 hover:text-amber-600 shadow-sm"
              }`}
              title="Print document directly"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Off-screen dedicated PDF export target (Always mounted) */}
        <div className="fixed top-0 -left-[9999px] w-[794px] bg-white pointer-events-none z-[-9999]">
          <Invoice
            ref={invoiceRef}
            agency={agency}
            details={details}
            items={items}
            subtotal={subtotal}
            totalGST={totalGST}
            total={total}
            fmt={fmt}
          />
        </div>

        {/* Content View Layout */}
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 w-full pb-12">
          <div className="w-full">
            {activeTab === "editor" ? (
              <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
                <InvoiceDetails
                  details={details}
                  setDetails={setDetails}
                  onAutoGenerateNo={generateInvoiceNumber}
                  theme={theme}
                />

                <ItemsEditor
                  items={items}
                  updateItem={updateItem}
                  addItem={addItem}
                  removeItem={removeItem}
                  downloadPDF={downloadPDF}
                  isGenerating={isGenerating}
                  onFillSample={handleFillSample}
                  onClearItems={handleClearItems}
                  theme={theme}
                />
              </div>
            ) : (
              <div className="max-w-4xl mx-auto animate-fade-in py-2">
                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-4 px-2">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      Official Printable Invoice View
                    </span>
                    <button
                      onClick={downloadPDF}
                      disabled={isGenerating}
                      className="px-4 py-2 bg-amber-400 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-300 transition-all shadow-md flex items-center gap-1.5"
                    >
                      <span>📥</span>
                      <span>Export PDF Now</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-xl flex justify-center bg-slate-950/40 p-4 border border-slate-800">
                    <Invoice
                      agency={agency}
                      details={details}
                      items={items}
                      subtotal={subtotal}
                      totalGST={totalGST}
                      total={total}
                      fmt={fmt}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
