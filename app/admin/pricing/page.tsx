"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Pricing Engine</h2>
        <p className="text-sm text-muted-foreground font-medium">Configure base rates, surcharges, and wait-time fees.</p>
      </div>

      <Card className="border-dashed py-20">
        <CardContent className="flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-lg font-bold">Coming Soon</h3>
          <p className="text-sm text-muted-foreground max-w-[18.75rem]">
            The intelligent pricing engine is under maintenance and will be available in the next release.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
