import React, { useState, useRef, useEffect } from "react";

const PRODUCTS_CATALOG = [
  { name: "Jai Moong Dal 1kg", price: 110, gst: 5 },
  { name: "Onion Rings 200g", price: 85, gst: 5 },
  { name: "Potato Twists 150g", price: 95, gst: 5 },
  { name: "PopX Basil Seed Drink 290ml", price: 50, gst: 5 },
  { name: "Wooper LD 50ml Pouch", price: 220, gst: 18 },
  { name: "Logas Gold Scheme", price: 1000, gst: 2.5 },
];

function ProductCatalogInput({ value, onChange, onSelectProduct, placeholder, isDark }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = PRODUCTS_CATALOG.filter((p) =>
    p.name.toLowerCase().includes((value || "").toLowerCase())
  );

  return (
    <div className="relative w-full" ref={containerRef}>
      <input
        type="text"
        className={`w-full border rounded-lg px-3 py-1.5 text-sm outline-none transition-all ${
          isDark
            ? "bg-slate-900 border-slate-700 focus:border-amber-400 text-slate-100 placeholder-slate-500"
            : "bg-slate-50 border-slate-300 focus:border-amber-500 text-slate-900 placeholder-slate-400"
        }`}
        placeholder={placeholder || "Click or type to choose catalog..."}
        value={value}
        onFocus={() => setIsOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setIsOpen(true);
        }}
      />
      {isOpen && (
        <div
          className={`absolute z-50 left-0 right-0 mt-1 max-h-60 overflow-y-auto border rounded-xl shadow-2xl backdrop-blur-xl ${
            isDark
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-slate-200"
          }`}
        >
          <div
            className={`p-2 text-[10px] font-semibold uppercase tracking-wider border-b flex justify-between items-center sticky top-0 backdrop-blur-md ${
              isDark
                ? "bg-slate-950/80 border-slate-800 text-slate-400"
                : "bg-slate-100/90 border-slate-200 text-slate-600"
            }`}
          >
            <span>Catalog Items</span>
            <span className="text-[9px] text-amber-500 font-bold">Select to auto-fill</span>
          </div>
          {filtered.length > 0 ? (
            filtered.map((prod) => (
              <button
                key={prod.name}
                type="button"
                className={`w-full text-left px-3 py-2 text-xs transition-colors flex justify-between items-center border-b last:border-0 group ${
                  isDark
                    ? "text-slate-200 border-slate-800/40 hover:bg-amber-500/15 hover:text-amber-300"
                    : "text-slate-800 border-slate-100 hover:bg-amber-50 hover:text-amber-700"
                }`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelectProduct(prod);
                  setIsOpen(false);
                }}
              >
                <span className="font-medium group-hover:translate-x-0.5 transition-transform">
                  {prod.name}
                </span>
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-md border ${
                    isDark
                      ? "text-amber-400 bg-amber-400/10 border-amber-400/20 group-hover:border-amber-400/40"
                      : "text-amber-700 bg-amber-100/80 border-amber-300 group-hover:border-amber-400"
                  }`}
                >
                  ₹{prod.price} <span className={isDark ? "text-[9px] text-slate-400" : "text-[9px] text-slate-500"}>({prod.gst}% GST)</span>
                </span>
              </button>
            ))
          ) : (
            <div className={`px-3 py-2.5 text-xs italic ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              No matching catalog item found. Enter custom item name.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ItemsEditor({
  items,
  updateItem,
  addItem,
  removeItem,
  downloadPDF,
  isGenerating,
  onFillSample,
  onClearItems,
  theme = "light",
}) {
  const isDark = theme === "dark";

  function handleSelectCatalogProduct(id, product) {
    updateItem(id, "name", product.name);
    updateItem(id, "price", product.price);
    updateItem(id, "gst", product.gst);
  }

  const subtotal = items.reduce((acc, it) => acc + (it.qty || 0) * (it.price || 0), 0);
  const totalGst = items.reduce((acc, it) => {
    const base = (it.qty || 0) * (it.price || 0);
    return acc + (base * (it.gst || 0)) / 100;
  }, 0);
  const grandTotal = subtotal + totalGst;

  return (
    <div
      className={`border rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-md transition-colors duration-300 ${
        isDark
          ? "bg-slate-900/90 border-slate-800"
          : "bg-white/95 border-slate-200 text-slate-900"
      }`}
    >
      {/* Section Header */}
      <div
        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4 mb-5 gap-3 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-500 font-semibold shadow-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
          </div>
          <div>
            <h3
              className={`text-lg font-bold font-['Plus_Jakarta_Sans',sans-serif] ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}
            >
              Line Items
            </h3>
            <p className={isDark ? "text-xs text-slate-400" : "text-xs text-slate-500"}>Add products, quantities & tax rates</p>
          </div>
        </div>

        {/* Quick Toolbar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onFillSample}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-400/10 text-amber-300 border border-amber-400/30 hover:bg-amber-400/20 transition-all flex items-center gap-1.5"
          >
            <span>⚡</span>
            <span>Sample Invoice</span>
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearItems}
              className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 hover:text-red-400 hover:border-red-400/40 transition-all"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Desktop Table Headers */}
      <div className="hidden lg:grid grid-cols-12 gap-3 mb-3 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        <div className="col-span-1">#</div>
        <div className="col-span-4">Product Description</div>
        <div className="col-span-2 text-center">Qty</div>
        <div className="col-span-2 text-right">Price (₹)</div>
        <div className="col-span-1 text-center">GST %</div>
        <div className="col-span-2 text-right pr-2">Total (₹)</div>
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {items.map((it, idx) => {
          const lineBase = (it.qty || 0) * (it.price || 0);
          const lineTax = (lineBase * (it.gst || 0)) / 100;
          const lineTotal = lineBase + lineTax;

          return (
            <div
              key={it.id}
              className={`border rounded-xl p-4 transition-all duration-200 ${
                isDark
                  ? "bg-slate-950/80 border-slate-800 hover:border-slate-700"
                  : "bg-slate-50/90 border-slate-200 hover:border-slate-300 shadow-sm"
              }`}
            >
              {/* Desktop Row Layout */}
              <div className="hidden lg:grid grid-cols-12 gap-3 items-center">
                <div
                  className={`col-span-1 flex items-center gap-2 font-mono text-sm font-semibold ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => removeItem(it.id)}
                    className={`p-1 rounded-md transition-colors ${
                      isDark
                        ? "text-slate-500 hover:text-red-400 hover:bg-slate-800"
                        : "text-slate-400 hover:text-red-500 hover:bg-red-50"
                    }`}
                    title="Remove line item"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                  <span>{idx + 1}</span>
                </div>

                {/* Product Name Input + Dropdown */}
                <div className="col-span-4">
                  <ProductCatalogInput
                    value={it.name}
                    placeholder="Enter item name or click for catalog..."
                    onChange={(val) => updateItem(it.id, "name", val)}
                    onSelectProduct={(prod) => handleSelectCatalogProduct(it.id, prod)}
                    isDark={isDark}
                  />
                </div>

                {/* Qty Stepper */}
                <div className="col-span-2 flex items-center justify-center">
                  <div
                    className={`flex items-center border rounded-lg overflow-hidden ${
                      isDark
                        ? "bg-slate-900 border-slate-700"
                        : "bg-white border-slate-300 shadow-sm"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => updateItem(it.id, "qty", Math.max(1, (it.qty || 1) - 1))}
                      className={`px-2 py-1 transition-colors ${
                        isDark
                          ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      }`}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      className={`w-12 bg-transparent text-center text-sm font-semibold focus:outline-none ${
                        isDark ? "text-slate-100" : "text-slate-900"
                      }`}
                      value={it.qty}
                      onChange={(e) => updateItem(it.id, "qty", Math.max(1, parseInt(e.target.value) || 1))}
                    />
                    <button
                      type="button"
                      onClick={() => updateItem(it.id, "qty", (it.qty || 0) + 1)}
                      className={`px-2 py-1 transition-colors ${
                        isDark
                          ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      }`}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price Input */}
                <div className="col-span-2">
                  <div className="relative">
                    <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-semibold">₹</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className={`w-full border rounded-lg pl-6 pr-2 py-1.5 text-sm text-right font-mono outline-none ${
                        isDark
                          ? "bg-slate-900 border-slate-700 focus:border-amber-400 text-slate-100"
                          : "bg-white border-slate-300 focus:border-amber-500 text-slate-900 shadow-sm"
                      }`}
                      value={it.price}
                      onChange={(e) => updateItem(it.id, "price", parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>

                {/* GST Dropdown */}
                <div className="col-span-1">
                  <select
                    className={`w-full border text-xs rounded-lg px-2 py-1.5 outline-none cursor-pointer ${
                      isDark
                        ? "bg-slate-900 border-slate-700 focus:border-amber-400 text-slate-100"
                        : "bg-white border-slate-300 focus:border-amber-500 text-slate-900 shadow-sm"
                    }`}
                    value={it.gst}
                    onChange={(e) => updateItem(it.id, "gst", parseFloat(e.target.value) || 0)}
                  >
                    <option value={0}>0%</option>
                    <option value={2.5}>2.5%</option>
                    <option value={5}>5%</option>
                    <option value={9}>9%</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </div>

                {/* Line Total Display */}
                <div className="col-span-2 text-right">
                  <div className={`text-sm font-bold font-mono ${isDark ? "text-amber-400" : "text-amber-600"}`}>
                    ₹{lineTotal.toFixed(2)}
                  </div>
                  {it.gst > 0 && (
                    <div className={isDark ? "text-[10px] text-slate-500 font-mono" : "text-[10px] text-slate-400 font-mono"}>
                      (Tax: ₹{lineTax.toFixed(2)})
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile / Tablet Responsive Layout */}
              <div className="lg:hidden space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold font-mono ${isDark ? "text-amber-400" : "text-amber-600"}`}>
                    Item #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(it.id)}
                    className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 bg-red-500/10 px-2 py-1 rounded-md"
                  >
                    <span>Remove</span>
                  </button>
                </div>

                <div>
                  <label className={`block text-[11px] mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    Item Name
                  </label>
                  <ProductCatalogInput
                    value={it.name}
                    placeholder="Enter item name or choose catalog..."
                    onChange={(val) => updateItem(it.id, "name", val)}
                    onSelectProduct={(prod) => handleSelectCatalogProduct(it.id, prod)}
                    isDark={isDark}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={`block text-[11px] mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>Qty</label>
                    <input
                      type="number"
                      min="1"
                      className={`w-full border rounded-lg px-2 py-1.5 text-sm text-center font-mono ${
                        isDark ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-300 text-slate-900"
                      }`}
                      value={it.qty}
                      onChange={(e) => updateItem(it.id, "qty", parseInt(e.target.value) || 1)}
                    />
                  </div>

                  <div>
                    <label className={`block text-[11px] mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>Price (₹)</label>
                    <input
                      type="number"
                      min="0"
                      className={`w-full border rounded-lg px-2 py-1.5 text-sm text-right font-mono ${
                        isDark ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-300 text-slate-900"
                      }`}
                      value={it.price}
                      onChange={(e) => updateItem(it.id, "price", parseFloat(e.target.value) || 0)}
                    />
                  </div>

                  <div>
                    <label className={`block text-[11px] mb-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>GST %</label>
                    <select
                      className={`w-full border text-xs rounded-lg px-2 py-2 ${
                        isDark ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-300 text-slate-900"
                      }`}
                      value={it.gst}
                      onChange={(e) => updateItem(it.id, "gst", parseFloat(e.target.value) || 0)}
                    >
                      <option value={0}>0%</option>
                      <option value={2.5}>2.5%</option>
                      <option value={5}>5%</option>
                      <option value={9}>9%</option>
                      <option value={12}>12%</option>
                      <option value={18}>18%</option>
                      <option value={28}>28%</option>
                    </select>
                  </div>
                </div>

                <div
                  className={`flex justify-between items-center p-2.5 rounded-lg border text-xs ${
                    isDark
                      ? "bg-slate-900/60 border-slate-800"
                      : "bg-slate-100 border-slate-200"
                  }`}
                >
                  <span className={isDark ? "text-slate-400" : "text-slate-600"}>Line Total:</span>
                  <span className={`font-bold font-mono text-sm ${isDark ? "text-amber-400" : "text-amber-600"}`}>
                    ₹{lineTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {items.length === 0 && (
        <div className={`text-center py-10 border border-dashed rounded-xl my-4 ${isDark ? "bg-slate-950/40 border-slate-800" : "bg-slate-50 border-slate-300"}`}>
          <p className={`text-sm mb-3 ${isDark ? "text-slate-400" : "text-slate-600"}`}>No line items added yet.</p>
          <button
            type="button"
            onClick={() => addItem({ id: Date.now(), name: "", qty: 1, price: 0, gst: 5 })}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md"
          >
            + Add First Line Item
          </button>
        </div>
      )}

      {/* Action Buttons & Grand Total Summary */}
      <div className={`mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t ${isDark ? "border-slate-800" : "border-slate-200"}`}>
        <button
          type="button"
          onClick={() => addItem({ id: Date.now(), name: "", qty: 1, price: 0, gst: 5 })}
          className={`px-5 py-2.5 border font-semibold rounded-xl text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
            isDark
              ? "bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700 hover:border-amber-400/50"
              : "bg-slate-100 hover:bg-slate-200 text-amber-800 border-slate-300 hover:border-amber-500"
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Custom Line Item</span>
        </button>

        {/* Action Button: Download PDF */}
        <button
          type="button"
          onClick={downloadPDF}
          disabled={isGenerating}
          className={`px-6 py-3 rounded-xl font-extrabold text-sm transition-all duration-300 shadow-xl flex items-center justify-center gap-2.5 ${
            isGenerating
              ? "bg-slate-700 text-slate-400 cursor-not-allowed"
              : "bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02]"
          }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-slate-900" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Generating PDF...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Download Official PDF</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}


