"use client"

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navigation } from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Advertisement } from "@/components/Advertisement";
import CarCard from '@/components/CarCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, MapPin, ArrowLeft, Check, Edit2, Phone, X } from 'lucide-react';
import { Autocomplete } from "@react-google-maps/api";
import { useGoogleMaps } from "@/provider/GoogleMapsProvider";
import { PriceDetail } from '@/types';
import api from '@/lib/api';
import { useTranslation } from 'react-i18next';
import { useSession } from 'next-auth/react';
import AuthModal from '@/components/AuthModal';

const TERMS_CONDITIONS = {
  title: "Terms and Conditions / Rules and Regulations",
  restrictions: [
    "🔴 Schedule your ride 1.5 hours before pickup from Patna.",
    "🔴 For other pickup locations, schedule at least 3 hours before.",
    "🔴 Toll tax, parking charges, state fees are excluded.",
    "🔴 10% advance payment is compulsory for ride confirmation.",
    "🔴 You may need to wait up to 30 minutes during fuel/CNG refilling."
  ],
  inclusions: [
    "🟢 24×7 dedicated ride captain support",
    "🟢 Verified Drivers",
    "🟢 100% on-time pickup guarantee",
    "🟢 If you miss your flight due to delayed pickup, we refund 100% of ticket price (conditions apply)"
  ]
};

const ResultsPage = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLoaded } = useGoogleMaps();
  const { data: session, status } = useSession();

  // Auth modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingBookingData, setPendingBookingData] = useState<PriceDetail | null>(null);

  const [vehicles, setVehicles] = useState<PriceDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [distanceInfo, setDistanceInfo] = useState<{
    distance: string;
    duration: string;
  } | null>(null);

  // Edit Mode State
  const [isEditMode, setIsEditMode] = useState(false);
  const [editPickup, setEditPickup] = useState('');
  const [editDestination, setEditDestination] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const pickupAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const destinationAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [editPickupCoords, setEditPickupCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [editDestinationCoords, setEditDestinationCoords] = useState<{ lat: number; lng: number } | null>(null);

  // Location state
  const [pickup, setPickup] = useState(searchParams.get('pickup') || '');
  const [pickupLat, setPickupLat] = useState(parseFloat(searchParams.get('pickupLat') || '0'));
  const [pickupLng, setPickupLng] = useState(parseFloat(searchParams.get('pickupLng') || '0'));
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [destLat, setDestLat] = useState(parseFloat(searchParams.get('destLat') || '0'));
  const [destLng, setDestLng] = useState(parseFloat(searchParams.get('destLng') || '0'));
  const mobile = searchParams.get('mobile') || '';
  const tripType = searchParams.get('tripType') || 'oneWay';

  // Initial load from URL params
  useEffect(() => {
    if (pickup && destination && pickupLat && destLat) {
      fetchPrices();
    } else {
      toast.error('Missing trip information. Redirecting to home...');
      setTimeout(() => router.push('/'), 2000);
    }
  }, []);

  const fetchPrices = async () => {
    setLoading(true);
    try {
      console.log('📡 Fetching prices for:', { pickup, destination, pickupLat, pickupLng, destLat, destLng });

      const response = await api.post('/calculate-price', {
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
      });

      if (response.success) {
        setVehicles(response.data.prices);
        setDistanceInfo({
          distance: response.data.distanceText,
          duration: response.data.durationText,
        });
        if (isEditMode) {
          toast.success('Prices updated successfully!');
        }
      } else {
        toast.error(response.error || 'Failed to fetch prices');
        setVehicles([]);
      }
    } catch (error: any) {
      console.error('Error fetching prices:', error);
      toast.error('Failed to load prices. Please try again.');
      setVehicles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = () => {
    setEditPickup(pickup);
    setEditDestination(destination);
    setEditPickupCoords({ lat: pickupLat, lng: pickupLng });
    setEditDestinationCoords({ lat: destLat, lng: destLng });
    setIsEditMode(true);
  };

  const handleCancelEdit = () => {
    setEditPickup(pickup);
    setEditDestination(destination);
    setEditPickupCoords({ lat: pickupLat, lng: pickupLng });
    setEditDestinationCoords({ lat: destLat, lng: destLng });
    setIsEditMode(false);
  };

  const handlePickupLoad = (autocomplete: google.maps.places.Autocomplete) => {
    pickupAutocompleteRef.current = autocomplete;
    autocomplete.setFields(['formatted_address', 'geometry', 'name']);
  };

  const handleDestinationLoad = (autocomplete: google.maps.places.Autocomplete) => {
    destinationAutocompleteRef.current = autocomplete;
    autocomplete.setFields(['formatted_address', 'geometry', 'name']);
  };

  const handlePickupPlaceChanged = () => {
    if (pickupAutocompleteRef.current) {
      const place = pickupAutocompleteRef.current.getPlace();

      if (place.geometry && place.geometry.location) {
        const newCoords = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };

        setEditPickup(place.formatted_address || place.name || '');
        setEditPickupCoords(newCoords);
        console.log('📍 Pickup selected:', place.formatted_address, newCoords);
      } else {
        console.warn('No geometry found for pickup place');
        setEditPickupCoords(null);
      }
    }
  };

  const handleDestinationPlaceChanged = () => {
    if (destinationAutocompleteRef.current) {
      const place = destinationAutocompleteRef.current.getPlace();

      if (place.geometry && place.geometry.location) {
        const newCoords = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        };

        setEditDestination(place.formatted_address || place.name || '');
        setEditDestinationCoords(newCoords);
        console.log('📍 Destination selected:', place.formatted_address, newCoords);
      } else {
        console.warn('No geometry found for destination place');
        setEditDestinationCoords(null);
      }
    }
  };

  const handlePickupInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditPickup(e.target.value);
  };

  const handleDestinationInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditDestination(e.target.value);
  };

  const handleUpdateLocations = async () => {
    if (!editPickup.trim() || !editDestination.trim()) {
      toast.error('Please enter both locations');
      return;
    }

    if (!editPickupCoords || !editDestinationCoords) {
      toast.error('Please select both locations from the dropdown suggestions');
      return;
    }

    setIsUpdating(true);

    try {
      // Update local state
      setPickup(editPickup);
      setDestination(editDestination);
      setPickupLat(editPickupCoords.lat);
      setPickupLng(editPickupCoords.lng);
      setDestLat(editDestinationCoords.lat);
      setDestLng(editDestinationCoords.lng);

      // Create new URL params
      const params = new URLSearchParams({
        pickup: editPickup,
        pickupLat: editPickupCoords.lat.toString(),
        pickupLng: editPickupCoords.lng.toString(),
        destination: editDestination,
        destLat: editDestinationCoords.lat.toString(),
        destLng: editDestinationCoords.lng.toString(),
        mobile,
        tripType,
      });

      // Update URL without page reload
      const newUrl = `/results?${params.toString()}`;
      window.history.replaceState({ path: newUrl }, '', newUrl);

      console.log('🔄 Updated locations:', {
        pickup: editPickup,
        pickupCoords: editPickupCoords,
        destination: editDestination,
        destCoords: editDestinationCoords
      });

      toast.success('Locations updated! Recalculating prices...');

      // Fetch new prices
      setLoading(true);
      const response = await api.post('/calculate-price', {
        pickupLocation: {
          address: editPickup,
          lat: editPickupCoords.lat,
          lng: editPickupCoords.lng,
        },
        destinationLocation: {
          address: editDestination,
          lat: editDestinationCoords.lat,
          lng: editDestinationCoords.lng,
        },
      });

      if (response.success) {
        setVehicles(response.data.prices);
        setDistanceInfo({
          distance: response.data.distanceText,
          duration: response.data.durationText,
        });
        toast.success('Prices recalculated successfully!');
        setIsEditMode(false);
      } else {
        toast.error(response.error || 'Failed to fetch prices');
        setVehicles([]);
      }

    } catch (error) {
      console.error('Error updating locations:', error);
      toast.error('Failed to update locations');
    } finally {
      setIsUpdating(false);
      setLoading(false);
    }
  };

  const handleBookNow = (car: PriceDetail) => {
    // Check if user is authenticated using NextAuth
    const isAuthenticated = status === 'authenticated';

    if (!isAuthenticated) {
      // Store booking data and show auth modal
      toast.info('Please login to continue booking');
      setPendingBookingData(car);

      // Store in sessionStorage as well for persistence
      const bookingData = {
        pickup,
        pickupLat,
        pickupLng,
        destination,
        destLat,
        destLng,
        mobile,
        tripType,
        carId: car.carTypeId,
        carName: car.carTypeName,
        price: car.totalPrice,
        pricePerKm: car.pricePerKm,
        distance: car.distance || 0,
        distanceText: car.distanceText || distanceInfo?.distance || '',
        durationText: car.durationText || distanceInfo?.duration || '',
        capacity: car.capacity || 4,
      };
      sessionStorage.setItem('pendingBookingData', JSON.stringify(bookingData));

      setAuthModalOpen(true);
      return;
    }

    // User is authenticated, proceed to booking
    proceedToBooking(car);
  };

  const proceedToBooking = (car: PriceDetail) => {
    const params = new URLSearchParams({
      pickup,
      pickupLat: pickupLat.toString(),
      pickupLng: pickupLng.toString(),
      destination,
      destLat: destLat.toString(),
      destLng: destLng.toString(),
      mobile,
      tripType,
      carId: car.carTypeId,
      carName: car.carTypeName,
      price: car.totalPrice.toString(),
      pricePerKm: car.pricePerKm.toString(),
      distance: car.distance?.toString() || '0',
      distanceText: car.distanceText || distanceInfo?.distance || '',
      durationText: car.durationText || distanceInfo?.duration || '',
      capacity: car.capacity?.toString() || '4',
    });

    router.push(`/booking?${params.toString()}`);
  };

  const handleAuthSuccess = () => {
    // After successful authentication, proceed with booking
    toast.success('Login successful! Proceeding to booking...');

    // Retrieve pending booking data
    const storedData = sessionStorage.getItem('pendingBookingData');
    if (storedData) {
      const bookingData = JSON.parse(storedData);
      sessionStorage.removeItem('pendingBookingData');

      // Reconstruct car object
      const car: PriceDetail = {
        carTypeId: bookingData.carId,
        carTypeName: bookingData.carName,
        totalPrice: bookingData.price,
        pricePerKm: bookingData.pricePerKm,
        distance: bookingData.distance,
        distanceText: bookingData.distanceText,
        durationText: bookingData.durationText,
        capacity: bookingData.capacity,
        estimatedDuration: bookingData.durationText || '',
        description: '',
        image: '',
      };

      proceedToBooking(car);
    } else if (pendingBookingData) {
      proceedToBooking(pendingBookingData);
    }

    setAuthModalOpen(false);
    setPendingBookingData(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Google Places Autocomplete Z-Index Fix */}
      <style jsx global>{`
        .pac-container {
          z-index: 9999 !important;
        }
      `}</style>

      <div className="container mx-auto px-4 py-4 md:py-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.push('/')}
          className="mb-4 flex items-center gap-2 text-sm md:text-base"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Search</span>
          <span className="sm:hidden">Back</span>
        </Button>

        <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Available Vehicles</h1>

        <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
          {/* Main Content - Car Cards */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {/* Trip Details Card with Inline Edit */}
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <CardTitle className="text-lg md:text-xl">Trip Details</CardTitle>
                  {!isEditMode ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleEditClick}
                      className="flex items-center gap-2 text-xs md:text-sm h-8 md:h-9"
                    >
                      <Edit2 className="w-3 h-3 md:w-4 md:h-4" />
                      <span>Edit Locations</span>
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancelEdit}
                        className="flex items-center gap-2 text-xs md:text-sm h-8 md:h-9"
                        disabled={isUpdating}
                      >
                        <X className="w-3 h-3 md:w-4 md:h-4" />
                        <span>Cancel</span>
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleUpdateLocations}
                        className="flex items-center gap-2 text-xs md:text-sm h-8 md:h-9"
                        disabled={isUpdating || !editPickupCoords || !editDestinationCoords}
                      >
                        {isUpdating ? (
                          <>
                            <Loader2 className="w-3 h-3 md:w-4 md:h-4 animate-spin" />
                            <span>Updating...</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-3 h-3 md:w-4 md:h-4" />
                            <span>Update</span>
                          </>
                        )}
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 md:space-y-4">
                  {/* Pickup - View/Edit Mode */}
                  {!isEditMode ? (
                    <div className="flex items-start gap-2 md:gap-3 p-2 md:p-3 bg-green-50 rounded-lg">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs md:text-sm text-green-700 font-medium mb-1">Pickup Location</p>
                        <p className="font-semibold text-sm md:text-base text-green-900 break-words">{pickup}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Label className="text-xs md:text-sm font-semibold flex items-center gap-2 text-green-700">
                        <MapPin className="w-4 h-4" />
                        Pickup Location
                      </Label>
                      {isLoaded ? (
                        <Autocomplete
                          onLoad={handlePickupLoad}
                          onPlaceChanged={handlePickupPlaceChanged}
                          options={{
                            componentRestrictions: { country: 'in' },
                            fields: ['formatted_address', 'geometry', 'name']
                          }}
                        >
                          <Input
                            value={editPickup}
                            onChange={handlePickupInputChange}
                            placeholder="Search and select pickup location"
                            className="text-sm md:text-base h-10 md:h-11"
                            autoComplete="off"
                          />
                        </Autocomplete>
                      ) : (
                        <Input value={editPickup} disabled placeholder="Loading maps..." className="h-10 md:h-11" />
                      )}
                    </div>
                  )}

                  {/* Destination - View/Edit Mode */}
                  {!isEditMode ? (
                    <div className="flex items-start gap-2 md:gap-3 p-2 md:p-3 bg-red-50 rounded-lg">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs md:text-sm text-red-700 font-medium mb-1">Destination</p>
                        <p className="font-semibold text-sm md:text-base text-red-900 break-words">{destination}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Label className="text-xs md:text-sm font-semibold flex items-center gap-2 text-red-700">
                        <MapPin className="w-4 h-4" />
                        Destination
                      </Label>
                      {isLoaded ? (
                        <Autocomplete
                          onLoad={handleDestinationLoad}
                          onPlaceChanged={handleDestinationPlaceChanged}
                          options={{
                            componentRestrictions: { country: 'in' },
                            fields: ['formatted_address', 'geometry', 'name']
                          }}
                        >
                          <Input
                            value={editDestination}
                            onChange={handleDestinationInputChange}
                            placeholder="Search and select destination"
                            className="text-sm md:text-base h-10 md:h-11"
                            autoComplete="off"
                          />
                        </Autocomplete>
                      ) : (
                        <Input value={editDestination} disabled placeholder="Loading maps..." className="h-10 md:h-11" />
                      )}
                    </div>
                  )}

                  {/* Edit Mode Helper Text */}
                  {isEditMode && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-xs text-yellow-800">
                        💡 Type to search and select locations from dropdown. Click Update when done.
                      </p>
                    </div>
                  )}

                  {/* Trip Info Grid */}
                  {distanceInfo && !isEditMode && (
                    <div className="grid grid-cols-2 gap-3 md:gap-4 pt-3 border-t">
                      <div className="bg-blue-50 p-2 md:p-3 rounded-lg">
                        <p className="text-xs md:text-sm text-blue-700 mb-1">Distance</p>
                        <p className="font-bold text-sm md:text-base text-blue-900">{distanceInfo.distance}</p>
                      </div>
                      <div className="bg-blue-50 p-2 md:p-3 rounded-lg">
                        <p className="text-xs md:text-sm text-blue-700 mb-1">Duration</p>
                        <p className="font-bold text-sm md:text-base text-blue-900">{distanceInfo.duration}</p>
                      </div>
                    </div>
                  )}

                  {/* Additional Info */}
                  {!isEditMode && (
                    <div className="flex flex-wrap items-center gap-4 pt-2 border-t text-xs md:text-sm">
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
                        <span className="font-semibold">{mobile}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">{t('booking.tripType')}:</span>
                        <span className="font-semibold capitalize">
                          {tripType === 'oneWay' ? t('booking.oneWay') : t('booking.roundTrip')}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Loading State */}
            {loading && (
              <Card>
                <CardContent className="py-12">
                  <div className="flex flex-col items-center justify-center">
                    <Loader2 className="h-8 w-8 md:h-12 md:w-12 animate-spin text-primary mb-4" />
                    <p className="text-sm md:text-base text-muted-foreground">Loading available vehicles...</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Car Cards */}
            {!loading && vehicles.length > 0 && (
              <div className="space-y-4 md:space-y-6">
                {vehicles.map((car, index) => (
                  <div
                    key={car.carTypeId}
                    className="animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CarCard car={car} onBookNow={handleBookNow} tripType={tripType} />
                  </div>
                ))}
              </div>
            )}

            {/* Empty State */}
            {!loading && vehicles.length === 0 && (
              <Card>
                <CardContent className="py-8 md:py-12 text-center">
                  <p className="text-sm md:text-base text-muted-foreground mb-4">
                    No vehicles available for this route
                  </p>
                  <Button onClick={handleEditClick} size="sm" variant="outline" className="mr-2">
                    Edit Locations
                  </Button>
                  <Button onClick={() => router.push('/')} size="sm">
                    New Search
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Terms & Conditions */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              {/* Terms & Conditions Card */}
              <Card className="border-2">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base md:text-lg flex items-center gap-2">
                    <span className="text-lg md:text-xl">📋</span>
                    <span className="text-sm md:text-base">Terms & Conditions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  {/* Important Rules */}
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2 md:mb-3 text-xs md:text-sm">
                      Important Rules
                    </h4>
                    <ul className="space-y-1.5 md:space-y-2">
                      {TERMS_CONDITIONS.restrictions.map((rule, idx) => (
                        <li key={idx} className="text-xs leading-relaxed text-gray-700">
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t"></div>

                  {/* Inclusions */}
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2 md:mb-3 text-xs md:text-sm">
                      What's Included
                    </h4>
                    <ul className="space-y-1.5 md:space-y-2">
                      {TERMS_CONDITIONS.inclusions.map((inclusion, idx) => (
                        <li key={idx} className="text-xs leading-relaxed text-gray-700">
                          {inclusion}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 md:mt-4 p-2 md:p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-xs text-gray-600 text-center font-medium">
                      ⚠️ By booking, you agree to all T&C
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Why Choose Us - Hidden on mobile */}
              <Card className="hidden lg:block">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Why Choose Us?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Transparent Pricing</p>
                      <p className="text-muted-foreground text-xs">No hidden charges</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">24/7 Service</p>
                      <p className="text-muted-foreground text-xs">Book anytime</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Instant Confirmation</p>
                      <p className="text-muted-foreground text-xs">Via WhatsApp</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        onAuthSuccess={handleAuthSuccess}
      />

      <Footer />
    </div>
  );
};

export default ResultsPage;