"use client"

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navigation } from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { ArrowLeft, Mail, User, Phone, Check, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from 'react-i18next';
import { useSession } from 'next-auth/react';
const TERMS_CONDITIONS = {
  restrictions: [
    "Schedule your ride 1.5 hours before pickup from Patna.",
    "For other pickup locations, schedule at least 3 hours before.",
    "Toll tax, parking charges, state fees are excluded.",
    "10% advance payment is compulsory for ride confirmation.",
    "You may need to wait up to 30 minutes during fuel/CNG refilling."
  ],
  inclusions: [
    "24×7 dedicated ride captain support",
    "Verified Drivers",
    "100% on-time pickup guarantee",
    "If you miss your flight due to delayed pickup, we refund 100% of ticket price (conditions apply)"
  ]
};


const BookingPage = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  // Get params from URL
  const pickup = searchParams.get('pickup') || '';
  const pickupLat = parseFloat(searchParams.get('pickupLat') || '0');
  const pickupLng = parseFloat(searchParams.get('pickupLng') || '0');
  const destination = searchParams.get('destination') || '';
  const destLat = parseFloat(searchParams.get('destLat') || '0');
  const destLng = parseFloat(searchParams.get('destLng') || '0');
  const mobile = searchParams.get('mobile') || '';
  const carName = searchParams.get('carName') || '';
  const price = parseFloat(searchParams.get('price') || '0');
  const pricePerKm = parseFloat(searchParams.get('pricePerKm') || '0');
  const distance = parseFloat(searchParams.get('distance') || '0');
  const distanceText = searchParams.get('distanceText') || `${distance} km`;
  const durationText = searchParams.get('durationText') || '';
  const tripType = searchParams.get('tripType') || 'oneWay';

  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [luggage, setLuggage] = useState(0);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get user data from NextAuth session
  const userData = {
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    phone: (session?.user as any)?.phone || mobile,
    id: (session?.user as any)?.id || ''
  };
  const userName = userData.name;
  const userEmail = userData.email;
  const userPhone = userData.phone;

  // Initialize phone state with user data or empty string
  const [inputPhone, setInputPhone] = useState(userData.phone);

  // Update phone state when session data loads
  useEffect(() => {
    if (userData.phone) {
      setInputPhone(userData.phone);
    }
  }, [userData.phone]);

  const advancePayment = (price * 0.1).toFixed(2);

  // Check authentication using NextAuth
  useEffect(() => {
    if (status === 'unauthenticated') {
      // Store current URL to redirect back after login
      const currentUrl = window.location.pathname + window.location.search;
      sessionStorage.setItem('redirectAfterLogin', currentUrl);

      // Redirect to auth page
      router.push('/auth');
      return;
    }
  }, [status, router]);

  // Show loading while checking authentication
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (status === 'unauthenticated') {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!pickupDate || !pickupTime) {
      toast.error("Please fill in pickup date and time");
      return;
    }

    if (!inputPhone) {
      toast.error("Please enter your phone number");
      return;
    }

    if (!acceptedTerms) {
      toast.error("Please accept the terms and conditions");
      return;
    }

    setIsSubmitting(true);

    try {
      const bookingData = {
        userId: userData.id || `user_${Date.now()}`,
        userName: userName,
        userPhone: inputPhone,
        userEmail: userEmail,
        pickupLocation: {
          address: pickup,
          lat: pickupLat,
          lng: pickupLng,
        },
        destinationLocation: {
          address: destination,
          lat: destLat,
          lng: destLng,
        },
        carType: carName,
        distance: distance,
        pricePerKm: pricePerKm,
        totalPrice: price,
        numberOfPersons: passengers,
        numberOfLuggage: luggage,
        pickupDateTime: `${pickupDate}T${pickupTime}`,
        advancePayment: parseFloat(advancePayment),
        tripType: tripType,
      };

      const result = await api.post('/bookings', bookingData);

      if (!result.success) {
        throw new Error(result.error || 'Failed to create booking');
      }

      toast.success('Booking confirmed! 🎉');

      if (result.whatsappLink) {
        window.open(result.whatsappLink, '_blank');
      }

      // Redirect to success page with booking ID
      const bookingId = result.data?._id || result.data?.bookingId;
      if (bookingId) {
        router.push(`/booking-success/${bookingId}`);
      } else {
        setTimeout(() => {
          router.push('/');
        }, 2000);
      }

    } catch (error) {
      console.error("Booking error:", error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-4 md:py-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4 flex items-center gap-2 text-sm md:text-base"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Results</span>
          <span className="sm:hidden">Back</span>
        </Button>

        <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Complete Your Booking</h2>

        <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">Booking Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                  {/* Trip Summary */}
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 md:p-4">
                    <h3 className="font-semibold mb-2 md:mb-3 text-sm md:text-base">Trip Summary</h3>
                    <div className="space-y-1.5 md:space-y-2 text-xs md:text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Vehicle:</span>
                        <span className="font-semibold">{carName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Distance:</span>
                        <span className="font-semibold">{distanceText}</span>
                      </div>
                      {durationText && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-semibold">{durationText}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('booking.tripType')}:</span>
                        <span className="font-semibold capitalize">
                          {tripType === 'oneWay' ? t('booking.oneWay') : t('booking.roundTrip')}
                        </span>
                      </div>
                      <div className="flex justify-between border-t pt-2 mt-2">
                        <span className="font-semibold">Total Fare:</span>
                        <span className="text-base md:text-xl font-bold text-primary">₹{price}</span>
                      </div>
                      <div className="flex justify-between bg-accent/10 -mx-3 md:-mx-4 -mb-3 md:-mb-4 mt-2 p-2 md:p-3 rounded-b-lg">
                        <span className="font-medium">Advance (10%):</span>
                        <span className="font-bold text-secondary-foreground">₹{advancePayment}</span>
                      </div>
                    </div>
                  </div>

                  {/* Route Info */}
                  <div className="bg-muted/50 border rounded-lg p-2 md:p-3 space-y-1 text-xs md:text-sm">
                    <p><strong>From:</strong> {pickup}</p>
                    <p><strong>To:</strong> {destination}</p>
                  </div>

                  {/* Personal Details */}
                  <div className="space-y-3 md:space-y-4">
                    <div>
                      <Label className="text-sm md:text-base">Full Name</Label>
                      <div className="relative mt-1">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-3 h-3 md:w-4 md:h-4" />
                        <Input
                          value={userName}
                          className="pl-9 md:pl-10 bg-muted text-sm md:text-base h-10 md:h-11"
                          disabled
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm md:text-base">Email Address</Label>
                      <div className="relative mt-1">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-3 h-3 md:w-4 md:h-4" />
                        <Input
                          value={userEmail}
                          className="pl-9 md:pl-10 bg-muted text-sm md:text-base h-10 md:h-11"
                          disabled
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm md:text-base">{t('booking.phoneNumber')}</Label>
                      <div className="relative mt-1">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-3 h-3 md:w-4 md:h-4" />
                        <Input
                          value={inputPhone}
                          onChange={(e) => setInputPhone(e.target.value)}
                          className="pl-9 md:pl-10 bg-background text-sm md:text-base h-10 md:h-11 border-input"
                          placeholder="Enter your phone number"
                          required
                          disabled={false}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div>
                        <Label htmlFor="pickupDate" className="text-sm md:text-base">Pickup Date *</Label>
                        <Input
                          id="pickupDate"
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="mt-1 text-sm md:text-base h-10 md:h-11"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="pickupTime" className="text-sm md:text-base">Pickup Time *</Label>
                        <Input
                          id="pickupTime"
                          type="time"
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="mt-1 text-sm md:text-base h-10 md:h-11"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div>
                        <Label htmlFor="passengers" className="text-sm md:text-base">Passengers</Label>
                        <Input
                          id="passengers"
                          type="number"
                          min="1"
                          max="10"
                          value={passengers}
                          onChange={(e) => setPassengers(parseInt(e.target.value))}
                          className="mt-1 text-sm md:text-base h-10 md:h-11"
                        />
                      </div>
                      <div>
                        <Label htmlFor="luggage" className="text-sm md:text-base">Luggage Count</Label>
                        <Input
                          id="luggage"
                          type="number"
                          min="0"
                          max="10"
                          value={luggage}
                          onChange={(e) => setLuggage(parseInt(e.target.value))}
                          className="mt-1 text-sm md:text-base h-10 md:h-11"
                        />
                      </div>
                    </div>

                    <div className="border-t pt-3 md:pt-4">
                      <div className="flex items-start space-x-2 md:space-x-3">
                        <Checkbox
                          id="terms"
                          checked={acceptedTerms}
                          onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                          required
                          className="mt-0.5"
                        />
                        <label htmlFor="terms" className="text-xs md:text-sm leading-relaxed cursor-pointer">
                          I accept the <span className="text-primary font-semibold">Terms and Conditions</span> and agree to all rules
                        </label>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-10 md:h-12 text-sm md:text-base"
                      disabled={isSubmitting || !acceptedTerms}
                    >
                      {isSubmitting ? 'Processing...' : `Confirm Booking`}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              {/* Payment Info */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg">Payment Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-muted-foreground">Base Fare:</span>
                      <span className="font-semibold">₹{price}</span>
                    </div>
                    <div className="flex justify-between text-xs md:text-sm border-t pt-2 md:pt-3">
                      <span className="text-muted-foreground">Advance (10%):</span>
                      <span className="font-bold text-secondary">₹{advancePayment}</span>
                    </div>
                    <div className="flex justify-between text-xs md:text-sm">
                      <span className="text-muted-foreground">Remaining:</span>
                      <span className="font-semibold">₹{(price - parseFloat(advancePayment)).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-2 md:p-3 space-y-1.5 md:space-y-2">
                    <p className="text-xs flex items-start gap-2 text-primary">
                      <Check className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0 mt-0.5" />
                      <span>Pay 10% advance to confirm</span>
                    </p>
                    <p className="text-xs flex items-start gap-2 text-primary">
                      <Check className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0 mt-0.5" />
                      <span>Remaining to driver</span>
                    </p>
                  </div>

                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-2 md:p-3">
                    <p className="text-xs font-semibold mb-1 md:mb-2">Exclusions:</p>
                    <ul className="text-xs text-muted-foreground space-y-0.5 md:space-y-1">
                      <li>• Toll charges extra</li>
                      <li>• Parking charges extra</li>
                      <li>• State taxes extra</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
              {/* Compact T&C */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Important Rules</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {TERMS_CONDITIONS.restrictions.slice(0, 3).map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-destructive mt-0.5">•</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingPage;