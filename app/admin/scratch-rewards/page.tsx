"use client";

import ScratchRewardManagement from "@/components/admin/ScratchRewardManagement";

export default function ScratchRewardsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Scratch Rewards</h2>
        <p className="text-sm text-muted-foreground font-medium">Configure scratch cards and reward systems.</p>
      </div>
      <ScratchRewardManagement />
    </div>
  );
}
