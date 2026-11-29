import React from "react";
import { AdminProvider } from "@/components/admin/AdminProvider";
import { AdminDialogs } from "@/components/admin/AdminDialogs";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/AdminSidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background">
          <AdminSidebar />
          <SidebarInset>
            <AdminHeader />
            <main className="p-4 md:p-5">
              {children}
            </main>
          </SidebarInset>
          <AdminDialogs />
        </div>
      </SidebarProvider>
    </AdminProvider>
  );
}
