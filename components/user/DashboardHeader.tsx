"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationBell } from "@/components/NotificationBell";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export function DashboardHeader() {
  const handleSignOut = async () => {
    if (typeof window !== "undefined") {
      localStorage.clear();
      sessionStorage.clear();
      await signOut({ callbackUrl: "/" });
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b bg-background/60 backdrop-blur-md h-14 w-full">
      <div className="max-w-[100rem] mx-auto px-4 h-full">
        <div className="flex justify-between items-center h-full">

          {/* Left: mobile trigger + portal label */}
          <div className="flex items-center gap-3">
            <SidebarTrigger className="h-9 w-9 md:hidden hover:bg-primary/10 text-foreground" />
            <span className="text-[0.625rem] font-bold text-muted-foreground uppercase tracking-widest">User Portal</span>
          </div>

          {/* Right: bell → theme → divider → sign out */}
          <div className="flex items-center gap-2">
            <NotificationBell />
            <ThemeSwitcher />
            <div className="h-4 w-px bg-border/50 mx-1 hidden sm:block" />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="text-[0.625rem] font-bold uppercase tracking-wider hover:text-destructive hover:bg-destructive/10 rounded-lg h-8 px-3 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 mr-2" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>

        </div>
      </div>
    </header>
  );
}
