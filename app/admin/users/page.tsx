"use client";

import UserManagement from "@/components/admin/UserManagement";

export default function UsersPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">User Management</h2>
        <p className="text-sm text-muted-foreground font-medium">Manage user accounts and permissions.</p>
      </div>
      <UserManagement />
    </div>
  );
}
