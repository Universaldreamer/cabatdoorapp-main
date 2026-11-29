"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  Sparkles,
  Car,
  Gift,
  Settings,
  ChevronRight,
  Zap,
} from "lucide-react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { id: "overview",  name: "Overview",     icon: Sparkles, href: "/dashboard" },
  { id: "bookings",  name: "My Bookings",  icon: Car,      href: "/dashboard/bookings" },
  { id: "rewards",   name: "Rewards",      icon: Gift,     href: "/dashboard/menu" },
  { id: "settings",  name: "Settings",     icon: Settings, href: "/dashboard/settings" },
];

export function UserSidebar() {
  const pathname = usePathname();

  const handleSignOut = async () => {
    localStorage.clear();
    sessionStorage.clear();
    await signOut({ callbackUrl: "/" });
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border/40 font-sans">
      <SidebarHeader className="h-14 px-4 flex flex-row items-center gap-3 overflow-hidden">
        <SidebarTrigger className="h-9 w-9 rounded-xl hover:bg-muted flex-shrink-0" />
        <div className="flex items-center gap-3 transition-opacity duration-300 group-data-[collapsible=icon]:opacity-0 min-w-0">
          <div className="relative h-9 w-9 shrink-0 shadow-lg shadow-primary/20 rounded-xl overflow-hidden border border-primary/20">
            <Image
              src="/neww.jpeg"
              alt="CabAtDoor"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-black leading-none tracking-tight capitalize text-foreground mb-0.5 mt-0.5">
              CabAtDoor
            </span>
            <span className="text-[0.55rem] text-muted-foreground capitalize font-black tracking-widest opacity-60">
              User Portal
            </span>
          </div>
        </div>
      </SidebarHeader>

      <Separator className="opacity-40" />

      <SidebarContent className="custom-scrollbar">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[0.625rem] capitalize font-black tracking-[0.2em] text-muted-foreground/60 py-4 px-6">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.name}
                      className={`
                        h-11 rounded-xl px-4 transition-all duration-300
                        ${isActive
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary hover:text-primary-foreground"
                          : "hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground"
                        }
                      `}
                    >
                      <Link href={item.href} className="flex items-center gap-3 w-full">
                        <item.icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? "scale-110" : ""}`} />
                        <span className="font-bold tracking-tight text-sm flex-1 group-data-[collapsible=icon]:hidden">
                          {item.name}
                        </span>
                        {isActive && (
                          <ChevronRight className="w-3 h-3 opacity-60 group-data-[collapsible=icon]:hidden" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Scratch card promo — hidden when collapsed */}
        <div className="mx-3 mb-3 group-data-[collapsible=icon]:hidden">
          <Link href="/dashboard/menu">
            <div className="relative overflow-hidden rounded-xl bg-primary/10 border border-primary/20 p-4 cursor-pointer hover:bg-primary/15 transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/20 flex-shrink-0">
                  <Zap className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.625rem] font-black uppercase tracking-widest text-primary mb-0.5">
                    Earn Rewards
                  </p>
                  <p className="text-[0.625rem] font-medium text-muted-foreground leading-relaxed">
                    Complete rides to win scratch cards &amp; prizes!
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/40">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleSignOut}
              className="h-11 rounded-xl px-4 text-red-500 hover:bg-red-500/10 hover:text-red-500 transition-colors w-full"
            >
              <LogOut className="h-4.5 w-4.5 shrink-0" />
              <span className="font-bold text-sm group-data-[collapsible=icon]:hidden">Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
