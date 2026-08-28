export default function Header({ itemCount = 0, totalAmount = 0, fmt }) {
  return (
    <header className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 text-white border-b border-amber-500/20 shadow-2xl overflow-hidden mb-6">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow animation-delay-2000"></div>

      {/* Decorative Gold Accent Lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/0 via-amber-400 to-amber-500/0"></div>
      <div className="absolute top-3 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-400/40 rounded-tl"></div>
      <div className="absolute bottom-3 right-4 w-6 h-6 border-b-2 border-r-2 border-amber-400/40 rounded-br"></div>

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

        {/* Live Quick Summary Cards Header Right */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-900/80 border border-slate-700/60 rounded-xl px-4 py-2 text-right hidden sm:block shadow-inner">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Items Added</span>
            <span className="text-sm font-bold text-amber-300 font-mono">{itemCount} line items</span>
          </div>

          <div className="bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/30 rounded-xl px-4 py-2 text-right shadow-inner">
            <span className="text-[10px] text-amber-300/80 uppercase tracking-wider block font-medium">Invoice Value</span>
            <span className="text-base sm:text-lg font-extrabold text-amber-300 font-mono">
              {fmt ? fmt(totalAmount) : `₹${totalAmount.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

