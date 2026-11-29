"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { formatBookingDateTimeLocalInput } from "@/lib/booking-date";

/* ─── Types ─────────────────────────────────────────────────────── */

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface Booking {
  _id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupLocation: {
    address: string;
    lat: number;
    lng: number;
  };
  destinationLocation: {
    address: string;
    lat: number;
    lng: number;
  };
  carType: string;
  distance: number;
  pricePerKm: number;
  totalPrice: number;
  numberOfPersons: number;
  numberOfLuggage: number;
  pickupDateTime: string;
  status: string;
  whatsappMessageSent: boolean;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  driverAssignedAt?: string;
  actualDistance?: number;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

interface AdminContextType {
  bookings: Booking[];
  users: User[];
  drivers: any[];
  isLoading: boolean;
  bookingsLoading: boolean;
  usersLoading: boolean;
  
  // Actions
  fetchBookings: () => Promise<void>;
  fetchUsers: () => Promise<void>;
  fetchDrivers: () => Promise<void>;
  
  // Modal State & Logic
  selectedBooking: Booking | null;
  setSelectedBooking: (b: Booking | null) => void;
  
  editDialogOpen: boolean;
  setEditDialogOpen: (o: boolean) => void;
  handleEditBooking: (b: Booking) => void;
  
  deleteDialogOpen: boolean;
  setDeleteDialogOpen: (o: boolean) => void;
  handleDeleteClick: (b: Booking) => void;
  
  assignDriverDialogOpen: boolean;
  setAssignDriverDialogOpen: (o: boolean) => void;
  handleAssignDriver: (b: Booking) => void;
  
  receiptDialogOpen: boolean;
  setReceiptDialogOpen: (o: boolean) => void;
  handleViewReceipt: (b: Booking) => void;
  
  completeRideDialogOpen: boolean;
  setCompleteRideDialogOpen: (o: boolean) => void;
  handleCompleteRide: (b: Booking) => void;
  
  completedRideInvoiceDialogOpen: boolean;
  setCompletedRideInvoiceDialogOpen: (o: boolean) => void;
  handleViewCompletedRideInvoice: (b: Booking) => void;

  // Shared Data/Handlers
  editFormData: any;
  setEditFormData: (d: any) => void;
  saving: boolean;
  deleting: boolean;
  handleSaveBooking: () => Promise<void>;
  handleDeleteBooking: () => Promise<void>;
  handleSaveDriverAssignment: (driverId: string) => Promise<void>;
  handleUnassignDriver: (booking?: Booking) => Promise<void>;
  handleSaveRideCompletion: (actualDistance: number, finalAmount: number) => Promise<void>;
  handleSaveDriver: (formData: any, driverId?: string) => Promise<void>;
  handleDeleteDriver: (driverId: string) => Promise<void>;
  getStatusColor: (status: string) => string;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

/* ─── Provider ──────────────────────────────────────────────────── */

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Modal states
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [assignDriverDialogOpen, setAssignDriverDialogOpen] = useState(false);
  const [receiptDialogOpen, setReceiptDialogOpen] = useState(false);
  const [completeRideDialogOpen, setCompleteRideDialogOpen] = useState(false);
  const [completedRideInvoiceDialogOpen, setCompletedRideInvoiceDialogOpen] = useState(false);

  const [editFormData, setEditFormData] = useState({
    status: "",
    carType: "",
    pricePerKm: "",
    distance: "",
    numberOfPersons: "",
    numberOfLuggage: "",
    pickupDateTime: "",
  });

  /* ─── Fetching ───────────────────────────────────────────────── */

  const fetchBookings = async () => {
    setBookingsLoading(true);
    try {
      const response = await fetch("/api/bookings");
      const data = await response.json();
      if (data.success) setBookings(data.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setBookingsLoading(false);
    }
  };

  const fetchUsers = async () => {
    setUsersLoading(true);
    try {
      const response = await fetch("/api/admin/users");
      const data = await response.json();
      if (data.success) setUsers(data.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchDrivers = async () => {
    try {
      const response = await fetch("/api/admin/drivers");
      const data = await response.json();
      if (data.success) setDrivers(data.data);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    }
  };

  /* ─── Auth Guard & Init ───────────────────────────────────────── */

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth");
      return;
    }

    if (status === "authenticated") {
      const userRole = (session?.user as any)?.role;
      if (userRole !== "admin") {
        toast.error("Access denied. Admin privileges required.");
        router.push("/");
        return;
      }

      setIsLoading(false);
      fetchBookings();
      fetchUsers();
      fetchDrivers();
    }
  }, [status, session, router]);

  /* ─── Handlers ────────────────────────────────────────────────── */

  const handleEditBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    const pickupDate = formatBookingDateTimeLocalInput(booking.pickupDateTime || booking.createdAt);
    setEditFormData({
      status: booking.status,
      carType: booking.carType,
      pricePerKm: booking.pricePerKm.toString(),
      distance: booking.distance.toString(),
      numberOfPersons: (booking.numberOfPersons || 0).toString(),
      numberOfLuggage: (booking.numberOfLuggage || 0).toString(),
      pickupDateTime: pickupDate,
    });
    setEditDialogOpen(true);
  };

  const handleDeleteClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setDeleteDialogOpen(true);
  };

  const handleAssignDriver = (booking: Booking) => {
    setSelectedBooking(booking);
    setAssignDriverDialogOpen(true);
  };

  const handleViewReceipt = (booking: Booking) => {
    setSelectedBooking(booking);
    setReceiptDialogOpen(true);
  };

  const handleViewCompletedRideInvoice = (booking: Booking) => {
    setSelectedBooking(booking);
    setCompletedRideInvoiceDialogOpen(true);
  };

  const handleCompleteRide = (booking: Booking) => {
    setSelectedBooking(booking);
    setCompleteRideDialogOpen(true);
  };

  const handleSaveBooking = async () => {
    if (!selectedBooking) return;
    setSaving(true);
    try {
      const distance = parseFloat(editFormData.distance);
      const pricePerKm = parseFloat(editFormData.pricePerKm);
      const response = await fetch(`/api/bookings/${selectedBooking._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editFormData,
          totalPrice: distance * pricePerKm,
          distance,
          pricePerKm,
          numberOfPersons: parseInt(editFormData.numberOfPersons),
          numberOfLuggage: parseInt(editFormData.numberOfLuggage),
        }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Booking updated successfully");
        setEditDialogOpen(false);
        fetchBookings();
      }
    } catch (error) {
      toast.error("Error updating booking");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBooking = async () => {
    if (!selectedBooking) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/bookings/${selectedBooking._id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Booking deleted successfully");
        setDeleteDialogOpen(false);
        fetchBookings();
      }
    } catch (error) {
      toast.error("Error deleting booking");
    } finally {
      setDeleting(false);
    }
  };

  const handleSaveDriverAssignment = async (driverId: string) => {
    if (!selectedBooking || !driverId) return;
    setSaving(true);
    try {
      const response = await fetch(`/api/bookings/${selectedBooking._id}/assign-driver`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ driverId }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Driver assigned successfully");
        setAssignDriverDialogOpen(false);
        fetchBookings();
        fetchDrivers();
      }
    } catch (error) {
      toast.error("Error assigning driver");
    } finally {
      setSaving(false);
    }
  };

  const handleUnassignDriver = async (booking?: Booking) => {
    const target = booking || selectedBooking;
    if (!target) return;
    if (!confirm("Are you sure?")) return;
    try {
      const response = await fetch(`/api/bookings/${target._id}/assign-driver`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("Driver unassigned");
        fetchBookings();
        fetchDrivers();
      }
    } catch (error) {
      toast.error("Error unassigning driver");
    }
  };

  const handleSaveRideCompletion = async (actualDistance: number, finalAmount: number) => {
    if (!selectedBooking) return;
    setSaving(true);
    try {
      const response = await fetch(`/api/bookings/${selectedBooking._id}/complete`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actualDistance, finalAmount }),
      });
      if (response.ok) {
        toast.success("Ride completed!");
        setCompleteRideDialogOpen(false);
        fetchBookings();
      }
    } catch (error) {
      toast.error("Failed to complete ride");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveDriver = async (formData: any, driverId?: string) => {
    setSaving(true);
    try {
      const url = driverId ? `/api/admin/drivers/${driverId}` : "/api/admin/drivers";
      const method = driverId ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(driverId ? "Driver updated" : "Driver added");
        fetchDrivers();
      } else {
        throw new Error(data.error || "Failed to save driver");
      }
    } catch (error: any) {
      toast.error(error.message);
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDriver = async (driverId: string) => {
    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/drivers/${driverId}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Driver deleted");
        fetchDrivers();
      } else {
        throw new Error(data.error || "Failed to delete driver");
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":     return "bg-amber-100 text-amber-700 border-amber-200";
      case "confirmed":   return "bg-blue-100 text-blue-700 border-blue-200";
      case "completed":   return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "cancelled":   return "bg-rose-100 text-rose-700 border-rose-200";
      default:            return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <AdminContext.Provider value={{
      bookings, users, drivers, isLoading, bookingsLoading, usersLoading,
      fetchBookings, fetchUsers, fetchDrivers,
      selectedBooking, setSelectedBooking,
      editDialogOpen, setEditDialogOpen, handleEditBooking,
      deleteDialogOpen, setDeleteDialogOpen, handleDeleteClick,
      assignDriverDialogOpen, setAssignDriverDialogOpen, handleAssignDriver,
      receiptDialogOpen, setReceiptDialogOpen, handleViewReceipt,
      completeRideDialogOpen, setCompleteRideDialogOpen, handleCompleteRide,
      completedRideInvoiceDialogOpen, setCompletedRideInvoiceDialogOpen, handleViewCompletedRideInvoice,
      editFormData, setEditFormData, saving, deleting,
      handleSaveBooking, handleDeleteBooking, handleSaveDriverAssignment, handleUnassignDriver, handleSaveRideCompletion,
      handleSaveDriver, handleDeleteDriver,
      getStatusColor
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
