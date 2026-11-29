import jsPDF from "jspdf";

// Fetch image as base64 for jsPDF
export async function getBase64Image(url: string): Promise<string> {
  const res = await fetch(url);
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Shared PDF header with logo
export async function addPdfHeader(pdf: jsPDF, title: string) {
  const W = pdf.internal.pageSize.getWidth();
  const M = 18;

  // Dark header bar
  pdf.setFillColor(17, 24, 39);
  pdf.rect(0, 0, W, 30, "F");

  // Try to add logo
  try {
    const logoBase64 = await getBase64Image("/newlogobg.png");
    pdf.addImage(logoBase64, "PNG", M, 5, 20, 20);
  } catch {
    // fallback: just text
  }

  // Brand name
  pdf.setFontSize(15);
  pdf.setFont("helvetica", "bold");
  pdf.setTextColor(245, 158, 11);
  pdf.text("CabAtDoor", M + 24, 16);

  // Title right
  pdf.setFontSize(8);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(156, 163, 175);
  pdf.text(title, W - M, 16, { align: "right" });

  // Tagline
  pdf.setFontSize(6.5);
  pdf.setTextColor(107, 114, 128);
  pdf.text("+91-7654466209  •  info@cabatdoor.com", M + 24, 23);
}

// Print a receipt using a self-contained HTML page
export function printReceiptHtml(html: string, title: string) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #fff; color: #111; padding: 0; }
    @media print { body { margin: 0; } @page { margin: 10mm; } }

    .receipt { max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; }
    .header { background: #111827; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; }
    .header-left { display: flex; align-items: center; gap: 12px; }
    .logo { width: 36px; height: 36px; object-fit: contain; border-radius: 8px; }
    .brand-name { font-size: 13px; font-weight: 900; color: #f59e0b; letter-spacing: -0.02em; }
    .brand-sub { font-size: 8px; color: rgba(255,255,255,0.4); font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; margin-top: 2px; }
    .header-right { text-align: right; }
    .id-label { font-size: 8px; color: rgba(255,255,255,0.4); font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; }
    .id-value { font-size: 11px; font-weight: 900; color: rgba(255,255,255,0.9); font-family: monospace; margin-top: 2px; }

    .strip { background: #f9fafb; border-bottom: 1px solid #e5e7eb; padding: 10px 20px; display: flex; align-items: center; justify-content: space-between; }
    .badge { font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; padding: 3px 8px; border-radius: 6px; }
    .badge-pending   { background: #fef3c7; color: #d97706; }
    .badge-confirmed { background: #dbeafe; color: #2563eb; }
    .badge-completed { background: #d1fae5; color: #059669; }
    .badge-cancelled { background: #fee2e2; color: #dc2626; }
    .strip-date { font-size: 10px; color: #6b7280; font-weight: 500; }

    .body { padding: 20px; }
    .section-label { font-size: 8px; font-weight: 900; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 6px; }
    .customer-name { font-size: 14px; font-weight: 900; color: #111; margin-bottom: 2px; }
    .customer-sub { font-size: 10px; color: #6b7280; }
    .divider { height: 1px; background: #e5e7eb; margin: 14px 0; }

    .route { padding-left: 8px; border-left: 2px dashed #d1d5db; margin-left: 4px; }
    .route-item { position: relative; margin-bottom: 10px; }
    .route-dot { position: absolute; left: -14px; top: 4px; width: 10px; height: 10px; border-radius: 50%; border: 2px solid; background: #fff; }
    .dot-pickup { border-color: #10b981; }
    .dot-dropoff { border-color: #f43f5e; }
    .route-label { font-size: 8px; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }
    .route-addr { font-size: 11px; font-weight: 600; color: #111; margin-top: 1px; }

    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .grid-cell { background: #f9fafb; border-radius: 10px; padding: 10px; }
    .cell-label { font-size: 8px; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 3px; }
    .cell-value { font-size: 11px; font-weight: 700; color: #111; }

    .driver-card { display: flex; align-items: center; gap: 12px; background: #f9fafb; border-radius: 10px; padding: 12px; }
    .driver-icon { width: 32px; height: 32px; border-radius: 8px; background: #fef3c7; border: 1px solid #fde68a; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
    .driver-name { font-size: 12px; font-weight: 700; color: #111; }
    .driver-sub { font-size: 10px; color: #6b7280; margin-top: 1px; }

    .payment-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .pay-label { font-size: 11px; color: #6b7280; }
    .pay-value { font-size: 11px; font-weight: 700; color: #111; }
    .pay-advance { color: #059669; }
    .total-bar { background: #111827; border-radius: 10px; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
    .total-label { font-size: 9px; font-weight: 900; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 0.15em; }
    .total-amount { font-size: 20px; font-weight: 900; color: #f59e0b; }

    .footer { background: #f9fafb; border-top: 1px solid #e5e7eb; padding: 10px 20px; display: flex; justify-content: space-between; }
    .footer-text { font-size: 9px; color: #9ca3af; }
  </style>
</head>
<body>
  ${html}
</body>
</html>`);
  w.document.close();
  setTimeout(() => { w.print(); }, 600);
}
