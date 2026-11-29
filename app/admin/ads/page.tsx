"use client";

import AdvertisementManagement from "@/components/admin/AdvertisementManagement";

export default function AdsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Advertisements</h2>
        <p className="text-sm text-muted-foreground font-medium">Manage platform-wide banners and ads.</p>
      </div>
      <AdvertisementManagement />
    </div>
  );
}
