"use client"

import * as React from "react"
import {
  Car,
  Gift,
  Settings,
  User,
  LogOut,
  Sparkles,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { signOut } from "next-auth/react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const data = {
  user: {
    name: "User",
    email: "user@cabdoor.com",
    avatar: "/avatars/user.jpg",
  },
  navMain: [
    {
      title: "My Dashboard",
      url: "/dashboard",
      icon: Car,
      isActive: true,
    },
    {
      title: "Rewards & Scratch",
      url: "#",
      icon: Gift,
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  const handleSignOut = async () => {
    localStorage.clear()
    sessionStorage.clear()
    await signOut({ callbackUrl: "/" })
  }

  return (
    <Sidebar collapsible="icon" {...props} className="bg-card">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-sidebar-primary-foreground">
                  <User className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">My Account</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">User Portal</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu className="px-2">
          {data.navMain.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                tooltip={item.title}
                className={pathname === item.url ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:text-white" : ""}
              >
                <Link href={item.url}>
                  <item.icon />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <div className="mx-3 mt-4 rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/20 p-3.5 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="h-3.5 w-3.5 text-violet-500" />
            <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">Earn Rewards</p>
          </div>
          <p className="text-[0.6875rem] text-muted-foreground leading-relaxed">
            Book rides to unlock scratch cards and win exciting prizes!
          </p>
        </div>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleSignOut}
              className="text-red-500 hover:text-red-600 hover:bg-red-500/10 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-400/10"
            >
              <LogOut />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
