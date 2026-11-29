"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface OverviewTabProps {
  bookings: any[];
  users: any[];
  onViewAllBookings: () => void;
  getStatusColor: (status: string) => string;
}

export function OverviewTab({ bookings, users, onViewAllBookings, getStatusColor }: OverviewTabProps) {
  const statsSummary = [
    { label: 'Pending Bookings', val: bookings.filter(b => b.status === 'pending').length, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Confirmed Rides', val: bookings.filter(b => b.status === 'confirmed').length, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Completed Rides', val: bookings.filter(b => b.status === 'completed').length, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Cancelled', val: bookings.filter(b => b.status === 'cancelled').length, color: 'text-rose-500', bg: 'bg-rose-500/10' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-2xl font-black text-foreground tracking-tight">Dashboard Overview</h2>
        <p className="text-sm text-muted-foreground font-medium">Welcome back — here's a live snapshot of your platform performance.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Bookings Card */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardHeader className="py-4 px-6 border-b border-border/40">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2 font-bold">
                  <div className="p-1.5 rounded-lg bg-blue-500/10">
                    <Calendar className="h-4 w-4 text-blue-500" />
                  </div>
                  Recent Bookings
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:bg-transparent hover:text-primary" onClick={onViewAllBookings}>
                  View All <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/30">
                {bookings.slice(0, 5).map((b, i) => (
                  <div key={b._id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-muted to-accent flex items-center justify-center text-[10px] font-bold border border-border/50">
                        {b.userName?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold group-hover:text-primary transition-colors">{b.userName}</p>
                        <p className="text-[10px] text-muted-foreground font-medium line-clamp-1 max-w-[10rem] md:max-w-md opacity-70">
                          {b.pickupLocation.address}
                        </p>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(b.status)} text-[9px] font-bold uppercase tracking-wider px-2 py-0 h-4 rounded-md border-none`}>
                      {b.status}
                    </Badge>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                    <Calendar className="h-10 w-10 text-muted-foreground/10 mb-3" />
                    <p className="text-xs text-muted-foreground font-medium">No recent activity</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Stats Summary Column */}
        <motion.div
           initial={{ opacity: 0, scale: 0.99 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.4, delay: 0.15 }}
        >
          <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl h-full overflow-hidden bg-card/50 backdrop-blur-sm">
            <CardHeader className="py-4 px-6 border-b border-border/40">
              <CardTitle className="text-base flex items-center gap-2 font-bold">
                <div className="p-1.5 rounded-lg bg-violet-500/10">
                  <Users className="h-4 w-4 text-violet-500" />
                </div>
                Booking Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid gap-3">
                {statsSummary.map((s, i) => (
                  <div key={s.label} className="relative group p-3 rounded-xl border border-border/30 bg-muted/20 hover:bg-muted/40 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">{s.label}</p>
                        <p className={`text-xl font-black ${s.color} tracking-tight`}>{s.val}</p>
                      </div>
                      <div className={`h-1.5 w-1.5 rounded-full ${s.bg.replace('/10', '')} shadow-lg shadow-current`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
