"use client";

import React, { createContext, useContext, useState } from "react";

interface UserContextType {
  selectedBooking: any | null;
  setSelectedBooking: (booking: any | null) => void;
  detailsDialogOpen: boolean;
  setDetailsDialogOpen: (open: boolean) => void;
  receiptDialogOpen: boolean;
  setReceiptDialogOpen: (open: boolean) => void;
  
  // Handlers
  handleViewDetails: (booking: any) => void;
  handleViewReceipt: (booking: any) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [receiptDialogOpen, setReceiptDialogOpen] = useState(false);

  const handleViewDetails = (booking: any) => {
    setSelectedBooking(booking);
    setDetailsDialogOpen(true);
  };

  const handleViewReceipt = (booking: any) => {
    setSelectedBooking(booking);
    setReceiptDialogOpen(true);
  };

  return (
    <UserContext.Provider
      value={{
        selectedBooking,
        setSelectedBooking,
        detailsDialogOpen,
        setDetailsDialogOpen,
        receiptDialogOpen,
        setReceiptDialogOpen,
        handleViewDetails,
        handleViewReceipt,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
