"use client";

import { useAdmin } from "@/components/admin/AdminProvider";
import { BookingsTab } from "@/components/admin/dashboard/BookingsTab";
import { Loader2 } from "lucide-react";

export default function BookingsPage() {
  const { 
    bookings, 
    bookingsLoading,
    handleEditBooking,
    handleDeleteClick,
    handleAssignDriver,
    handleViewReceipt,
    handleCompleteRide,
    handleViewCompletedRideInvoice,
    handleUnassignDriver,
    getStatusColor
  } = useAdmin();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {bookingsLoading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary/50" />
        </div>
      ) : (
        <BookingsTab 
          bookings={bookings}
          handleEditBooking={handleEditBooking}
          handleDeleteClick={handleDeleteClick}
          handleAssignDriver={handleAssignDriver}
          handleViewReceipt={handleViewReceipt}
          handleCompleteRide={handleCompleteRide}
          handleViewCompletedRideInvoice={handleViewCompletedRideInvoice}
          handleUnassignDriver={handleUnassignDriver}
          getStatusColor={getStatusColor}
        />
      )}
    </div>
  );
}
