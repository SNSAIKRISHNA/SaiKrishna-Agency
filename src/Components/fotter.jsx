export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 text-slate-300 border-t border-slate-800 overflow-hidden no-print">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-amber-400/30 p-1.5 flex items-center justify-center">
                <img src="/Logo.png" alt="Saikrishna Agency" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold font-['Playfair_Display',serif]">
                <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-100 bg-clip-text text-transparent">
                  Saikrishna
                </span>{" "}
                <span className="text-slate-100 font-light font-['Montserrat',sans-serif]">
                  Agency
                </span>
              </h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md font-['Montserrat',sans-serif]">
              Professional, fast, and compliant GST invoice generation system designed for modern Indian enterprises and trade agencies.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-['Montserrat',sans-serif]">
              Headquarters
            </h4>
            <p className="text-xs text-slate-400">Tamil Nadu, India</p>
            <p className="text-xs text-slate-400">Phone: +91 8489014499</p>
            <p className="text-xs text-slate-400">GSTIN: 33ABCDE1234F1Z5</p>
          </div>

          {/* Quick Info */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-['Montserrat',sans-serif]">
              System Features
            </h4>
            <p className="text-xs text-slate-400">Instant A4 PDF Downloads</p>
            <p className="text-xs text-slate-400">Automated Tax Calculations</p>
            <p className="text-xs text-slate-400">Offline & Local Processing</p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-['Montserrat',sans-serif]">
          <p>© {currentYear} Saikrishna Agency. All rights reserved.</p>
          <p className="text-[11px] text-slate-600">Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}