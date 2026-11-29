"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Car, CheckCircle, Clock, Wallet } from "lucide-react";

interface UserStatsOverviewProps {
  bookings: any[];
}

export function UserStatsOverview({ bookings }: UserStatsOverviewProps) {
  const completedRides = bookings.filter((b) => b.status === "completed").length;
  const activeRides = bookings.filter((b) => ["pending", "confirmed"].includes(b.status)).length;
  const totalSpent = bookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  const stats = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: Car,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      dot: "bg-emerald-500",
      description: "All time bookings",
    },
    {
      title: "Completed Rides",
      value: completedRides,
      icon: CheckCircle,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      dot: "bg-blue-500",
      description: "Successfully completed",
    },
    {
      title: "Active Trips",
      value: activeRides,
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      dot: "bg-amber-500",
      description: "Pending or confirmed",
    },
    {
      title: "Total Spent",
      value: `₹${totalSpent.toLocaleString()}`,
      icon: Wallet,
      color: "text-violet-500",
      bg: "bg-violet-500/10",
      dot: "bg-violet-500",
      description: "On completed rides",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group bg-card/50 backdrop-blur-sm rounded-2xl">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-wider">
                  {stat.title}
                </p>
                <h3 className="text-xl font-black text-foreground tracking-tight">{stat.value}</h3>
                <div className="flex items-center gap-1">
                  <div className={`h-1 w-1 rounded-full ${stat.dot}`}></div>
                  <p className="text-[0.625rem] text-muted-foreground font-medium opacity-60">
                    {stat.description}
                  </p>
                </div>
              </div>
              <div className={`p-2.5 rounded-xl ${stat.bg} transition-all duration-300 group-hover:scale-105`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
