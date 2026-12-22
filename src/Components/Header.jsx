export default function Header({
  itemCount = 0,
  totalAmount = 0,
  fmt,
  theme = "light",
  onToggleTheme,
}) {
  const isDark = theme === "dark";

  return (
    <header
      className={`relative text-white border-b shadow-2xl overflow-hidden mb-6 transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 border-amber-500/20"
          : "bg-gradient-to-r from-slate-900 via-slate-800 to-amber-900 border-amber-500/30"
      }`}
    >
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow animation-delay-2000"></div>

      {/* Decorative Gold Accent Lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/0 via-amber-400 to-amber-500/0"></div>
      {/* <div className="absolute top-3 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-400/40 rounded-tl"></div> */}
      {/* <div className="absolute bottom-3 right-4 w-6 h-6 border-b-2 border-r-2 border-amber-400/40 rounded-br"></div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        {/* Brand & Logo */}
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-slate-900 rounded-2xl p-2 border border-amber-400/30 flex items-center justify-center shadow-lg">
              <img
                src="/Logo.png"
                alt="Saikrishna Agency"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-100 bg-clip-text text-transparent font-['Playfair_Display',serif]">
                  Saikrishna
                </span>{" "}
                <span className="text-slate-100 font-light font-['Montserrat',sans-serif]">
                  Agency
                </span>
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-400/10 text-amber-300 border border-amber-400/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                GST Ready
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-['Montserrat',sans-serif] tracking-wide flex items-center justify-center md:justify-start gap-2">
              <span>Professional Billing & Invoice Generator</span>
              <span className="inline-block text-amber-500/50">•</span>
              <span className="text-amber-300/80 font-mono text-xs">GSTIN: 33ABCDE1234F1Z5</span>
            </p>
          </div>
        </div>

        {/* Header Right Actions: Quick Summary & Theme Toggle Button */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button at top */}
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-amber-400/30 hover:border-amber-400/70 text-slate-200 text-xs font-bold shadow-lg transition-all duration-300 hover:scale-[1.03] group active:scale-95 cursor-pointer"
              title={`Switch to ${isDark ? "Light / White" : "Dark"} Theme`}
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                {isDark ? (
                  <span className="text-amber-400 text-base transform group-hover:rotate-45 transition-transform duration-300">
                    🌙
                  </span>
                ) : (
                  <span className="text-amber-300 text-base transform group-hover:rotate-90 transition-transform duration-300">
                    ☀️
                  </span>
                )}
              </div>
              <span className="bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent font-medium">
                {isDark ? "Dark" : "Light"} Mode
              </span>
              <div className="w-8 h-4 bg-slate-800 rounded-full border border-slate-700 relative p-0.5 ml-0.5 flex items-center">
                <div
                  className={`w-3 h-3 rounded-full bg-amber-400 transition-transform duration-300 ${
                    isDark ? "translate-x-4 bg-amber-400" : "translate-x-0 bg-yellow-300"
                  }`}
                ></div>
              </div>
            </button>
          )}

          {/* <div className="bg-slate-900/80 border border-slate-700/60 rounded-xl px-4 py-2 text-right hidden sm:block shadow-inner">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Items Added</span>
            <span className="text-sm font-bold text-amber-300 font-mono">{itemCount} line items</span>
          </div>

          <div className="bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/30 rounded-xl px-4 py-2 text-right shadow-inner">
            <span className="text-[10px] text-amber-300/80 uppercase tracking-wider block font-medium">Invoice Value</span>
            <span className="text-base sm:text-lg font-extrabold text-amber-300 font-mono">
              {fmt ? fmt(totalAmount) : `₹${totalAmount.toFixed(2)}`}
            </span>
          </div> */}
        </div>
      </div>
    </header>
  );
}
