"use client";

import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function BlogsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Blog & Content</h2>
        <p className="text-sm text-muted-foreground font-medium">Manage articles, news and SEO content for the platform.</p>
      </div>

      <Card className="border-dashed py-20">
        <CardContent className="flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
            <BookOpen className="h-8 w-8 text-blue-500" />
          </div>
          <h3 className="text-lg font-bold">CMS Module</h3>
          <p className="text-sm text-muted-foreground max-w-[18.75rem]">
            The content management system is under development.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
