"use client";

import { motion } from "framer-motion";
import { formatBookingDate, formatBookingTime } from "@/lib/booking-date";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  Calendar,
  User,
  CheckCircle,
  FileText,
  Edit,
  Trash2,
  MapPin,
  Clock,
  ArrowRight
} from "lucide-react";

interface AdminBookingCardProps {
  booking: any;
  onEdit: (booking: any) => void;
  onDelete: (booking: any) => void;
  onAssignDriver: (booking: any) => void;
  onUnassignDriver: (booking: any) => void;
  onViewReceipt: (booking: any) => void;
  onViewInvoice: (booking: any) => void;
  onCompleteRide: (booking: any) => void;
  getStatusColor: (status: string) => string;
  index: number;
}

export function AdminBookingCard({
  booking,
  onEdit,
  onDelete,
  onAssignDriver,
  onUnassignDriver,
  onViewReceipt,
  onViewInvoice,
  onCompleteRide,
  getStatusColor,
  index
}: AdminBookingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
      className="group relative bg-card border shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden"
    >
      <div className="p-4 md:p-5 flex flex-col gap-4">
        {/* Top Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground font-bold border border-border/50">
              {booking.userName?.charAt(0).toUpperCase() || <User className="w-4 h-4" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-foreground">{booking.userName}</h4>
                <Badge className={`${getStatusColor(booking.status)} text-[10px] font-bold uppercase tracking-wider px-2 py-0 h-4 rounded-md border-none`}>
                  {booking.status}
                </Badge>
              </div>
              <p className="text-[0.625rem] text-muted-foreground font-medium mt-0.5">
                {booking.userPhone} • {booking.userEmail}
              </p>
            </div>
          </div>
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1 bg-muted/30 sm:bg-transparent p-2 sm:p-0 rounded-lg sm:rounded-none">
            <p className="font-black text-lg tracking-tight text-primary">₹{booking.totalPrice?.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">
              {booking.carType} • {booking.distance}km
            </p>
          </div>
        </div>

        <div className="h-px bg-border/40"></div>

        {/* Route Section - More compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3 relative pl-4 border-l-2 border-dashed border-border/60 ml-2">
            <div className="relative">
              <div className="absolute -left-[1.375rem] top-1 w-3 h-3 rounded-full border-2 border-emerald-500 bg-background"></div>
              <p className="text-[0.625rem] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Pickup</p>
              <p className="text-xs font-semibold line-clamp-1">{booking.pickupLocation.address}</p>
              <div className="flex items-center gap-3 mt-1.5 text-[0.625rem] text-muted-foreground/70 font-bold">
                 <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {formatBookingDate(booking.pickupDateTime)}</span>
                 <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatBookingTime(booking.pickupDateTime)}</span>
              </div>
            </div>
            <div className="relative pt-1">
              <div className="absolute -left-[1.375rem] top-2 w-3 h-3 rounded-full border-2 border-rose-500 bg-background"></div>
              <p className="text-[0.625rem] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Drop-off</p>
              <p className="text-xs font-semibold line-clamp-1">{booking.destinationLocation.address}</p>
            </div>
          </div>

          <div className="bg-muted/30 rounded-xl p-3 flex flex-col justify-center">
             {booking.driverName ? (
               <div className="flex items-center justify-between gap-3">
                 <div className="flex items-center gap-3">
                   <div className="h-8 w-8 rounded-lg bg-background border flex items-center justify-center">
                     <User className="w-4 h-4 text-primary" />
                   </div>
                   <div>
                     <p className="font-bold text-xs">{booking.driverName}</p>
                     <p className="text-[10px] text-muted-foreground">{booking.vehicleNumber}</p>
                   </div>
                 </div>
                 <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-[10px] font-bold text-destructive hover:bg-destructive/10 px-2 rounded-md"
                    onClick={() => onUnassignDriver(booking)}
                  >
                    Unassign
                  </Button>
               </div>
             ) : (
               <div className="flex items-center justify-between gap-3">
                 <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Pilot unassigned</p>
                 <Button
                   size="sm"
                   onClick={() => onAssignDriver(booking)}
                   className="h-7 rounded-md bg-primary text-[10px] font-bold uppercase px-3"
                 >
                   Assign Pilot
                 </Button>
               </div>
             )}
          </div>
        </div>

        {/* Actions - Slimmed down */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            {booking.status === 'confirmed' && (
              <Button size="sm" onClick={() => onCompleteRide(booking)} className="h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 font-bold text-[10px] uppercase tracking-wider px-3">
                Complete
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => onViewReceipt(booking)} className="h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-3">
              Receipt
            </Button>
            {booking.status === 'completed' && (
              <Button variant="ghost" size="sm" onClick={() => onViewInvoice(booking)} className="h-8 rounded-lg font-bold text-[10px] uppercase tracking-wider px-3">
                Invoice
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={() => onEdit(booking)} className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground">
              <Edit className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onDelete(booking)} className="h-8 w-8 rounded-lg text-destructive hover:bg-destructive/10">
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
