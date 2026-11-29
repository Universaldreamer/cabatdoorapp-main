"use client";

import { useSession } from "next-auth/react";
import { Gift, Sparkles, Trophy } from "lucide-react";
import ScratchRewardsList from "@/components/user/ScratchRewardsList";

export default function RewardsPage() {
  const { data: session } = useSession();

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
            <Gift className="w-6 h-6 text-amber-500" />
          </div>
          Exclusive Rewards
        </h2>
        <p className="text-muted-foreground font-medium">Unlock premium benefits and scratch cards as you travel.</p>
      </div>

      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 p-8 md:p-12 text-white shadow-2xl">
         <div className="absolute top-0 right-0 p-10 opacity-20">
            <Trophy size={160} />
         </div>
         <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full w-fit">
               <Sparkles className="w-4 h-4" />
               <span className="text-[0.625rem] font-black uppercase tracking-widest">Rewards Program</span>
            </div>
            <h3 className="text-4xl font-black mb-4 tracking-tighter">Travel More, Win Bigger!</h3>
            <p className="text-amber-50 text-lg max-w-lg mb-0 font-medium">
              Every completed trip over ₹500 earns you a guaranteed scratch card.
            </p>
         </div>
      </div>

      {session?.user && (
        <ScratchRewardsList userId={(session.user as any).id || (session.user as any)._id} />
      )}
    </div>
  );
}
