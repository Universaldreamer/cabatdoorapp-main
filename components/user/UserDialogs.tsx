"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useUser } from "./UserProvider";
import BookingTimeline from "@/components/BookingTimeline";
import { BookingReceipt } from "@/components/BookingReceipt";
import RideCompletionInvoice from "@/components/RideCompletionInvoice";
import { Car } from "lucide-react";

const STATUS_BADGE: Record<string, string> = {
  pending:   "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  confirmed: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
};

export function UserDialogs() {
  const {
    selectedBooking,
    detailsDialogOpen, setDetailsDialogOpen,
    receiptDialogOpen, setReceiptDialogOpen,
  } = useUser();

  const toISO = (date: any): string | undefined => {
    if (!date) return undefined;
    if (typeof date === "string") return date;
    if (date instanceof Date) return date.toISOString();
    return undefined;
  };

  return (
    <>
      {/* ── Ride Progress Dialog ── */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="max-w-[38rem] w-[95vw] h-[85vh] p-0 rounded-[2rem] border-none shadow-2xl overflow-hidden bg-background">

          {/* Header */}
          <div className="px-6 py-4 border-b border-border/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Car className="w-4 h-4 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-sm font-black tracking-tight leading-none">
                  Ride Progress
                </DialogTitle>
                {selectedBooking && (
                  <p className="text-[0.625rem] text-muted-foreground font-medium mt-0.5 uppercase tracking-widest">
                    #{selectedBooking.bookingId}
                  </p>
                )}
              </div>
            </div>
            {selectedBooking && (
              <Badge className={`${STATUS_BADGE[selectedBooking.status] ?? ""} text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border-none`}>
                {selectedBooking.status}
              </Badge>
            )}
          </div>

          <ScrollArea className="h-[calc(100%-4.5rem)] w-full">
            <div className="p-6">
              {selectedBooking && (
                <BookingTimeline
                  booking={{
                    ...selectedBooking,
                    pickupDateTime: toISO(selectedBooking.pickupDateTime) || "",
                    createdAt: toISO(selectedBooking.createdAt) || "",
                    completedAt: toISO(selectedBooking.completedAt ?? selectedBooking.updatedAt),
                  } as any}
                />
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* ── Receipt / Invoice Dialog ── */}
      <Dialog open={receiptDialogOpen} onOpenChange={setReceiptDialogOpen}>
        <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] p-0 rounded-[2rem] border-none shadow-2xl overflow-hidden bg-background">
          <DialogTitle className="sr-only">Booking Document</DialogTitle>
          <ScrollArea className="h-full max-h-[90vh] w-full">
            <div className="p-6 md:p-8">
              {selectedBooking && (
                selectedBooking.status === "completed" ? (
                  <RideCompletionInvoice
                    booking={{
                      ...selectedBooking,
                      completedAt: selectedBooking.completedAt ?? selectedBooking.updatedAt,
                      actualDistance: selectedBooking.actualDistance ?? selectedBooking.distance,
                    } as any}
                    showActions={true}
                  />
                ) : (
                  <BookingReceipt
                    booking={{
                      ...selectedBooking,
                      pickupDateTime: toISO(selectedBooking.pickupDateTime) || "",
                      driverAssignedAt: toISO(selectedBooking.driverAssignedAt),
                      createdAt: toISO(selectedBooking.createdAt) || "",
                    } as any}
                    showActions={true}
                  />
                )
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
