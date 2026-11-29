"use client";

import OfferManagement from "@/components/admin/OfferManagement";

export default function OffersPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Offer Management</h2>
        <p className="text-sm text-muted-foreground font-medium">Create and manage promotional offers for users.</p>
      </div>
      <OfferManagement />
    </div>
  );
}
