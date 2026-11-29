"use client";

import { useAdmin } from "@/components/admin/AdminProvider";
import { OverviewTab } from "@/components/admin/dashboard/OverviewTab";
import { StatsOverview } from "@/components/admin/dashboard/StatsOverview";
import { Loader2 } from "lucide-react";

export default function OverviewPage() {
  const { bookings, users, drivers, isLoading, getStatusColor } = useAdmin();

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <StatsOverview bookings={bookings} users={users} drivers={drivers} />
      
      <OverviewTab 
        bookings={bookings} 
        users={users} 
        onViewAllBookings={() => {}} // Navigation handled via sidebar links
        getStatusColor={getStatusColor}
      />
    </div>
  );
}
