"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

/**
 * FILE: app/admin/page.tsx
 * Redirects to /admin/overview as part of the multi-page dashboard structure.
 */
export default function AdminRootPage() {
  const router = useRouter();

  useEffect(() => {
    router.push("/admin/overview");
  }, [router]);

  return (
    <div className="h-full flex flex-col items-center justify-center py-20 gap-4">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <p className="text-sm font-medium text-muted-foreground animate-pulse">
        Entering Admin Console...
      </p>
    </div>
  );
}
