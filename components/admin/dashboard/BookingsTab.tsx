"use client";

import { motion } from "framer-motion";
import { Loader2, RefreshCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminBookingCard } from "./AdminBookingCard";
import { useState } from "react";

interface BookingsTabProps {
  bookings: any[];
  handleEditBooking: (booking: any) => void;
  handleDeleteClick: (booking: any) => void;
  handleAssignDriver: (booking: any) => void;
  handleUnassignDriver: (booking: any) => void;
  handleViewReceipt: (booking: any) => void;
  handleViewCompletedRideInvoice: (booking: any) => void;
  handleCompleteRide: (booking: any) => void;
  getStatusColor: (status: string) => string;
}

export function BookingsTab({
  bookings,
  handleEditBooking,
  handleDeleteClick,
  handleAssignDriver,
  handleUnassignDriver,
  handleViewReceipt,
  handleViewCompletedRideInvoice,
  handleCompleteRide,
  getStatusColor
}: BookingsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBookings = bookings.filter(b => 
    b.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.userPhone?.includes(searchQuery) ||
    b.bookingId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.pickupLocation?.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div
           initial={{ opacity: 0, x: -10 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-2xl font-black text-foreground tracking-tight">Booking Management</h2>
          <p className="text-sm text-muted-foreground font-medium">Monitor and manage all trip requests across your network.</p>
        </motion.div>
        
        <div className="flex items-center gap-2">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search bookings..." 
              className="pl-10 h-10 w-full md:w-64 rounded-xl border-border/50 bg-card/50 backdrop-blur-sm focus:bg-card transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 rounded-[2rem] bg-muted/10 border-2 border-dashed border-border/50 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6 opacity-40">
               <Search className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-2">No results found</h3>
            <p className="text-sm text-muted-foreground max-w-sm font-medium">
              We couldn't find any bookings matching your search criteria. Try a different keyword or refresh the list.
            </p>
            <Button onClick={() => setSearchQuery("")} variant="link" className="mt-4 font-bold uppercase tracking-widest text-xs">
               Clear Search Filter
            </Button>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredBookings.map((booking, index) => (
            <AdminBookingCard
              key={booking._id}
              booking={booking}
              index={index}
               onEdit={handleEditBooking}
               onDelete={handleDeleteClick}
               onAssignDriver={handleAssignDriver}
               onUnassignDriver={handleUnassignDriver}
               onViewReceipt={handleViewReceipt}
               onViewInvoice={handleViewCompletedRideInvoice}
               onCompleteRide={handleCompleteRide}
               getStatusColor={getStatusColor}
            />
          ))}
        </div>
      )}
    </div>
  );
}
