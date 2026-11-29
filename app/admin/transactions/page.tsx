"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CreditCard } from "lucide-react";

export default function TransactionsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-black text-foreground tracking-tight">Financial Transactions</h2>
        <p className="text-sm text-muted-foreground font-medium">Audit all payments, payouts, and platform commissions.</p>
      </div>

      <Card className="border-dashed py-20">
        <CardContent className="flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-amber-500/10 flex items-center justify-center mb-4">
            <CreditCard className="h-8 w-8 text-amber-500" />
          </div>
          <h3 className="text-lg font-bold">Transaction Ledger</h3>
          <p className="text-sm text-muted-foreground max-w-[18.75rem]">
            The payment reconciliation system is syncing data and will be accessible shortly.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
