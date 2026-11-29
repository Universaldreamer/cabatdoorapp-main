"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Percent } from "lucide-react";

export default function CouponsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Coupon Management</h2>
        <p className="text-sm text-muted-foreground font-medium">Generate and monitor discount codes for your customers.</p>
      </div>

      <Card className="border-dashed py-20">
        <CardContent className="flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-violet-500/10 flex items-center justify-center mb-4">
            <Percent className="h-8 w-8 text-violet-500" />
          </div>
          <h3 className="text-lg font-bold">Coming Soon</h3>
          <p className="text-sm text-muted-foreground max-w-[18.75rem]">
            Advanced coupon strategy tools are currently being integrated.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
