"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Wallet, Calendar, Car, Users } from "lucide-react";

interface StatsOverviewProps {
  bookings: any[];
  drivers: any[];
  users: any[];
}

export function StatsOverview({ bookings, drivers, users }: StatsOverviewProps) {
  const totalRevenue = bookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: Wallet,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      description: "From completed rides",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: Calendar,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      description: "All time bookings",
    },
    {
      title: "Active Pilots",
      value: drivers.length,
      icon: Car,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
      description: "Registered drivers",
    },
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      color: "text-violet-500",
      bg: "bg-violet-500/10",
      description: "Registered customers",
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
                <p className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-xl font-black text-foreground tracking-tight">{stat.value}</h3>
                <div className="flex items-center gap-1">
                   <div className={`h-1 w-1 rounded-full ${stat.bg.replace('/10', '')}`}></div>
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
