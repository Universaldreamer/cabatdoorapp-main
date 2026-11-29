"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  LayoutDashboard,
  Calendar,
  Users,
  Percent,
  CreditCard,
  DollarSign,
  BookOpen,
  UserCog,
  Settings,
  Shield,
  Tag,
  Gift,
  MessageSquare,
  Wrench,
  ChevronRight,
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
  { id: "overview",       name: "Overview",          icon: LayoutDashboard, href: "/admin/overview" },
  { id: "bookings",       name: "Bookings",           icon: Calendar,        href: "/admin/bookings" },
  { id: "drivers",        name: "Pilots",             icon: Users,           href: "/admin/drivers" },
  { id: "users",          name: "User Management",    icon: UserCog,         href: "/admin/users" },
  { id: "vehicles",       name: "Vehicles",           icon: Settings,        href: "/admin/vehicles" },
  { id: "pricing",        name: "Pricing Settings",   icon: DollarSign,      href: "/admin/pricing" },
  { id: "coupons",        name: "Coupons",            icon: Percent,         href: "/admin/coupons" },
  { id: "offers",         name: "Offer Management",   icon: Tag,             href: "/admin/offers" },
  { id: "scratch-rewards",name: "Scratch Rewards",    icon: Gift,            href: "/admin/scratch-rewards" },
  { id: "ads",            name: "Advertisements",     icon: MessageSquare,   href: "/admin/ads" },
  { id: "transactions",   name: "Transactions",       icon: CreditCard,      href: "/admin/transactions" },
  { id: "blogs",          name: "Blogs",              icon: BookOpen,        href: "/admin/blogs" },
  { id: "settings",       name: "System Settings",    icon: Wrench,          href: "/admin/settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const handleSignOut = async () => {
    localStorage.clear();
    sessionStorage.clear();
    await signOut({ callbackUrl: "/" });
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border/40 font-sans">
      <SidebarHeader className="h-14 px-4 flex flex-row items-center gap-3 overflow-hidden">
        <SidebarTrigger className="h-9 w-9 rounded-xl hover:bg-muted flex-shrink-0 group-data-[collapsible=icon]:mx-auto" />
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
            <span className="text-sm font-black leading-none tracking-tight capitalize text-foreground mb-0.5 mt-0.5">CabAtDoor</span>
            <span className="text-[0.55rem] text-muted-foreground capitalize font-black tracking-widest opacity-60">Admin Portal</span>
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
                        <item.icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'scale-110' : ''}`} />
                        <span className="font-bold tracking-tight text-sm flex-1 group-data-[collapsible=icon]:hidden">
                          {item.name}
                        </span>
                        {isActive && <ChevronRight className="w-3 h-3 opacity-60 group-data-[collapsible=icon]:hidden" />}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
