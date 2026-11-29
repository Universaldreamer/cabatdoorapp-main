"use client";

import DriverManagement from "@/components/admin/DriverManagement";

export default function DriversPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Pilot Management</h2>
        <p className="text-sm text-muted-foreground font-medium">Manage your fleet of professional drivers.</p>
      </div>
      <DriverManagement />
    </div>
  );
}
