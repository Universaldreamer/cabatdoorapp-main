"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Printer, Loader2, Car, Users, MapPin, Calendar, Clock } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { addPdfHeader, printReceiptHtml } from "@/lib/receipt-utils";

interface RideCompletionInvoiceData {
  _id: string;
  bookingId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupLocation: { address: string; lat: number; lng: number };
  destinationLocation: { address: string; lat: number; lng: number };
  carType: string;
  distance: number;
  totalPrice: number;
  numberOfPersons: number;
  numberOfLuggage: number;
  pickupDateTime: Date;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  driverAssignedAt?: Date;
  completedAt?: Date;
  actualDistance?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface RideCompletionInvoiceProps {
  booking: RideCompletionInvoiceData;
  showActions?: boolean;
}

const fmt = (d: any) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const fmtTime = (d: any) =>
  new Date(d).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

const RideCompletionInvoice = ({ booking, showActions = false }: RideCompletionInvoiceProps) => {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);

  const displayId = booking.bookingId || (booking._id as any)?.toString().slice(-8).toUpperCase() || "N/A";
  const distance = booking.actualDistance ?? booking.distance;
  const completedDate = new Date(booking.completedAt ?? booking.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const W = pdf.internal.pageSize.getWidth();
      const M = 18;
      let y = 20;

      await addPdfHeader(pdf, "Ride Completion Invoice");
      y = 42;

      // Invoice meta
      pdf.setFontSize(9);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(17, 24, 39);
      pdf.text(`Invoice ID: ${displayId}`, M, y);
      pdf.text("Status: COMPLETED", W - M, y, { align: "right" });
      y += 6;
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(107, 114, 128);
      pdf.text(`Completed: ${completedDate}`, M, y);
      y += 10;

      // Divider
      pdf.setDrawColor(229, 231, 235);
      pdf.setLineWidth(0.3);
      pdf.line(M, y, W - M, y);
      y += 8;

      // Customer
      pdf.setFontSize(7);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(107, 114, 128);
      pdf.text("CUSTOMER", M, y);
      y += 5;
      pdf.setFontSize(9);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(17, 24, 39);
      pdf.text(booking.userName, M, y);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(75, 85, 99);
      pdf.text(`${booking.userPhone}  •  ${booking.userEmail}`, M, y + 5);
      y += 16;

      // Route
      pdf.setDrawColor(229, 231, 235);
      pdf.line(M, y, W - M, y);
      y += 8;
      pdf.setFontSize(7);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(107, 114, 128);
      pdf.text("ROUTE", M, y);
      y += 5;
      const fromLines = pdf.splitTextToSize(`From: ${booking.pickupLocation.address}`, W - 2 * M);
      pdf.setFontSize(8.5);
      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(17, 24, 39);
      pdf.text(fromLines, M, y);
      y += fromLines.length * 5 + 3;
      const toLines = pdf.splitTextToSize(`To:     ${booking.destinationLocation.address}`, W - 2 * M);
      pdf.text(toLines, M, y);
      y += toLines.length * 5 + 8;

      // Trip details
      pdf.setDrawColor(229, 231, 235);
      pdf.line(M, y, W - M, y);
      y += 8;
      pdf.setFontSize(7);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(107, 114, 128);
      pdf.text("TRIP DETAILS", M, y);
      y += 5;

      const col2 = W / 2 + 5;
      const rows = [
        ["Vehicle", booking.carType, "Distance", `${distance} km`],
        ["Passengers", `${booking.numberOfPersons}`, "Pickup", fmt(booking.pickupDateTime)],
        ...(booking.driverName ? [["Driver", booking.driverName, "Vehicle No.", booking.vehicleNumber ?? "—"]] : []),
      ];
      rows.forEach(([l1, v1, l2, v2]) => {
        pdf.setFontSize(7); pdf.setFont("helvetica", "bold"); pdf.setTextColor(107, 114, 128);
        pdf.text(l1, M, y); pdf.text(l2, col2, y); y += 4;
        pdf.setFontSize(8.5); pdf.setFont("helvetica", "normal"); pdf.setTextColor(17, 24, 39);
        pdf.text(v1, M, y); pdf.text(v2, col2, y); y += 6;
      });

      // Payment
      y += 2;
      pdf.setDrawColor(229, 231, 235);
      pdf.line(M, y, W - M, y);
      y += 8;
      pdf.setFontSize(7); pdf.setFont("helvetica", "bold"); pdf.setTextColor(107, 114, 128);
      pdf.text("PAYMENT", M, y); y += 5;

      pdf.setFillColor(17, 24, 39);
      pdf.roundedRect(M, y, W - 2 * M, 14, 2, 2, "F");
      pdf.setFontSize(9); pdf.setFont("helvetica", "bold"); pdf.setTextColor(255, 255, 255);
      pdf.text("Total Amount Paid", M + 4, y + 9);
      pdf.setTextColor(245, 158, 11);
      pdf.text(`Rs. ${booking.totalPrice}`, W - M - 4, y + 9, { align: "right" });
      y += 22;

      // Footer
      pdf.setFontSize(7.5); pdf.setFont("helvetica", "normal"); pdf.setTextColor(107, 114, 128);
      pdf.text("Thank you for choosing CabAtDoor  •  +91-7654466209  •  info@cabatdoor.com", W / 2, y, { align: "center" });

      pdf.save(`invoice-${displayId}.pdf`);
      toast.success("Invoice downloaded");
    } catch (e) {
      console.error(e);
      toast.error("Failed to generate PDF");
    } finally {
      setGenerating(false);
    }
  };

  const handlePrint = () => {
    const html = `
      <div class="receipt">
        <div class="header">
          <div class="header-left">
            <img src="/newlogobg.png" class="logo" alt="CabAtDoor" />
            <div>
              <div class="brand-name">CabAtDoor</div>
              <div class="brand-sub">Ride Invoice</div>
            </div>
          </div>
          <div class="header-right">
            <div class="id-label">Invoice ID</div>
            <div class="id-value">${displayId}</div>
          </div>
        </div>
        <div class="strip">
          <span class="badge badge-completed">Completed</span>
          <span class="strip-date">${completedDate}</span>
        </div>
        <div class="body">
          <div class="section-label">Customer</div>
          <div class="customer-name">${booking.userName}</div>
          <div class="customer-sub">${booking.userPhone} · ${booking.userEmail}</div>
          <div class="divider"></div>
          <div class="section-label">Route</div>
          <div class="route">
            <div class="route-item">
              <div class="route-dot dot-pickup"></div>
              <div class="route-label">Pickup</div>
              <div class="route-addr">${booking.pickupLocation.address}</div>
            </div>
            <div class="route-item">
              <div class="route-dot dot-dropoff"></div>
              <div class="route-label">Drop-off</div>
              <div class="route-addr">${booking.destinationLocation.address}</div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="section-label">Trip Details</div>
          <div class="grid">
            <div class="grid-cell"><div class="cell-label">Vehicle</div><div class="cell-value">${booking.carType}</div></div>
            <div class="grid-cell"><div class="cell-label">Distance</div><div class="cell-value">${distance} km</div></div>
            <div class="grid-cell"><div class="cell-label">Passengers</div><div class="cell-value">${booking.numberOfPersons}</div></div>
            <div class="grid-cell"><div class="cell-label">Pickup</div><div class="cell-value">${fmt(booking.pickupDateTime)}</div></div>
            <div class="grid-cell"><div class="cell-label">Time</div><div class="cell-value">${fmtTime(booking.pickupDateTime)}</div></div>
            <div class="grid-cell"><div class="cell-label">Completed</div><div class="cell-value">${completedDate}</div></div>
          </div>
          ${booking.driverName ? `
          <div class="divider"></div>
          <div class="section-label">Driver</div>
          <div class="driver-card">
            <div class="driver-icon">🚗</div>
            <div>
              <div class="driver-name">${booking.driverName}</div>
              <div class="driver-sub">${booking.vehicleModel ?? ""} · ${booking.vehicleNumber ?? ""} ${booking.driverPhone ? `· ${booking.driverPhone}` : ""}</div>
            </div>
          </div>` : ""}
          <div class="divider"></div>
          <div class="section-label">Payment</div>
          <div class="total-bar">
            <div><div class="total-label">Total Paid · Paid in Full</div></div>
            <div class="total-amount">₹${booking.totalPrice.toLocaleString()}</div>
          </div>
        </div>
        <div class="footer">
          <span class="footer-text">+91-7654466209 · info@cabatdoor.com</span>
          <span class="footer-text">Electronically generated</span>
        </div>
      </div>`;
    printReceiptHtml(html, `Invoice ${displayId}`);
  };

  return (
    <div className="space-y-4">
      {/* Actions */}
      {showActions && (
        <div className="flex items-center gap-2 px-5 pt-5">
          <Button
            onClick={handleDownload}
            disabled={generating}
            size="sm"
            className="h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-4 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {generating ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Download className="w-3.5 h-3.5 mr-1.5" />}
            {generating ? "Generating…" : "Download PDF"}
          </Button>
          <Button onClick={handlePrint} variant="outline" size="sm" className="h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-4">
            <Printer className="w-3.5 h-3.5 mr-1.5" />
            Print
          </Button>
        </div>
      )}

      {/* Invoice card */}
      <div ref={receiptRef} className="mx-4 mb-5 rounded-2xl border border-border/50 overflow-hidden bg-card">

        {/* Header */}
        <div className="bg-foreground px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 rounded-lg overflow-hidden bg-white/10 flex-shrink-0">
              <Image src="/newlogobg.png" alt="CabAtDoor" fill className="object-contain" />
            </div>
            <div>
              <p className="text-xs font-black text-primary tracking-tight leading-none">CabAtDoor</p>
              <p className="text-[0.5rem] text-white/40 font-bold uppercase tracking-widest mt-0.5">Ride Invoice</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[0.5rem] text-white/40 font-bold uppercase tracking-widest">Invoice ID</p>
            <p className="text-xs font-black text-white/90 font-mono">{displayId}</p>
          </div>
        </div>

        {/* Status strip */}
        <div className="px-5 py-3 bg-muted/30 border-b border-border/40 flex items-center justify-between">
          <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border-none">
            Completed
          </Badge>
          <p className="text-[0.625rem] text-muted-foreground font-medium">{completedDate}</p>
        </div>

        <div className="p-5 space-y-4">

          {/* Customer */}
          <div className="space-y-1">
            <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Customer</p>
            <p className="text-sm font-black text-foreground">{booking.userName}</p>
            <p className="text-[0.625rem] text-muted-foreground font-medium">{booking.userPhone} · {booking.userEmail}</p>
          </div>

          <div className="h-px bg-border/40" />

          {/* Route */}
          <div className="space-y-2">
            <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Route</p>
            <div className="space-y-1.5 pl-1 border-l-2 border-dashed border-border/60 ml-1">
              <div className="relative flex gap-2.5 items-start">
                <div className="absolute -left-[1.4rem] top-1 w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-card" />
                <div>
                  <p className="text-[0.5rem] font-bold text-muted-foreground uppercase tracking-widest">Pickup</p>
                  <p className="text-xs font-semibold text-foreground">{booking.pickupLocation.address}</p>
                </div>
              </div>
              <div className="relative flex gap-2.5 items-start pt-1">
                <div className="absolute -left-[1.4rem] top-2 w-2.5 h-2.5 rounded-full border-2 border-rose-500 bg-card" />
                <div>
                  <p className="text-[0.5rem] font-bold text-muted-foreground uppercase tracking-widest">Drop-off</p>
                  <p className="text-xs font-semibold text-foreground">{booking.destinationLocation.address}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-border/40" />

          {/* Trip grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Car,      label: "Vehicle",    value: booking.carType },
              { icon: MapPin,   label: "Distance",   value: `${distance} km` },
              { icon: Users,    label: "Passengers", value: `${booking.numberOfPersons}` },
              { icon: Calendar, label: "Pickup",     value: fmt(booking.pickupDateTime) },
              { icon: Clock,    label: "Time",       value: fmtTime(booking.pickupDateTime) },
              { icon: Clock,    label: "Completed",  value: fmt(booking.completedAt ?? booking.updatedAt) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-muted/30 rounded-xl p-2.5 space-y-1">
                <div className="flex items-center gap-1">
                  <Icon className="w-3 h-3 text-muted-foreground/60" />
                  <p className="text-[0.5rem] font-bold text-muted-foreground uppercase tracking-widest">{label}</p>
                </div>
                <p className="text-xs font-bold text-foreground">{value}</p>
              </div>
            ))}
          </div>

          {/* Driver */}
          {booking.driverName && (
            <>
              <div className="h-px bg-border/40" />
              <div className="flex items-center gap-3 bg-muted/30 rounded-xl p-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Car className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Driver</p>
                  <p className="text-xs font-bold text-foreground">{booking.driverName}</p>
                  <p className="text-[0.625rem] text-muted-foreground">{booking.vehicleModel} · {booking.vehicleNumber}</p>
                </div>
                {booking.driverPhone && (
                  <p className="text-[0.625rem] font-bold text-muted-foreground">{booking.driverPhone}</p>
                )}
              </div>
            </>
          )}

          <div className="h-px bg-border/40" />

          {/* Payment */}
          <div className="space-y-2">
            <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Payment</p>
            <div className="flex justify-between items-center bg-foreground rounded-xl px-3 py-3">
              <div>
                <p className="text-[0.5rem] font-black text-white/50 uppercase tracking-widest">Total Paid</p>
                <p className="text-[0.625rem] text-white/40 font-medium mt-0.5">Paid in full</p>
              </div>
              <p className="text-xl font-black text-primary">₹{booking.totalPrice.toLocaleString()}</p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-muted/20 border-t border-border/40 flex items-center justify-between">
          <p className="text-[0.5rem] text-muted-foreground font-medium">+91-7654466209 · info@cabatdoor.com</p>
          <p className="text-[0.5rem] text-muted-foreground font-medium">Electronically generated</p>
        </div>

      </div>
    </div>
  );
};

export default RideCompletionInvoice;
