import { forwardRef } from "react";

// Helper function to convert numbers to Indian Rupees in words
function numberToWords(num) {
  if (num <= 0) return "Zero Rupees Only";
  const a = [
    "", "One ", "Two ", "Three ", "Four ", "Five ", "Six ", "Seven ", "Eight ", "Nine ",
    "Ten ", "Eleven ", "Twelve ", "Thirteen ", "Fourteen ", "Fifteen ", "Sixteen ", "Seventeen ", "Eighteen ", "Nineteen "
  ];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function inWords(n) {
    if ((n = n.toString()).length > 9) return "overflow";
    const n_array = ("000000000" + n).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n_array) return "";
    let str = "";
    str += n_array[1] != 0 ? (a[Number(n_array[1])] || b[n_array[1][0]] + " " + a[n_array[1][1]]) + "Crore " : "";
    str += n_array[2] != 0 ? (a[Number(n_array[2])] || b[n_array[2][0]] + " " + a[n_array[2][1]]) + "Lakh " : "";
    str += n_array[3] != 0 ? (a[Number(n_array[3])] || b[n_array[3][0]] + " " + a[n_array[3][1]]) + "Thousand " : "";
    str += n_array[4] != 0 ? (a[Number(n_array[4])] || b[n_array[4][0]] + " " + a[n_array[4][1]]) + "Hundred " : "";
    str += n_array[5] != 0 ? ((str != "") ? "and " : "") + (a[Number(n_array[5])] || b[n_array[5][0]] + " " + a[n_array[5][1]]) : "";
    return str;
  }

  const integerPart = Math.floor(num);
  const decimalPart = Math.round((num - integerPart) * 100);
  let words = inWords(integerPart) + "Rupees";
  if (decimalPart > 0) {
    words += " and " + inWords(decimalPart) + "Paise";
  }
  return words + " Only";
}

const Invoice = forwardRef(function Invoice(
  { agency, details, items, subtotal, totalGST, total, fmt },
  ref
) {
  const grandTotalVal = total();
  const subtotalVal = subtotal();
  const gstVal = totalGST();

  return (
    <div
      ref={ref}
      style={{
        width: "794px",
        minHeight: "1050px",
        backgroundColor: "#ffffff",
        color: "#0f172a",
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        fontSize: "12px",
        lineHeight: "1.4",
        padding: "28px",
        boxSizing: "border-box",
        border: "1px solid #1e293b",
        margin: "0 auto",
      }}
    >
      {/* Invoice Document Header */}
      <div 
        style={{
          textAlign: "center",
          borderBottom: "2px solid #0f172a",
          paddingBottom: "8px",
          marginBottom: "20px",
        }}
      >
        <h1 
          style={{
            fontSize: "18px",
            fontWeight: "800",
            letterSpacing: "2px",
            color: "#0f172a",
            margin: "0",
            textTransform: "uppercase",
          }}
        >
          INVOICE
        </h1>
        <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#64748b" }}>
          (Issued under Section 31 of CGST Act, 2017)
        </p>
      </div>

      {/* Supplier Info & Invoice Meta Grid */}
      <div 
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* Left: Supplier Details */}
        <div 
          style={{
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
            padding: "14px",
            backgroundColor: "#ffffff",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
            <img
              src="/Logo.png"
              alt="Saikrishna Agency Logo"
              style={{ width: "48px", height: "48px", objectFit: "contain" }}
            />
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0" }}>
                {agency.name}
              </h2>
              <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#475569" }}>
                {agency.address}
              </p>
            </div>
          </div>
          <div style={{ fontSize: "11px", color: "#334155", borderTop: "1px solid #e2e8f0", paddingTop: "8px" }}>
            <p style={{ margin: "2px 0" }}>
              <strong>Phone:</strong> {agency.phone} | <strong>Email:</strong> info@saikrishnaagency.com
            </p>
            <p style={{ margin: "4px 0 0 0", fontSize: "12px" }}>
              <strong style={{ color: "#0f172a" }}>GSTIN:</strong>{" "}
              <span style={{ fontFamily: "monospace", fontWeight: "700", color: "#b45309" }}>
                {agency.gst}
              </span>
            </p>
          </div>
        </div>

        {/* Right: Invoice Metadata */}
        <div 
          style={{
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
            padding: "14px",
            backgroundColor: "#f8fafc",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
            <tbody>
              <tr>
                <td style={{ padding: "4px 0", color: "#64748b", fontWeight: "600" }}>Invoice No:</td>
                <td style={{ padding: "4px 0", textAlign: "right", fontFamily: "monospace", fontWeight: "800", fontSize: "13px", color: "#0f172a" }}>
                  {details.invoiceNo || "INV-0001"}
                </td>
              </tr>
              <tr>
                <td style={{ padding: "4px 0", color: "#64748b", fontWeight: "600" }}>Invoice Date:</td>
                <td style={{ padding: "4px 0", textAlign: "right", fontWeight: "700", color: "#0f172a" }}>
                  {details.date || new Date().toISOString().split("T")[0]}
                </td>
              </tr>
              <tr>
                <td style={{ padding: "4px 0", color: "#64748b", fontWeight: "600" }}>Place of Supply:</td>
                <td style={{ padding: "4px 0", textAlign: "right", fontWeight: "700", color: "#0f172a" }}>
                  {details.place || "Tamil Nadu"} (State Code: 33)
                </td>
              </tr>
              <tr>
                <td style={{ padding: "4px 0", color: "#64748b", fontWeight: "600" }}>Reverse Charge:</td>
                <td style={{ padding: "4px 0", textAlign: "right", fontWeight: "700", color: "#0f172a" }}>
                  No
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer / Billed To Section */}
      <div 
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "6px",
          marginBottom: "20px",
          overflow: "hidden",
        }}
      >
        <div 
          style={{
            backgroundColor: "#f1f5f9",
            padding: "6px 14px",
            borderBottom: "1px solid #cbd5e1",
            fontWeight: "800",
            fontSize: "11px",
            color: "#0f172a",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          Details of Receiver (Billed To)
        </div>
        <div style={{ padding: "12px 14px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
            {details.to || "Client Name"}
          </h3>
          <p style={{ margin: "0", fontSize: "11px", color: "#475569" }}>
            <strong>Place of Supply / Address:</strong> {details.place || "N/A"}
          </p>
          <p style={{ margin: "3px 0 0 0", fontSize: "11px", color: "#475569" }}>
            <strong>State:</strong> Tamil Nadu | <strong>Country:</strong> India
          </p>
        </div>
      </div>

      {/* Line Items Table */}
      <div style={{ marginBottom: "20px" }}>
        <table 
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "11px",
            border: "1px solid #0f172a",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#0f172a", color: "#ffffff", textAlign: "left" }}>
              <th style={{ padding: "8px 6px", border: "1px solid #1e293b", width: "30px", textAlign: "center" }}>S.No</th>
              <th style={{ padding: "8px 10px", border: "1px solid #1e293b" }}>Item & Description</th>
              <th style={{ padding: "8px 6px", border: "1px solid #1e293b", width: "65px", textAlign: "center" }}>HSN/SAC</th>
              <th style={{ padding: "8px 6px", border: "1px solid #1e293b", width: "45px", textAlign: "center" }}>Qty</th>
              <th style={{ padding: "8px 8px", border: "1px solid #1e293b", width: "75px", textAlign: "right" }}>Rate (₹)</th>
              <th style={{ padding: "8px 8px", border: "1px solid #1e293b", width: "80px", textAlign: "right" }}>Taxable (₹)</th>
              <th style={{ padding: "8px 6px", border: "1px solid #1e293b", width: "50px", textAlign: "center" }}>GST %</th>
              <th style={{ padding: "8px 8px", border: "1px solid #1e293b", width: "75px", textAlign: "right" }}>GST (₹)</th>
              <th style={{ padding: "8px 10px", border: "1px solid #1e293b", width: "85px", textAlign: "right" }}>Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, idx) => {
              const base = (it.qty || 0) * (it.price || 0);
              const gstAmt = (base * (it.gst || 0)) / 100;
              const rowTotal = base + gstAmt;

              return (
                <tr 
                  key={it.id || idx}
                  style={{ backgroundColor: idx % 2 === 0 ? "#ffffff" : "#f8fafc" }}
                >
                  <td style={{ padding: "8px 6px", border: "1px solid #cbd5e1", textAlign: "center", fontFamily: "monospace", color: "#475569" }}>
                    {idx + 1}
                  </td>
                  <td style={{ padding: "8px 10px", border: "1px solid #cbd5e1", fontWeight: "700", color: "#0f172a" }}>
                    {it.name || "Custom Item"}
                  </td>
                  <td style={{ padding: "8px 6px", border: "1px solid #cbd5e1", textAlign: "center", fontFamily: "monospace", color: "#64748b" }}>
                    1904
                  </td>
                  <td style={{ padding: "8px 6px", border: "1px solid #cbd5e1", textAlign: "center", fontFamily: "monospace", fontWeight: "600" }}>
                    {it.qty}
                  </td>
                  <td style={{ padding: "8px 8px", border: "1px solid #cbd5e1", textAlign: "right", fontFamily: "monospace" }}>
                    {fmt(it.price)}
                  </td>
                  <td style={{ padding: "8px 8px", border: "1px solid #cbd5e1", textAlign: "right", fontFamily: "monospace", fontWeight: "600" }}>
                    {fmt(base)}
                  </td>
                  <td style={{ padding: "8px 6px", border: "1px solid #cbd5e1", textAlign: "center", fontFamily: "monospace", fontWeight: "600" }}>
                    {it.gst}%
                  </td>
                  <td style={{ padding: "8px 8px", border: "1px solid #cbd5e1", textAlign: "right", fontFamily: "monospace" }}>
                    {fmt(gstAmt)}
                  </td>
                  <td style={{ padding: "8px 10px", border: "1px solid #cbd5e1", textAlign: "right", fontFamily: "monospace", fontWeight: "800", color: "#0f172a" }}>
                    {fmt(rowTotal)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Section: Amount in Words + Financial Totals */}
      <div 
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {/* Left Column: Number to Words & Terms */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div 
            style={{
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              padding: "10px 12px",
              backgroundColor: "#f8fafc",
            }}
          >
            <span style={{ fontSize: "10px", fontWeight: "800", textTransform: "uppercase", color: "#64748b", display: "block", marginBottom: "2px" }}>
              Invoice Amount in Words
            </span>
            <p style={{ margin: "0", fontSize: "11px", fontWeight: "700", fontStyle: "italic", color: "#0f172a" }}>
              {numberToWords(grandTotalVal)}
            </p>
          </div>

          <div 
            style={{
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              padding: "10px 12px",
              backgroundColor: "#ffffff",
              fontSize: "10px",
              color: "#475569",
            }}
          >
            <span style={{ fontWeight: "800", color: "#0f172a", display: "block", marginBottom: "3px" }}>
              Terms & Conditions:
            </span>
            <p style={{ margin: "1px 0" }}>1. Goods once sold will not be taken back or exchanged.</p>
            <p style={{ margin: "1px 0" }}>2. Subject to Tamil Nadu jurisdiction only.</p>
            <p style={{ margin: "1px 0" }}>3. E. & O.E. (Errors and Omissions Excepted).</p>
          </div>
        </div>

        {/* Right Column: Financial Totals Box */}
        <div>
          <table 
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "11px",
              border: "1px solid #cbd5e1",
            }}
          >
            <tbody>
              <tr>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #e2e8f0", color: "#475569" }}>
                  Sub Total (Taxable Value):
                </td>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #e2e8f0", textAlign: "right", fontFamily: "monospace", fontWeight: "700" }}>
                  {fmt(subtotalVal)}
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #e2e8f0", color: "#475569" }}>
                  CGST (Central Tax):
                </td>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #e2e8f0", textAlign: "right", fontFamily: "monospace", fontWeight: "700" }}>
                  {fmt(gstVal / 2)}
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #e2e8f0", color: "#475569" }}>
                  SGST (State Tax):
                </td>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #e2e8f0", textAlign: "right", fontFamily: "monospace", fontWeight: "700" }}>
                  {fmt(gstVal / 2)}
                </td>
              </tr>
              <tr style={{ backgroundColor: "#f8fafc" }}>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #cbd5e1", fontWeight: "700", color: "#0f172a" }}>
                  Total Tax Amount:
                </td>
                <td style={{ padding: "6px 10px", borderBottom: "1px solid #cbd5e1", textAlign: "right", fontFamily: "monospace", fontWeight: "700", color: "#0f172a" }}>
                  {fmt(gstVal)}
                </td>
              </tr>
              <tr style={{ backgroundColor: "#f1f5f9" }}>
                <td style={{ padding: "10px 10px", fontWeight: "800", fontSize: "13px", color: "#0f172a" }}>
                  Grand Total:
                </td>
                <td style={{ padding: "10px 10px", textAlign: "right", fontFamily: "monospace", fontWeight: "800", fontSize: "14px", color: "#0f172a" }}>
                  {fmt(grandTotalVal)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Signature & Bank Details Block */}
      <div 
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "20px",
          borderTop: "2px solid #0f172a",
          paddingTop: "14px",
          alignItems: "end",
        }}
      >
        <div style={{ fontSize: "10px", color: "#475569", lineHeight: "1.5" }}>
          <p style={{ margin: "0 0 2px 0", fontWeight: "800", color: "#0f172a" }}>
            Bank Account Details for Remittance:
          </p>
          <p style={{ margin: "0" }}>Bank: HDFC Bank Ltd | A/C No: 50200012345678</p>
          <p style={{ margin: "0" }}>IFSC: HDFC0001234 | Branch: Vellore Main</p>
          <p style={{ margin: "0" }}>UPI: 8489014499@paytm</p>
        </div>

        <div style={{ textAlign: "right" }}>
          <div style={{ height: "45px" }}></div>
          <div style={{ borderTop: "1px solid #0f172a", paddingTop: "4px" }}>
            <p style={{ margin: "0", fontWeight: "800", fontSize: "12px", color: "#0f172a" }}>
              For SAIKRISHNA AGENCY
            </p>
            <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#64748b" }}>
              Authorized Signatory
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Invoice;



