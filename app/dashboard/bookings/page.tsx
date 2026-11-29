"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Car, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { UserBookingCard } from "@/components/user/dashboard/UserBookingCard";

export default function BookingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth');
      return;
    }
    if (status === 'authenticated') {
      fetchBookings();
    }
  }, [status, router]);

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/bookings/user');
      const data = await response.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (error: any) {
      toast.error('Sync failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="h-full flex items-center justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-primary/10 border border-primary/20">
            <Car className="w-6 h-6 text-primary" />
          </div>
          My Trip History
        </h2>
        <p className="text-muted-foreground font-medium">A comprehensive log of all your journeys with CabAtDoor.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="border-2 border-dashed border-border/60 bg-muted/20 rounded-[3rem] text-center p-20">
          <div className="flex flex-col items-center">
            <div className="mb-6 p-6 rounded-[2rem] bg-card border">
               <Car className="w-12 h-12 text-muted-foreground/30" />
            </div>
            <h3 className="text-2xl font-black mb-2">No bookings found</h3>
            <p className="text-muted-foreground max-w-sm mb-8">Ready for your next adventure? Book a ride now.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bookings.map((booking, index) => (
            <UserBookingCard 
              key={booking._id} 
              booking={booking} 
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
