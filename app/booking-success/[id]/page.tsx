'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Navigation } from '@/components/Navigation';
import ScratchRewardsList from '@/components/user/ScratchRewardsList';
import Footer from '@/components/Footer';
import { BookingReceipt, BookingReceiptData } from '@/components/BookingReceipt';
import BookingTimeline from '@/components/BookingTimeline';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Loader2, CheckCircle2, Home, ArrowLeft, XCircle,
  Car, Calendar, Wallet, MapPin, Phone, ArrowRight,
  Download, Eye, Sparkles,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import api from '@/lib/api';
import { formatBookingDate, formatBookingTime } from '@/lib/booking-date';

export default function BookingSuccessPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useTranslation();
  const { data: session } = useSession();
  const [booking, setBooking] = useState<BookingReceiptData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  // Redirect to login if user is unauthenticated
  useEffect(() => {
    if (session === null) {
      router.push('/auth');
    }
  }, [session, router]);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const bookingId = params.id as string;
        if (!bookingId) {
          setError('Booking ID is missing');
          setLoading(false);
          return;
        }

        const response = await api.get(`/bookings/${bookingId}`);

        if (!response.success || !response.data) {
          setError('Booking not found');
          setLoading(false);
          return;
        }

        const bookingData = response.data;

        // Ensure the booking belongs to the current user (if logged in)
        if (session && session.user && (session.user as any).id !== bookingData.userId && (session.user as any)._id !== bookingData.userId) {
           setError('Unauthorized to view this booking');
           setLoading(false);
           return;
        }

        // Transform API response to BookingReceiptData format
        const receiptData: BookingReceiptData = {
          _id: bookingData._id || bookingId,
          bookingId: bookingData._id || bookingData.bookingId || bookingId,
          userName: bookingData.userName,
          userPhone: bookingData.userPhone,
          userEmail: bookingData.userEmail,
          pickupLocation: bookingData.pickupLocation,
          destinationLocation: bookingData.destinationLocation,
          carType: bookingData.carType,
          distance: bookingData.distance,
          pricePerKm: bookingData.pricePerKm,
          totalPrice: bookingData.totalPrice,
          numberOfPersons: bookingData.numberOfPersons || 1,
          numberOfLuggage: bookingData.numberOfLuggage || 0,
          pickupDateTime: bookingData.pickupDateTime || bookingData.createdAt,
          status: bookingData.status || 'pending',
          createdAt: bookingData.createdAt,
          advancePayment: bookingData.advancePayment,
          tripType: bookingData.tripType,
          driverName: bookingData.driverName,
          driverPhone: bookingData.driverPhone,
          vehicleNumber: bookingData.vehicleNumber,
          vehicleModel: bookingData.vehicleModel,
          driverAssignedAt: bookingData.driverAssignedAt,
        };

        setBooking(receiptData);
      } catch (err: any) {
        console.error('Error fetching booking:', err);
        setError(err.message || 'Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [params.id]);

  /* ── Loading ─────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative mx-auto w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
            <div className="absolute inset-0 rounded-full border-4 border-t-primary animate-spin" />
          </div>
          <p className="text-muted-foreground font-medium">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  /* ── Error ───────────────────────────────────────────── */
  if (error || !booking) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20 max-w-lg">
          <div className="text-center space-y-6">
            <div className="mx-auto w-24 h-24 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center">
              <XCircle className="w-12 h-12 text-red-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">{t('receipt.errors.notFound') || 'Booking Not Found'}</h2>
              <p className="text-muted-foreground">{error || 'The booking you are looking for does not exist.'}</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button asChild variant="outline" className="rounded-xl">
                <Link href="/"><Home className="w-4 h-4 mr-2" />{t('common.home')}</Link>
              </Button>
              <Button asChild className="rounded-xl">
                <Link href="/booking"><ArrowLeft className="w-4 h-4 mr-2" />{t('booking.book')}</Link>
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const statusConfig: Record<string, { label: string; color: string; bg: string; border: string }> = {
    pending:   { label: 'Pending',   color: 'text-amber-700',  bg: 'bg-amber-50  dark:bg-amber-950/30',  border: 'border-amber-200  dark:border-amber-800' },
    confirmed: { label: 'Confirmed', color: 'text-blue-700',   bg: 'bg-blue-50   dark:bg-blue-950/30',   border: 'border-blue-200   dark:border-blue-800' },
    completed: { label: 'Completed', color: 'text-green-700',  bg: 'bg-green-50  dark:bg-green-950/30',  border: 'border-green-200  dark:border-green-800' },
    cancelled: { label: 'Cancelled', color: 'text-red-700',    bg: 'bg-red-50    dark:bg-red-950/30',    border: 'border-red-200    dark:border-red-800' },
  };
  const st = statusConfig[booking.status] ?? statusConfig['pending'];

  /* ── Success Page ────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 text-white">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-white/5 blur-2xl" />

        <div className="relative container mx-auto px-4 py-14 text-center max-w-3xl">
          {/* Animated checkmark */}
          <div className="mx-auto mb-5 w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center shadow-xl shadow-black/20 animate-in zoom-in-75 duration-500">
            <CheckCircle2 className="w-11 h-11 text-white drop-shadow" />
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold mb-2 tracking-tight drop-shadow">
            {t('receipt.success.title') || 'Booking Confirmed! 🎉'}
          </h1>
          <p className="text-emerald-100 text-base md:text-lg max-w-xl mx-auto mb-6">
            {t('receipt.success.message') || 'Your cab has been booked successfully. Sit back and relax!'}
          </p>

          {/* Booking ID pill */}
          <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-5 py-2.5 shadow-inner">
            <Sparkles className="w-4 h-4 text-emerald-200 flex-shrink-0" />
            <span className="text-sm text-white/80">Booking ID:</span>
            <span className="font-bold tracking-widest text-white text-sm">{booking.bookingId}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl space-y-8">

        {/* ── Quick Info Strip ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Car,      label: 'Vehicle',      value: booking.carType,                             color: 'text-blue-500',   bg: 'bg-blue-50 dark:bg-blue-950/30' },
            { icon: Calendar, label: 'Pickup Date',  value: formatBookingDate(booking.pickupDateTime),    color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-950/30' },
            { icon: Wallet,   label: 'Total Amount', value: `₹${booking.totalPrice.toLocaleString()}`,   color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-border/60 bg-card shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-all duration-300">
              <div className={`p-3 rounded-xl ${item.bg} flex-shrink-0`}>
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{item.label}</p>
                <p className={`font-bold text-lg ${item.label === 'Total Amount' ? item.color : 'text-foreground'}`}>{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Route Card ── */}
        <div className="rounded-2xl border border-border/60 bg-card shadow-sm p-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Your Route</p>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">

            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5 w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-widest text-muted-foreground">Pickup</p>
                  <p className="font-semibold text-foreground truncate">{booking.pickupLocation?.address}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{formatBookingDate(booking.pickupDateTime)} at {formatBookingTime(booking.pickupDateTime)}</p>
                </div>
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center gap-1 flex-shrink-0">
              <div className="w-16 h-px bg-border" />
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <p className="text-[0.625rem] text-muted-foreground">{booking.distance} km</p>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5 w-8 h-8 rounded-full bg-red-100 dark:bg-red-950/50 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-widest text-muted-foreground">Drop</p>
                  <p className="font-semibold text-foreground truncate">{booking.destinationLocation?.address}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── Status + Driver Card ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Status */}
          <div className={`rounded-2xl border p-5 ${st.bg} ${st.border}`}>
            <p className={`text-[0.625rem] font-bold uppercase tracking-widest mb-3 ${st.color}`}>Booking Status</p>
            <div className="flex items-center gap-3">
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${st.bg} border ${st.border}`}>
                <CheckCircle2 className={`w-6 h-6 ${st.color}`} />
              </div>
              <div>
                <p className={`text-2xl font-extrabold ${st.color}`}>{st.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {booking.status === 'pending' && 'Waiting for driver assignment'}
                  {booking.status === 'confirmed' && 'Driver assigned — your ride is set!'}
                  {booking.status === 'completed' && 'Ride completed successfully'}
                  {booking.status === 'cancelled' && 'This booking was cancelled'}
                </p>
              </div>
            </div>
          </div>

          {/* Driver */}
          <div className="rounded-2xl border border-border/60 bg-card shadow-sm p-5">
            <p className="text-[0.625rem] font-bold uppercase tracking-widest text-muted-foreground mb-3">Assigned Pilot</p>
            {booking.driverName ? (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950/50 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-indigo-600">{booking.driverName.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">{booking.driverName}</p>
                  <p className="text-xs text-muted-foreground">{booking.vehicleModel} · {booking.vehicleNumber}</p>
                  {booking.driverPhone && (
                    <a href={`tel:${booking.driverPhone}`} className="text-xs text-primary flex items-center gap-1 mt-0.5 hover:underline">
                      <Phone className="w-3 h-3" />{booking.driverPhone}
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center py-3 text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <Car className="w-5 h-5 text-muted-foreground/50" />
                </div>
                <p className="text-sm text-muted-foreground">Driver will be assigned shortly.</p>
                <p className="text-xs text-muted-foreground/70">You'll be notified via WhatsApp.</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Timeline ── */}
        <div className="rounded-2xl border border-border/60 bg-card shadow-sm overflow-hidden">
          <div className="px-6 pt-5 pb-2">
            <p className="text-sm font-bold text-foreground">Booking Timeline</p>
          </div>
          <Separator />
          <div className="p-6">
            <BookingTimeline booking={booking} />
          </div>
        </div>

        {/* ── Receipt ── */}
        <div className="rounded-2xl border border-border/60 bg-card shadow-sm overflow-hidden">
          <div className="px-6 pt-5 pb-2 flex items-center justify-between">
            <p className="text-sm font-bold text-foreground">Full Receipt</p>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs gap-1.5 rounded-xl"
              onClick={() => setShowReceipt(!showReceipt)}
            >
              <Eye className="w-3.5 h-3.5" />
              {showReceipt ? 'Hide' : 'Show'} Receipt
            </Button>
          </div>
          <Separator />
          {showReceipt && (
            <div className="p-6">
              <BookingReceipt booking={booking} showActions={true} />
            </div>
          )}
          {!showReceipt && (
            <div className="px-6 py-8 text-center">
              <p className="text-sm text-muted-foreground">Click "Show Receipt" to view full booking details and download.</p>
            </div>
          )}
        </div>

        {/* ── Scratch Rewards ── */}
        {session?.user && (
          <div className="rounded-2xl border border-violet-200/60 dark:border-violet-800/40 bg-gradient-to-br from-violet-50/80 to-indigo-50/80 dark:from-violet-950/20 dark:to-indigo-950/20 shadow-sm overflow-hidden">
            <div className="px-6 pt-5 pb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-500" />
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300">Your Rewards</p>
            </div>
            <Separator className="border-violet-200/60 dark:border-violet-800/40" />
            <div className="p-6">
              <ScratchRewardsList userId={(session.user as any).id || (session.user as any)._id} />
            </div>
          </div>
        )}

        {/* ── Action Buttons ── */}
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" size="lg" className="rounded-xl border-border/60 h-12 px-6">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              {t('common.home')}
            </Link>
          </Button>
          <Button asChild size="lg" className="rounded-xl shadow-md shadow-primary/20 h-12 px-6">
            <Link href="/dashboard">
              <Eye className="w-4 h-4 mr-2" />
              My Dashboard
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl h-12 px-6">
            <Link href="/booking">
              <Car className="w-4 h-4 mr-2" />
              {t('receipt.success.bookAnother') || 'Book Another Ride'}
            </Link>
          </Button>
        </div>

        {/* ── WhatsApp Support Card ── */}
        <div className="rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border border-green-200/60 dark:border-green-800/40 p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
            <div>
              <h3 className="font-bold text-green-900 dark:text-green-300 flex items-center gap-2">
                📱 Stay Updated
              </h3>
              <p className="text-sm text-green-700 dark:text-green-400 mt-1 max-w-md">
                Get real-time ride updates on WhatsApp. Our team is available 24/7 to assist you.
              </p>
            </div>
            <div className="text-sm text-green-700 dark:text-green-400 space-y-1 flex-shrink-0">
              <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> +91-7654466209</p>
              <p className="text-xs text-green-600 dark:text-green-500">⏰ Available 24 × 7</p>
            </div>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
