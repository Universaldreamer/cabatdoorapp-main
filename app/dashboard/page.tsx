"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, ArrowRight, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

import { WelcomeHero } from "@/components/user/dashboard/WelcomeHero";
import { UserStatsOverview } from "@/components/user/dashboard/UserStatsOverview";
import { UserBookingCard } from "@/components/user/dashboard/UserBookingCard";
import LandingSearch from "@/components/LandingSearch";

interface Booking {
  _id: string;
  bookingId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupLocation: { address: string; lat: number; lng: number };
  destinationLocation: { address: string; lat: number; lng: number };
  carType: string;
  distance: number;
  pricePerKm: number;
  totalPrice: number;
  numberOfPersons: number;
  numberOfLuggage: number;
  pickupDateTime: Date;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  driverAssignedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const STATUS_COLORS: Record<string, string> = {
  pending:   "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  confirmed: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") { router.push("/auth"); return; }
    if (status === "authenticated") {
      if ((session?.user as any)?.role === "admin") { router.push("/admin"); return; }
      fetchBookings();
    }
  }, [status, session, router]);

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings/user");
      const data = await res.json();
      if (data.success && data.data) setBookings(data.data);
    } catch {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const scrollToBooking = () =>
    document.getElementById("booking-section")?.scrollIntoView({ behavior: "smooth" });

  if (status === "loading" || loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs text-muted-foreground font-medium">Loading your dashboard...</p>
        </div>
      </main>
    );
  }

  if (!session) return null;

  const recentBookings = bookings.slice(0, 3);

  const statusSummary = [
    { label: "Pending",   val: bookings.filter(b => b.status === "pending").length,   color: "text-amber-500" },
    { label: "Confirmed", val: bookings.filter(b => b.status === "confirmed").length, color: "text-blue-500" },
    { label: "Completed", val: bookings.filter(b => b.status === "completed").length, color: "text-emerald-500" },
    { label: "Cancelled", val: bookings.filter(b => b.status === "cancelled").length, color: "text-rose-500" },
  ];

  return (
    <main className="w-full">
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">

        {/* Welcome Hero */}
        <WelcomeHero name={session.user?.name || "Guest"} onBookClick={scrollToBooking} />

        {/* Stats */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black tracking-tight text-foreground">Overview</h2>
              <p className="text-[0.625rem] text-muted-foreground font-medium uppercase tracking-wider">Your booking summary</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-transparent hover:text-primary"
              onClick={() => router.push("/dashboard/bookings")}
            >
              All Bookings <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.05 }}>
            <UserStatsOverview bookings={bookings} />
          </motion.div>
        </section>

        {/* Book a Ride + Status Summary */}
        <section id="booking-section" className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Booking form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm">
              <CardHeader className="py-4 px-6 border-b border-border/40">
                <CardTitle className="text-base flex items-center gap-2 font-bold">
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <Calendar className="h-4 w-4 text-primary" />
                  </div>
                  Book a Ride
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <LandingSearch />
              </CardContent>
            </Card>
          </motion.div>

          {/* Status summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl h-full overflow-hidden bg-card/50 backdrop-blur-sm">
              <CardHeader className="py-4 px-6 border-b border-border/40">
                <CardTitle className="text-base flex items-center gap-2 font-bold">
                  <div className="p-1.5 rounded-lg bg-violet-500/10">
                    <Calendar className="h-4 w-4 text-violet-500" />
                  </div>
                  Booking Status
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="grid gap-3">
                  {statusSummary.map((s) => (
                    <div key={s.label} className="p-3 rounded-xl border border-border/30 bg-muted/20 hover:bg-muted/40 transition-all duration-300 flex items-center justify-between">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{s.label}</p>
                      <p className={`text-xl font-black ${s.color} tracking-tight`}>{s.val}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Recent Bookings */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black tracking-tight text-foreground">Recent Activity</h2>
              <p className="text-[0.625rem] text-muted-foreground font-medium uppercase tracking-wider">
                Your latest {recentBookings.length} {recentBookings.length === 1 ? "booking" : "bookings"}
              </p>
            </div>
            {bookings.length > 3 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-transparent hover:text-primary"
                onClick={() => router.push("/dashboard/bookings")}
              >
                View All <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            )}
          </div>

          {recentBookings.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {recentBookings.map((booking, index) => (
                <UserBookingCard key={booking._id} booking={booking} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <div className="flex flex-col items-center justify-center py-20 rounded-2xl bg-muted/10 border-2 border-dashed border-border/50 text-center">
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4 opacity-40">
                  <Search className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold mb-1">No trips yet</h3>
                <p className="text-xs text-muted-foreground font-medium max-w-xs">
                  Book your first ride to get started.
                </p>
                <Button
                  onClick={scrollToBooking}
                  variant="link"
                  className="mt-3 font-bold uppercase tracking-widest text-xs"
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          )}
        </section>

      </div>
    </main>
  );
}
