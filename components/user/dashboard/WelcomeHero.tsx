"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Car } from "lucide-react";

interface WelcomeHeroProps {
  name: string;
  onBookClick: () => void;
}

export function WelcomeHero({ name, onBookClick }: WelcomeHeroProps) {
  const firstName = name?.split(" ")[0] || "Guest";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-amber-500 to-yellow-400 text-primary-foreground shadow-lg shadow-primary/20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15),_transparent_60%)]" aria-hidden="true" />
      <div className="relative px-6 py-5 flex items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-[0.625rem] font-bold uppercase tracking-[0.2em] opacity-80">
            Welcome back
          </p>
          <h1 className="text-2xl font-black tracking-tight leading-none">
            {firstName}!
          </h1>
          <p className="text-xs font-medium opacity-75 max-w-xs">
            Track your rides and book your next trip.
          </p>
          <Button
            onClick={onBookClick}
            size="sm"
            className="mt-1 h-8 px-4 rounded-xl font-bold uppercase text-[10px] tracking-widest bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-md"
            aria-label="Book a new ride"
          >
            Book a Ride
          </Button>
        </div>
        <div
          className="hidden sm:flex h-16 w-16 rounded-2xl bg-white/15 border border-white/20 items-center justify-center flex-shrink-0 backdrop-blur-sm"
          aria-hidden="true"
        >
          <Car className="w-8 h-8 opacity-90" />
        </div>
      </div>
    </motion.div>
  );
}
