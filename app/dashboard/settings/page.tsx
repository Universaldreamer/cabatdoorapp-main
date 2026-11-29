"use client";

import { useSession } from "next-auth/react";
import { Settings, User, Mail, Shield, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const { data: session } = useSession();

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-primary/10 border border-primary/20">
            <Settings className="w-6 h-6 text-primary" />
          </div>
          Account Settings
        </h2>
        <p className="text-muted-foreground font-medium">Manage your personal information and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="rounded-[2.5rem] border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <User className="w-4 h-4 text-primary" /> Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
               <div>
                  <p className="text-[0.625rem] uppercase font-black tracking-widest text-muted-foreground mb-1">Full Name</p>
                  <p className="font-bold text-lg">{session?.user?.name || "N/A"}</p>
               </div>
               <div>
                  <p className="text-[0.625rem] uppercase font-black tracking-widest text-muted-foreground mb-1">Email Address</p>
                  <p className="font-bold flex items-center gap-2 text-lg">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    {session?.user?.email || "N/A"}
                  </p>
               </div>
            </div>
            <Button className="w-full rounded-xl h-12 font-bold uppercase tracking-widest text-xs">Update Profile</Button>
          </CardContent>
        </Card>

        <Card className="rounded-[2.5rem] border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" /> security & Privacy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-dashed">
               <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-bold text-sm">Two-Factor Auth</p>
                    <p className="text-[0.6875rem] text-muted-foreground font-medium">Add another layer of security</p>
                  </div>
               </div>
               <Button variant="outline" size="sm" className="rounded-lg text-[0.625rem] font-black uppercase">Enable</Button>
            </div>
            <Button variant="outline" className="w-full rounded-xl h-12 font-bold uppercase tracking-widest text-xs border-destructive/20 text-destructive hover:bg-destructive/10">Delete Account</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
