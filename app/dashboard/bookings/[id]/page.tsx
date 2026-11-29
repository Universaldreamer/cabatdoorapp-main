"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import BookingTimeline from "@/components/BookingTimeline";
import { BookingReceipt } from "@/components/BookingReceipt";
import RideCompletionInvoice from "@/components/RideCompletionInvoice";

const STATUS_BADGE: Record<string, string> = {
  pending:   "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  confirmed: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
};

const toISO = (date: any): string => {
  if (!date) return "";
  if (typeof date === "string") return date;
  if (date instanceof Date) return date.toISOString();
  return "";
};

export default function BookingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/bookings/user`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          const found = data.data.find((b: any) => b._id === id || b.bookingId === id);
          if (found) setBooking(found);
          else toast.error("Booking not found");
        }
      })
      .catch(() => toast.error("Failed to load booking"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-sm font-medium text-muted-foreground">Booking not found.</p>
        <Button variant="ghost" onClick={() => router.back()} className="font-bold text-xs uppercase tracking-widest">
          <ArrowLeft className="w-3.5 h-3.5 mr-2" /> Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-2xl mx-auto space-y-5 animate-in fade-in duration-300">

      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="h-9 w-9 rounded-xl hover:bg-muted"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Car className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h1 className="text-sm font-black tracking-tight leading-none">Ride Progress</h1>
              <p className="text-[0.625rem] text-muted-foreground font-medium mt-0.5 uppercase tracking-widest">
                #{booking.bookingId}
              </p>
            </div>
          </div>
        </div>
        <Badge className={`${STATUS_BADGE[booking.status] ?? ""} text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border-none`}>
          {booking.status}
        </Badge>
      </div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card border border-border/40 rounded-2xl p-5 shadow-sm"
      >
        <BookingTimeline
          booking={{
            ...booking,
            pickupDateTime: toISO(booking.pickupDateTime),
            createdAt: toISO(booking.createdAt),
            completedAt: toISO(booking.completedAt ?? booking.updatedAt),
          }}
        />
      </motion.div>

      {/* Receipt / Invoice — always shown, with download inside */}
      {booking.status !== "cancelled" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-card border border-border/40 rounded-2xl overflow-hidden shadow-sm"
        >
          {booking.status === "completed" ? (
            <RideCompletionInvoice
              booking={{
                ...booking,
                completedAt: booking.completedAt ?? booking.updatedAt,
                actualDistance: booking.actualDistance ?? booking.distance,
              } as any}
              showActions={true}
            />
          ) : (
            <BookingReceipt
              booking={{
                ...booking,
                pickupDateTime: toISO(booking.pickupDateTime),
                driverAssignedAt: toISO(booking.driverAssignedAt),
                createdAt: toISO(booking.createdAt),
              } as any}
              showActions={true}
            />
          )}
        </motion.div>
      )}

    </div>
  );
}
