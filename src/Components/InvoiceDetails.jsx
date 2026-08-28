export default function InvoiceDetails({ details, setDetails, onAutoGenerateNo, theme = "light" }) {
  const isDark = theme === "dark";

  function update(field, value) {
    setDetails((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div
      className={`border rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-md transition-colors duration-300 ${
        isDark
          ? "bg-slate-900/90 border-slate-800"
          : "bg-white/95 border-slate-200 text-slate-900"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b pb-4 mb-5 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-500 font-semibold shadow-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h3
              className={`text-lg font-bold font-['Plus_Jakarta_Sans',sans-serif] ${
                isDark ? "text-slate-100" : "text-slate-900"
              }`}
            >
              Invoice Metadata
            </h3>
            <p className={isDark ? "text-xs text-slate-400" : "text-xs text-slate-500"}>
              Specify client details & invoice details
            </p>
          </div>
        </div>

        {/* Invoice Number Badge with Auto-Generate trigger */}
        <div className="flex items-center gap-2">
          <div
            className={`border px-3.5 py-1.5 rounded-xl flex items-center gap-2 shadow-inner ${
              isDark
                ? "bg-slate-950 border-amber-500/30 text-amber-400"
                : "bg-amber-50/80 border-amber-400/40 text-amber-700"
            }`}
          >
            <span className={isDark ? "text-xs text-slate-400 font-medium" : "text-xs text-slate-600 font-medium"}>
              Invoice #:
            </span>
            <span
              className={`text-sm font-extrabold font-mono tracking-wide ${
                isDark ? "text-amber-400" : "text-amber-600"
              }`}
            >
              {details.invoiceNo || "INV-0001"}
            </span>
          </div>
          <button
            type="button"
            onClick={onAutoGenerateNo}
            className={`p-2 border rounded-xl transition-all duration-200 ${
              isDark
                ? "bg-slate-800 hover:bg-slate-700 text-amber-400 border-slate-700"
                : "bg-slate-100 hover:bg-slate-200 text-amber-600 border-slate-300"
            }`}
            title="Generate Next Invoice #"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Bill To Input */}
        <div className="space-y-1.5">
          <label
            className={`block text-xs font-semibold uppercase tracking-wider ${
              isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Bill To (Client Name) <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <input
              type="text"
              className={`w-full border rounded-xl pl-9 pr-3 py-2.5 text-sm transition-all duration-200 outline-none ${
                isDark
                  ? "bg-slate-950 border-slate-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-slate-100 placeholder-slate-500"
                  : "bg-slate-50 border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-slate-900 placeholder-slate-400"
              }`}
              placeholder="e.g. Sai Traders"
              value={details.to}
              onChange={(e) => update("to", e.target.value)}
            />
          </div>
        </div>

        {/* Place of Supply Input */}
        <div className="space-y-1.5">
          <label
            className={`block text-xs font-semibold uppercase tracking-wider ${
              isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Place of Supply <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <input
              type="text"
              className={`w-full border rounded-xl pl-9 pr-3 py-2.5 text-sm transition-all duration-200 outline-none ${
                isDark
                  ? "bg-slate-950 border-slate-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-slate-100 placeholder-slate-500"
                  : "bg-slate-50 border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-slate-900 placeholder-slate-400"
              }`}
              placeholder="e.g. Vellore, Tamil Nadu"
              value={details.place}
              onChange={(e) => update("place", e.target.value)}
            />
          </div>
        </div>

        {/* Invoice Date Input */}
        <div className="space-y-1.5">
          <label
            className={`block text-xs font-semibold uppercase tracking-wider ${
              isDark ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Invoice Date <span className="text-amber-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="date"
              className={`w-full border rounded-xl pl-9 pr-3 py-2.5 text-sm transition-all duration-200 outline-none cursor-pointer ${
                isDark
                  ? "bg-slate-950 border-slate-700 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-slate-100 placeholder-slate-500"
                  : "bg-slate-50 border-slate-300 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-slate-900 placeholder-slate-400"
              }`}
              value={details.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}