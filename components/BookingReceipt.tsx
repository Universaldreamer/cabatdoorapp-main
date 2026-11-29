"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Printer, Loader2, MapPin, Calendar, Clock, Car, Users, Briefcase } from "lucide-react";
import jsPDF from "jspdf";
import { formatBookingDate, formatBookingTime } from "@/lib/booking-date";
import { addPdfHeader, printReceiptHtml } from "@/lib/receipt-utils";

export interface BookingReceiptData {
  _id: string;
  bookingId?: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupLocation: { address: string; lat?: number; lng?: number };
  destinationLocation: { address: string; lat?: number; lng?: number };
  carType: string;
  distance: number;
  pricePerKm: number;
  totalPrice: number;
  numberOfPersons: number;
  numberOfLuggage: number;
  pickupDateTime: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
  advancePayment?: number;
  tripType?: "oneWay" | "roundTrip";
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  driverAssignedAt?: string;
  completedAt?: string;
}

interface BookingReceiptProps {
  booking: BookingReceiptData;
  showActions?: boolean;
  onDownload?: () => void;
  onPrint?: () => void;
}

const STATUS_STYLES: Record<string, string> = {
  pending:   "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  confirmed: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
};

export function BookingReceipt({ booking, showActions = true, onDownload, onPrint }: BookingReceiptProps) {
  const [generating, setGenerating] = useState(false);

  const displayId = booking.bookingId || booking._id?.toString().slice(-8).toUpperCase() || "N/A";
  const advance = booking.advancePayment ?? Math.round(booking.totalPrice * 0.1);
  const remaining = booking.totalPrice - advance;
  const issuedDate = new Date(booking.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const W = pdf.internal.pageSize.getWidth();
      const M = 18;
      let y = 20;

      await addPdfHeader(pdf, "Booking Receipt");
      y = 42;

      // Meta
      pdf.setFontSize(9); pdf.setFont("helvetica", "bold"); pdf.setTextColor(17, 24, 39);
      pdf.text(`Booking ID: ${displayId}`, M, y);
      pdf.text(`Status: ${booking.status.toUpperCase()}`, W - M, y, { align: "right" });
      y += 6;
      pdf.setFont("helvetica", "normal"); pdf.setFontSize(8); pdf.setTextColor(107, 114, 128);
      pdf.text(`Issued: ${issuedDate}`, M, y);
      y += 10;

      const line = () => { pdf.setDrawColor(229, 231, 235); pdf.setLineWidth(0.3); pdf.line(M, y, W - M, y); y += 8; };
      const sectionLabel = (t: string) => { pdf.setFontSize(7); pdf.setFont("helvetica", "bold"); pdf.setTextColor(107, 114, 128); pdf.text(t, M, y); y += 5; };

      line();
      sectionLabel("CUSTOMER");
      pdf.setFontSize(9); pdf.setFont("helvetica", "bold"); pdf.setTextColor(17, 24, 39);
      pdf.text(booking.userName, M, y);
      pdf.setFont("helvetica", "normal"); pdf.setFontSize(8); pdf.setTextColor(75, 85, 99);
      pdf.text(`${booking.userPhone}  •  ${booking.userEmail}`, M, y + 5);
      y += 16;

      line();
      sectionLabel("ROUTE");
      const fromLines = pdf.splitTextToSize(`From: ${booking.pickupLocation.address}`, W - 2 * M);
      pdf.setFontSize(8.5); pdf.setFont("helvetica", "normal"); pdf.setTextColor(17, 24, 39);
      pdf.text(fromLines, M, y); y += fromLines.length * 5 + 3;
      const destLines = pdf.splitTextToSize(`To:     ${booking.destinationLocation.address}`, W - 2 * M);
      pdf.text(destLines, M, y); y += destLines.length * 5 + 8;

      line();
      sectionLabel("TRIP DETAILS");
      const col2 = W / 2 + 5;
      [
        ["Vehicle", booking.carType, "Pickup Date", formatBookingDate(booking.pickupDateTime)],
        ["Distance", `${booking.distance} km`, "Pickup Time", formatBookingTime(booking.pickupDateTime)],
        ["Passengers", `${booking.numberOfPersons}`, "Luggage", `${booking.numberOfLuggage}`],
        ...(booking.driverName ? [["Driver", booking.driverName, "Vehicle No.", booking.vehicleNumber || "—"]] : []),
      ].forEach(([l1, v1, l2, v2]) => {
        pdf.setFontSize(7); pdf.setFont("helvetica", "bold"); pdf.setTextColor(107, 114, 128);
        pdf.text(l1, M, y); pdf.text(l2, col2, y); y += 4;
        pdf.setFontSize(8.5); pdf.setFont("helvetica", "normal"); pdf.setTextColor(17, 24, 39);
        pdf.text(v1, M, y); pdf.text(v2, col2, y); y += 6;
      });

      y += 2; line();
      sectionLabel("PAYMENT");
      pdf.setFillColor(249, 250, 251); pdf.roundedRect(M, y, W - 2 * M, 22, 2, 2, "F");
      pdf.setFontSize(8); pdf.setFont("helvetica", "normal"); pdf.setTextColor(75, 85, 99);
      pdf.text("Total Fare", M + 4, y + 7); pdf.text("Advance Paid", M + 4, y + 14);
      pdf.setFont("helvetica", "bold"); pdf.setTextColor(17, 24, 39);
      pdf.text(`Rs. ${booking.totalPrice.toFixed(0)}`, W - M - 4, y + 7, { align: "right" });
      pdf.text(`Rs. ${advance.toFixed(0)}`, W - M - 4, y + 14, { align: "right" });
      y += 28;
      pdf.setFillColor(17, 24, 39); pdf.roundedRect(M, y, W - 2 * M, 14, 2, 2, "F");
      pdf.setFontSize(9); pdf.setFont("helvetica", "bold"); pdf.setTextColor(255, 255, 255);
      pdf.text("Balance Due", M + 4, y + 9);
      pdf.setTextColor(245, 158, 11);
      pdf.text(`Rs. ${remaining.toFixed(0)}`, W - M - 4, y + 9, { align: "right" });
      y += 22;
      pdf.setFontSize(7.5); pdf.setFont("helvetica", "normal"); pdf.setTextColor(107, 114, 128);
      pdf.text("Thank you for choosing CabAtDoor  •  +91-7654466209  •  info@cabatdoor.com", W / 2, y, { align: "center" });

      pdf.save(`receipt-${displayId}.pdf`);
      onDownload?.();
    } catch (e) {
      console.error(e);
    } finally {
      setGenerating(false);
    }
  };

  const handlePrint = () => {
    const statusBadgeClass = `badge badge-${booking.status}`;
    const html = `
      <div class="receipt">
        <div class="header">
          <div class="header-left">
            <img src="/newlogobg.png" class="logo" alt="CabAtDoor" />
            <div>
              <div class="brand-name">CabAtDoor</div>
              <div class="brand-sub">Booking Receipt</div>
            </div>
          </div>
          <div class="header-right">
            <div class="id-label">Booking ID</div>
            <div class="id-value">${displayId}</div>
          </div>
        </div>
        <div class="strip">
          <span class="${statusBadgeClass}">${booking.status}</span>
          <span class="strip-date">${issuedDate}</span>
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
            <div class="grid-cell"><div class="cell-label">Date</div><div class="cell-value">${formatBookingDate(booking.pickupDateTime)}</div></div>
            <div class="grid-cell"><div class="cell-label">Time</div><div class="cell-value">${formatBookingTime(booking.pickupDateTime)}</div></div>
            <div class="grid-cell"><div class="cell-label">Distance</div><div class="cell-value">${booking.distance} km</div></div>
            <div class="grid-cell"><div class="cell-label">Passengers</div><div class="cell-value">${booking.numberOfPersons}</div></div>
            <div class="grid-cell"><div class="cell-label">Luggage</div><div class="cell-value">${booking.numberOfLuggage}</div></div>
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
          <div class="payment-row"><span class="pay-label">Total Fare</span><span class="pay-value">₹${booking.totalPrice.toLocaleString()}</span></div>
          <div class="payment-row"><span class="pay-label">Advance Paid</span><span class="pay-value pay-advance">₹${advance.toLocaleString()}</span></div>
          <div class="total-bar">
            <div><div class="total-label">Balance Due</div></div>
            <div class="total-amount">₹${remaining.toLocaleString()}</div>
          </div>
        </div>
        <div class="footer">
          <span class="footer-text">+91-7654466209 · info@cabatdoor.com</span>
          <span class="footer-text">Electronically generated</span>
        </div>
      </div>`;
    printReceiptHtml(html, `Receipt ${displayId}`);
    onPrint?.();
  };

  return (
    <div className="space-y-4">
      {showActions && (
        <div className="flex items-center gap-2 px-5 pt-5">
          <Button onClick={handleDownload} disabled={generating} size="sm"
            className="h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-4 bg-primary text-primary-foreground hover:bg-primary/90">
            {generating ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Download className="w-3.5 h-3.5 mr-1.5" />}
            {generating ? "Generating…" : "Download PDF"}
          </Button>
          <Button onClick={handlePrint} variant="outline" size="sm"
            className="h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-4">
            <Printer className="w-3.5 h-3.5 mr-1.5" />Print
          </Button>
        </div>
      )}

      <div className="mx-4 mb-5 rounded-2xl border border-border/50 overflow-hidden bg-card">
        <div className="bg-foreground px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 rounded-lg overflow-hidden flex-shrink-0">
              <Image src="/newlogobg.png" alt="CabAtDoor" fill className="object-contain" />
            </div>
            <div>
              <p className="text-xs font-black text-primary tracking-tight leading-none">CabAtDoor</p>
              <p className="text-[0.5rem] text-white/40 font-bold uppercase tracking-widest mt-0.5">Booking Receipt</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[0.5rem] text-white/40 font-bold uppercase tracking-widest">Booking ID</p>
            <p className="text-xs font-black text-white/90 font-mono">{displayId}</p>
          </div>
        </div>

        <div className="px-5 py-3 bg-muted/30 border-b border-border/40 flex items-center justify-between">
          <Badge className={`${STATUS_STYLES[booking.status]} text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border-none`}>
            {booking.status}
          </Badge>
          <p className="text-[0.625rem] text-muted-foreground font-medium">{issuedDate}</p>
        </div>

        <div className="p-5 space-y-4">
          <div className="space-y-0.5">
            <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Customer</p>
            <p className="text-sm font-black text-foreground">{booking.userName}</p>
            <p className="text-[0.625rem] text-muted-foreground font-medium">{booking.userPhone} · {booking.userEmail}</p>
          </div>
          <div className="h-px bg-border/40" />
          <div className="space-y-2">
            <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Route</p>
            <div className="space-y-2 pl-1 border-l-2 border-dashed border-border/60 ml-1">
              <div className="relative flex gap-2.5 items-start">
                <div className="absolute -left-[1.4rem] top-1 w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-card" />
                <div><p className="text-[0.5rem] font-bold text-muted-foreground uppercase tracking-widest">Pickup</p><p className="text-xs font-semibold text-foreground">{booking.pickupLocation.address}</p></div>
              </div>
              <div className="relative flex gap-2.5 items-start">
                <div className="absolute -left-[1.4rem] top-1 w-2.5 h-2.5 rounded-full border-2 border-rose-500 bg-card" />
                <div><p className="text-[0.5rem] font-bold text-muted-foreground uppercase tracking-widest">Drop-off</p><p className="text-xs font-semibold text-foreground">{booking.destinationLocation.address}</p></div>
              </div>
            </div>
          </div>
          <div className="h-px bg-border/40" />
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Car,       label: "Vehicle",    value: booking.carType },
              { icon: Calendar,  label: "Date",       value: formatBookingDate(booking.pickupDateTime) },
              { icon: Clock,     label: "Time",       value: formatBookingTime(booking.pickupDateTime) },
              { icon: MapPin,    label: "Distance",   value: `${booking.distance} km` },
              { icon: Users,     label: "Passengers", value: `${booking.numberOfPersons}` },
              { icon: Briefcase, label: "Luggage",    value: `${booking.numberOfLuggage}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-muted/30 rounded-xl p-2.5 space-y-1">
                <div className="flex items-center gap-1"><Icon className="w-3 h-3 text-muted-foreground/60" /><p className="text-[0.5rem] font-bold text-muted-foreground uppercase tracking-widest">{label}</p></div>
                <p className="text-xs font-bold text-foreground leading-tight">{value}</p>
              </div>
            ))}
          </div>
          {booking.driverName && (<>
            <div className="h-px bg-border/40" />
            <div className="flex items-center gap-3 bg-muted/30 rounded-xl p-3">
              <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0"><Car className="w-4 h-4 text-primary" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Driver</p>
                <p className="text-xs font-bold text-foreground">{booking.driverName}</p>
                <p className="text-[0.625rem] text-muted-foreground">{booking.vehicleModel} · {booking.vehicleNumber}</p>
              </div>
              {booking.driverPhone && <p className="text-[0.625rem] font-bold text-muted-foreground">{booking.driverPhone}</p>}
            </div>
          </>)}
          <div className="h-px bg-border/40" />
          <div className="space-y-2">
            <p className="text-[0.5rem] font-black text-muted-foreground uppercase tracking-[0.2em]">Payment</p>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center"><p className="text-xs text-muted-foreground font-medium">Total Fare</p><p className="text-xs font-bold text-foreground">₹{booking.totalPrice.toLocaleString()}</p></div>
              <div className="flex justify-between items-center"><p className="text-xs text-muted-foreground font-medium">Advance Paid</p><p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">₹{advance.toLocaleString()}</p></div>
              <div className="h-px bg-border/40" />
              <div className="flex justify-between items-center bg-foreground rounded-xl px-3 py-2.5">
                <p className="text-[0.625rem] font-black text-white/60 uppercase tracking-widest">Balance Due</p>
                <p className="text-base font-black text-primary">₹{remaining.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 bg-muted/20 border-t border-border/40 flex items-center justify-between">
          <p className="text-[0.5rem] text-muted-foreground font-medium">+91-7654466209 · info@cabatdoor.com</p>
          <p className="text-[0.5rem] text-muted-foreground font-medium">Electronically generated</p>
        </div>
      </div>
    </div>
  );
}
