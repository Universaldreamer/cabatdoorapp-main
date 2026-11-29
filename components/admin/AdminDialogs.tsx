"use client";

import React, { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Loader2, X } from "lucide-react";
import { useAdmin } from "./AdminProvider";
import { BookingReceipt } from "@/components/BookingReceipt";
import RideCompletionInvoice from "@/components/RideCompletionInvoice";

export function AdminDialogs() {
  const { 
    selectedBooking, 
    editDialogOpen, setEditDialogOpen, editFormData, setEditFormData, handleSaveBooking, saving,
    deleteDialogOpen, setDeleteDialogOpen, handleDeleteBooking, deleting,
    assignDriverDialogOpen, setAssignDriverDialogOpen, drivers, handleSaveDriverAssignment,
    completeRideDialogOpen, setCompleteRideDialogOpen, handleSaveRideCompletion,
    receiptDialogOpen, setReceiptDialogOpen,
    completedRideInvoiceDialogOpen, setCompletedRideInvoiceDialogOpen
  } = useAdmin();

  const [selectedDriverId, setSelectedDriverId] = useState("");
  const [actualDistance, setActualDistance] = useState("");
  const [finalAmount, setFinalAmount] = useState("");

  useEffect(() => {
    if (selectedBooking) {
      setActualDistance(selectedBooking.actualDistance?.toString() || selectedBooking.distance.toString());
      setFinalAmount(selectedBooking.totalPrice.toString());
      setSelectedDriverId(selectedBooking.driverId || "");
    }
  }, [selectedBooking]);

  return (
    <>
      {/* Edit Booking Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[40rem] w-[95vw] h-[85vh] p-0 rounded-[2rem] overflow-hidden bg-background">
          <DialogHeader className="p-6 border-b">
            <DialogTitle className="text-xl font-bold">Edit Booking</DialogTitle>
            <DialogDescription>
              Update booking details for {selectedBooking?.userName}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-[calc(100%-8rem)] w-full">
            <div className="p-6 space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={editFormData?.status}
                  onValueChange={(value) => setEditFormData({ ...editFormData, status: value })}
                >
                  <SelectTrigger id="status" className="rounded-xl">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="carType">Car Type</Label>
                <Input
                  id="carType"
                  value={editFormData?.carType}
                  onChange={(e) => setEditFormData({ ...editFormData, carType: e.target.value })}
                  className="rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="distance">Distance (km)</Label>
                  <Input
                    id="distance"
                    type="number"
                    step="0.01"
                    value={editFormData?.distance}
                    onChange={(e) => setEditFormData({ ...editFormData, distance: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="pricePerKm">Price per km (₹)</Label>
                  <Input
                    id="pricePerKm"
                    type="number"
                    step="0.01"
                    value={editFormData?.pricePerKm}
                    onChange={(e) => setEditFormData({ ...editFormData, pricePerKm: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="persons">Number of Persons</Label>
                  <Input
                    id="persons"
                    type="number"
                    value={editFormData?.numberOfPersons}
                    onChange={(e) => setEditFormData({ ...editFormData, numberOfPersons: e.target.value })}
                    className="rounded-xl"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="luggage">Number of Luggage</Label>
                  <Input
                    id="luggage"
                    type="number"
                    value={editFormData?.numberOfLuggage}
                    onChange={(e) => setEditFormData({ ...editFormData, numberOfLuggage: e.target.value })}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="pickupDateTime">Pickup Date & Time</Label>
                <Input
                  id="pickupDateTime"
                  type="datetime-local"
                  value={editFormData?.pickupDateTime}
                  onChange={(e) => setEditFormData({ ...editFormData, pickupDateTime: e.target.value })}
                  className="rounded-xl"
                />
              </div>

              <div className="p-4 bg-muted/50 rounded-2xl border border-dashed">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Live Calculation</p>
                <p className="text-2xl font-black text-emerald-600 tracking-tighter">
                  ₹{(parseFloat(editFormData?.distance || "0") * parseFloat(editFormData?.pricePerKm || "0")).toFixed(2)}
                </p>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter className="p-6 border-t gap-2">
            <Button variant="outline" onClick={() => setEditDialogOpen(false)} disabled={saving} className="rounded-xl px-6">
              Cancel
            </Button>
            <Button onClick={handleSaveBooking} disabled={saving} className="rounded-xl px-6">
              {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-[2rem]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold">Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription className="text-sm">
              This will permanently delete the booking for <strong>{selectedBooking?.userName}</strong>.
              <div className="mt-4 p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-900">
                <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">Route Detail</p>
                <p className="font-semibold text-sm line-clamp-2">
                  {selectedBooking?.pickupLocation.address} → {selectedBooking?.destinationLocation.address}
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel disabled={deleting} className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteBooking}
              disabled={deleting}
              className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl px-6"
            >
              {deleting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Deleting...</> : "Delete Booking"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Assign Driver Dialog */}
      <Dialog open={assignDriverDialogOpen} onOpenChange={setAssignDriverDialogOpen}>
        <DialogContent className="sm:max-w-[31.25rem] rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Assign Driver</DialogTitle>
            <DialogDescription>
              Select an available pilot for this trip.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="driver">Available Pilots</Label>
              <Select value={selectedDriverId} onValueChange={setSelectedDriverId}>
                <SelectTrigger id="driver" className="rounded-xl h-11">
                  <SelectValue placeholder="Choose a pilot" />
                </SelectTrigger>
                <SelectContent>
                  {drivers.filter(d => d.isActive && d.status === 'available').map((driver) => (
                    <SelectItem key={driver._id} value={driver._id}>
                      {driver.name} - {driver.vehicleModel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {selectedDriverId && (
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                {(() => {
                  const driver = drivers.find(d => d._id === selectedDriverId);
                  return driver ? (
                    <div className="space-y-1">
                      <p className="text-xs font-black text-blue-800 uppercase tracking-widest">{driver.vehicleModel}</p>
                      <p className="text-sm font-semibold">{driver.name} • {driver.vehicleNumber}</p>
                      <p className="text-xs text-blue-600 font-medium">Rating: ⭐ {driver.rating.toFixed(1)}</p>
                    </div>
                  ) : null;
                })()}
              </div>
            )}
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setAssignDriverDialogOpen(false)} disabled={saving} className="rounded-xl">
              Cancel
            </Button>
            <Button onClick={() => handleSaveDriverAssignment(selectedDriverId)} disabled={saving || !selectedDriverId} className="rounded-xl px-6">
              {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Assigning...</> : "Confirm Assignment"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Complete Ride Dialog */}
      <Dialog open={completeRideDialogOpen} onOpenChange={setCompleteRideDialogOpen}>
        <DialogContent className="max-w-md rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Complete Journey</DialogTitle>
            <DialogDescription>Finalize trip details and generate invoice.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="actualDistance">Actual Distance (km)</Label>
              <Input
                id="actualDistance"
                type="number"
                step="0.1"
                value={actualDistance}
                onChange={(e) => setActualDistance(e.target.value)}
                className="rounded-xl h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="finalAmount">Final Amount (₹)</Label>
              <Input
                id="finalAmount"
                type="number"
                value={finalAmount}
                onChange={(e) => setFinalAmount(e.target.value)}
                className="rounded-xl h-11"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setCompleteRideDialogOpen(false)} disabled={saving} className="rounded-xl">
              Cancel
            </Button>
            <Button onClick={() => handleSaveRideCompletion(parseFloat(actualDistance), parseFloat(finalAmount))} disabled={saving || !actualDistance || !finalAmount} className="rounded-xl px-6">
              {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</> : "Finalize Trip"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={receiptDialogOpen} onOpenChange={setReceiptDialogOpen}>
        <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] p-0 rounded-[2rem] overflow-hidden bg-background">
          <DialogTitle className="sr-only">Receipt Detail</DialogTitle>
          <ScrollArea className="h-full max-h-[90vh] w-full">
            <div className="p-0">
              {selectedBooking && (
                <BookingReceipt
                  booking={{
                    ...selectedBooking,
                    bookingId: selectedBooking._id,
                    status: selectedBooking.status as any,
                  }}
                  showActions={true}
                />
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={completedRideInvoiceDialogOpen} onOpenChange={setCompletedRideInvoiceDialogOpen}>
        <DialogContent className="w-[95vw] max-w-3xl max-h-[90vh] p-0 rounded-[2rem] overflow-hidden bg-background">
          <DialogTitle className="sr-only">Invoice Detail</DialogTitle>
          <ScrollArea className="h-full max-h-[90vh] w-full">
            <div className="p-0">
              {selectedBooking && (
                <RideCompletionInvoice
                  booking={{
                    ...selectedBooking,
                    bookingId: selectedBooking._id,
                    pickupDateTime: new Date(selectedBooking.pickupDateTime),
                    status: selectedBooking.status as any,
                    driverAssignedAt: selectedBooking.driverAssignedAt ? new Date(selectedBooking.driverAssignedAt) : undefined,
                    completedAt: selectedBooking.completedAt ? new Date(selectedBooking.completedAt) : undefined,
                    createdAt: new Date(selectedBooking.createdAt),
                    updatedAt: new Date(selectedBooking.updatedAt || selectedBooking.createdAt),
                  }}
                  showActions={true}
                />
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
