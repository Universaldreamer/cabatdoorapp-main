"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Wrench } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">System Settings</h2>
        <p className="text-sm text-muted-foreground font-medium">Configure global platform variables and security parameters.</p>
      </div>

      <Card className="border-dashed py-20">
        <CardContent className="flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-gray-500/10 flex items-center justify-center mb-4">
            <Wrench className="h-8 w-8 text-gray-500" />
          </div>
          <h3 className="text-lg font-bold">System Configuration</h3>
          <p className="text-sm text-muted-foreground max-w-[18.75rem]">
            Platform-wide configuration settings will be available in the next administrative update.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
