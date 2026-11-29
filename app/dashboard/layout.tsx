import { UserSidebar } from "@/components/UserSidebar";
import { DashboardHeader } from "@/components/user/DashboardHeader";
import { UserProvider } from "@/components/user/UserProvider";
import { UserDialogs } from "@/components/user/UserDialogs";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background">
          <UserSidebar />
          <SidebarInset>
            <DashboardHeader />
            <main className="w-full">
              {children}
            </main>
            <UserDialogs />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </UserProvider>
  );
}
