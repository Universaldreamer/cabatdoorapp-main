"use client";

import { motion } from "framer-motion";
import { formatBookingDate, formatBookingTime } from "@/lib/booking-date";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Car,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Eye,
  Download,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "../UserProvider";

interface UserBookingCardProps {
  booking: any;
  index: number;
}

export function UserBookingCard({ booking, index }: UserBookingCardProps) {
  const { handleViewReceipt } = useUser();
  const router = useRouter();

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return { label: "Pending", icon: Clock, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400" };
      case "confirmed":
        return { label: "Confirmed", icon: Car, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10", badge: "bg-blue-500/15 text-blue-600 dark:text-blue-400" };
      case "completed":
        return { label: "Completed", icon: CheckCircle, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10", badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" };
      case "cancelled":
        return { label: "Cancelled", icon: AlertCircle, color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500/10", badge: "bg-rose-500/15 text-rose-600 dark:text-rose-400" };
      default:
        return { label: status, icon: Clock, color: "text-muted-foreground", bg: "bg-muted/50", badge: "bg-muted text-muted-foreground" };
    }
  };

  const s = getStatusInfo(booking.status);
  const StatusIcon = s.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
      className="group relative bg-card border shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden"
    >
      <div className="p-4 md:p-5 flex flex-col gap-4">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`h-9 w-9 rounded-xl ${s.bg} flex items-center justify-center`}>
              <StatusIcon className={`w-4 h-4 ${s.color}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-foreground">#{booking.bookingId}</h4>
                <Badge className={`${s.badge} text-[10px] font-bold uppercase tracking-wider px-2 py-0 h-4 rounded-md border-none`}>
                  {s.label}
                </Badge>
              </div>
              <p className="text-[0.625rem] text-muted-foreground font-medium mt-0.5">
                {booking.carType} • {booking.distance}km
              </p>
            </div>
          </div>
          <p className="font-black text-base tracking-tight text-primary">
            ₹{booking.totalPrice?.toLocaleString()}
          </p>
        </div>

        <div className="h-px bg-border/40" />

        {/* Route */}
        <div className="space-y-3 relative pl-4 border-l-2 border-dashed border-border/60 ml-2">
          <div className="relative">
            <div className="absolute -left-[1.375rem] top-1 w-3 h-3 rounded-full border-2 border-emerald-500 bg-background" />
            <p className="text-[0.625rem] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Pickup</p>
            <p className="text-xs font-semibold line-clamp-1">{booking.pickupLocation.address}</p>
            <div className="flex items-center gap-3 mt-1 text-[0.625rem] text-muted-foreground/70 font-bold">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatBookingDate(booking.pickupDateTime)}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatBookingTime(booking.pickupDateTime)}</span>
            </div>
          </div>
          <div className="relative pt-1">
            <div className="absolute -left-[1.375rem] top-2 w-3 h-3 rounded-full border-2 border-rose-500 bg-background" />
            <p className="text-[0.625rem] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Drop-off</p>
            <p className="text-xs font-semibold line-clamp-1">{booking.destinationLocation.address}</p>
          </div>
        </div>

        {/* Driver info */}
        {booking.driverName && (
          <div className="bg-muted/30 rounded-xl p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-background border flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-bold text-xs">{booking.driverName}</p>
              <p className="text-[10px] text-muted-foreground">{booking.vehicleModel} • {booking.vehicleNumber}</p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/dashboard/bookings/${booking._id}`)}
            className="flex-1 h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-3"
          >
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            Details
          </Button>
          {(booking.status === "completed" || booking.status === "confirmed" || booking.status === "pending") && (
            <Button
              size="sm"
              onClick={() => handleViewReceipt(booking)}
              className="flex-1 h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-3 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Receipt
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
