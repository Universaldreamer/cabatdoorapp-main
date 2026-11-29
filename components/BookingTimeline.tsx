"use client";

import { CheckCircle2, Clock, MapPin, Car, User, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatBookingDateTime } from "@/lib/booking-date";

interface BookingTimelineProps {
  booking: {
    _id: string;
    status: "pending" | "confirmed" | "completed" | "cancelled";
    pickupDateTime: string;
    createdAt: string;
    driverAssignedAt?: string;
    completedAt?: string;
    driverName?: string;
    driverPhone?: string;
    vehicleNumber?: string;
    vehicleModel?: string;
    pickupLocation?: { address: string };
    destinationLocation?: { address: string };
    totalPrice?: number;
    carType?: string;
    distance?: number;
  };
}

const STATUS_CONFIG = {
  pending:   { label: "Pending",   badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  confirmed: { label: "Confirmed", badge: "bg-blue-500/15 text-blue-600 dark:text-blue-400" },
  completed: { label: "Completed", badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  cancelled: { label: "Cancelled", badge: "bg-rose-500/15 text-rose-600 dark:text-rose-400" },
};

export default function BookingTimeline({ booking }: BookingTimelineProps) {
  const sc = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;

  const steps = [
    {
      id: "booked",
      title: "Booking Placed",
      description: "Your booking has been received",
      icon: CheckCircle2,
      time: new Date(booking.createdAt).toLocaleString(),
      done: true,
      active: false,
    },
    {
      id: "confirmed",
      title: "Driver Assignment",
      description: booking.driverName
        ? `${booking.driverName} assigned`
        : "Assigning a driver…",
      icon: User,
      time: booking.driverAssignedAt
        ? new Date(booking.driverAssignedAt).toLocaleString()
        : null,
      done: ["confirmed", "completed"].includes(booking.status) && !!booking.driverName,
      active: booking.status === "confirmed" && !booking.driverName,
    },
    {
      id: "pickup",
      title: "Ready for Pickup",
      description: `Scheduled: ${formatBookingDateTime(booking.pickupDateTime)}`,
      icon: MapPin,
      time: null,
      done: ["confirmed", "completed"].includes(booking.status),
      active: false,
    },
    {
      id: "transit",
      title: "Ride in Progress",
      description: "On the way to destination",
      icon: Car,
      time: null,
      done: booking.status === "completed",
      active: booking.status === "confirmed",
    },
    {
      id: "completed",
      title: "Ride Completed",
      description: "Trip finished successfully",
      icon: CheckCircle2,
      time: booking.completedAt
        ? new Date(booking.completedAt).toLocaleString()
        : null,
      done: booking.status === "completed",
      active: false,
    },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-widest mb-1">
            Trip Status
          </p>
          <Badge className={`${sc.badge} text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border-none`}>
            {sc.label}
          </Badge>
        </div>
        {booking.totalPrice && (
          <div className="text-right">
            <p className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-widest mb-1">Total Fare</p>
            <p className="text-xl font-black text-primary tracking-tight">₹{booking.totalPrice.toLocaleString()}</p>
          </div>
        )}
      </div>

      {/* Route pill */}
      {booking.pickupLocation && booking.destinationLocation && (
        <div className="bg-muted/30 rounded-xl border border-border/40 p-3 space-y-2">
          <div className="flex gap-2.5 items-start">
            <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
            <p className="text-xs font-semibold line-clamp-1">{booking.pickupLocation.address}</p>
          </div>
          <div className="flex gap-2.5 pl-0.5">
            <div className="w-0.5 h-3 bg-border/60 ml-0.5" />
          </div>
          <div className="flex gap-2.5 items-start">
            <div className="mt-1 w-2 h-2 rounded-full bg-rose-500 flex-shrink-0" />
            <p className="text-xs font-semibold line-clamp-1">{booking.destinationLocation.address}</p>
          </div>
        </div>
      )}

      {/* Timeline steps */}
      <div className="space-y-0">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isLast = i === steps.length - 1;

          return (
            <div key={step.id} className="flex gap-4">
              {/* Icon + connector */}
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border-2 flex-shrink-0 transition-all ${
                  step.done
                    ? "bg-emerald-500/10 border-emerald-500"
                    : step.active
                    ? "bg-primary/10 border-primary"
                    : "bg-muted/40 border-border"
                }`}>
                  <Icon className={`w-4 h-4 ${
                    step.done
                      ? "text-emerald-500"
                      : step.active
                      ? "text-primary"
                      : "text-muted-foreground/40"
                  }`} />
                </div>
                {!isLast && (
                  <div className={`w-0.5 flex-1 my-1 min-h-[2rem] ${
                    steps[i + 1].done || steps[i + 1].active ? "bg-emerald-500/40" : "bg-border/40"
                  }`} />
                )}
              </div>

              {/* Content */}
              <div className={`flex-1 pb-5 ${isLast ? "pb-0" : ""}`}>
                <div className="flex items-start justify-between gap-2 pt-1.5">
                  <div>
                    <p className={`text-xs font-bold ${
                      step.done ? "text-foreground" : step.active ? "text-primary" : "text-muted-foreground/50"
                    }`}>
                      {step.title}
                    </p>
                    <p className={`text-[0.625rem] font-medium mt-0.5 ${
                      step.done || step.active ? "text-muted-foreground" : "text-muted-foreground/40"
                    }`}>
                      {step.description}
                    </p>
                    {step.time && (
                      <p className="text-[0.625rem] text-muted-foreground/60 font-medium mt-0.5">{step.time}</p>
                    )}
                  </div>
                  {step.done && (
                    <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0 h-4 rounded-md border-none flex-shrink-0">
                      Done
                    </Badge>
                  )}
                  {step.active && (
                    <Badge className="bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-wider px-2 py-0 h-4 rounded-md border-none flex-shrink-0 animate-pulse">
                      Active
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Driver card */}
      {booking.driverName && (
        <div className="bg-muted/30 rounded-xl border border-border/40 p-4 space-y-3">
          <p className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-widest">
            Your Driver
          </p>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-foreground">{booking.driverName}</p>
              {booking.vehicleModel && (
                <p className="text-[0.625rem] text-muted-foreground font-medium">
                  {booking.vehicleModel} • {booking.vehicleNumber}
                </p>
              )}
            </div>
            {booking.driverPhone && (
              <a
                href={`tel:${booking.driverPhone}`}
                className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 hover:bg-emerald-500/20 transition-colors"
                aria-label={`Call ${booking.driverName}`}
              >
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* What's next */}
      <div className="p-4 bg-muted/20 rounded-xl border border-border/30">
        <p className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-widest mb-2">
          What's Next
        </p>
        <p className="text-xs font-medium text-muted-foreground">
          {booking.status === "pending" && "We're processing your booking and will assign a driver shortly."}
          {booking.status === "confirmed" && !booking.driverName && "Driver assignment in progress. You'll be notified once assigned."}
          {booking.status === "confirmed" && booking.driverName && "Your driver will contact you before the pickup time."}
          {booking.status === "completed" && "Your ride is complete. Thank you for choosing CabAtDoor!"}
          {booking.status === "cancelled" && "This booking has been cancelled."}
        </p>
      </div>

    </div>
  );
}
