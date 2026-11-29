"use client"

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { MapPin, Navigation } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Autocomplete } from "@react-google-maps/api";
import { useGoogleMaps } from "@/provider/GoogleMapsProvider";
import { useSession } from "next-auth/react";

const BookingForm = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { isLoaded } = useGoogleMaps();
  const { data: session, status } = useSession();

  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [tripType, setTripType] = useState("oneWay");
  const [isSearching, setIsSearching] = useState(false);

  // Get phone from authenticated user
  const userPhone = (session?.user as any)?.phone || "";

  // Check authentication
  useEffect(() => {
    if (status === 'unauthenticated') {
      toast.error("Please login to book a cab");
      router.push('/auth');
      return;
    }
  }, [status, router]);
  
  const pickupAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const destinationAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const pickupCoords = useRef<{ lat: number; lng: number } | null>(null);
  const destinationCoords = useRef<{ lat: number; lng: number } | null>(null);

  const handlePickupChange = () => {
    const place = pickupAutocompleteRef.current?.getPlace();
    if (place?.formatted_address && place?.geometry?.location) {
      setPickup(place.formatted_address);
      pickupCoords.current = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };
      console.log('📍 Pickup location set:', pickupCoords.current);
    }
  };

  const handleDestinationChange = () => {
    const place = destinationAutocompleteRef.current?.getPlace();
    if (place?.formatted_address && place?.geometry?.location) {
      setDestination(place.formatted_address);
      destinationCoords.current = {
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      };
      console.log('📍 Destination location set:', destinationCoords.current);
    }
  };

  const handleSearch = async () => {
    // Validation
    if (!pickup || !destination) {
      toast.error("Please enter both pickup and destination locations");
      return;
    }

    if (!userPhone) {
      toast.error("Your phone number is not set. Please update your profile.");
      return;
    }

    if (userPhone.length < 10) {
      toast.error("Invalid phone number in your profile.");
      return;
    }

    if (!isLoaded) {
      toast.error("Maps service is still loading. Please wait a moment.");
      return;
    }

    // Check if we have coordinates from autocomplete
    if (!pickupCoords.current || !destinationCoords.current) {
      toast.error("Please select locations from the dropdown suggestions");
      return;
    }

    setIsSearching(true);

    try {
      // Create URL params for results page
      const params = new URLSearchParams({
        pickup: pickup,
        pickupLat: pickupCoords.current.lat.toString(),
        pickupLng: pickupCoords.current.lng.toString(),
        destination: destination,
        destLat: destinationCoords.current.lat.toString(),
        destLng: destinationCoords.current.lng.toString(),
        mobile: userPhone,
        tripType: tripType,
      });

      // Navigate to results page
      router.push(`/results?${params.toString()}`);
      
    } catch (error) {
      console.error("Navigation error:", error);
      toast.error("Failed to proceed. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section className="py-8 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8">
              {t('booking.title')}
            </h2>
            
            <div className="space-y-4 md:space-y-6">
              {/* Pickup Location */}
              <div className="space-y-2">
                <Label htmlFor="pickup" className="text-sm md:text-base font-semibold">
                  {t('booking.pickup')}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary w-4 h-4 md:w-5 md:h-5 z-10" />
                  {isLoaded ? (
                    <Autocomplete
                      onLoad={(autocomplete) => (pickupAutocompleteRef.current = autocomplete)}
                      onPlaceChanged={handlePickupChange}
                    >
                      <Input
                        id="pickup"
                        placeholder={t('booking.pickup')}
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        className="pl-10 md:pl-12 h-11 md:h-12 text-sm md:text-base"
                      />
                    </Autocomplete>
                  ) : (
                    <Input
                      id="pickup"
                      placeholder="Loading maps..."
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      className="pl-10 md:pl-12 h-11 md:h-12 text-sm md:text-base"
                      disabled
                    />
                  )}
                </div>
              </div>

              {/* Destination */}
              <div className="space-y-2">
                <Label htmlFor="destination" className="text-sm md:text-base font-semibold">
                  {t('booking.destination')}
                </Label>
                <div className="relative">
                  <Navigation className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary w-4 h-4 md:w-5 md:h-5 z-10" />
                  {isLoaded ? (
                    <Autocomplete
                      onLoad={(autocomplete) => (destinationAutocompleteRef.current = autocomplete)}
                      onPlaceChanged={handleDestinationChange}
                    >
                      <Input
                        id="destination"
                        placeholder={t('booking.destination')}
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="pl-10 md:pl-12 h-11 md:h-12 text-sm md:text-base"
                      />
                    </Autocomplete>
                  ) : (
                    <Input
                      id="destination"
                      placeholder="Loading maps..."
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="pl-10 md:pl-12 h-11 md:h-12 text-sm md:text-base"
                      disabled
                    />
                  )}
                </div>
              </div>

              {/* User Info Display */}
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Booking as: <span className="font-semibold text-foreground">{session?.user?.name}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Phone: <span className="font-semibold text-foreground">{userPhone}</span>
                </p>
              </div>

              {/* Trip Type - One Way / Round Trip */}
              <div className="space-y-2">
                <Label className="text-sm md:text-base font-semibold">
                  {t('booking.tripType')}
                </Label>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <button
                    type="button"
                    onClick={() => setTripType('oneWay')}
                    className={`relative py-2.5 md:py-3 px-3 md:px-4 rounded-lg border-2 transition-all font-semibold text-sm md:text-base ${
                      tripType === 'oneWay'
                        ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                        : 'bg-background text-foreground border-input hover:border-primary/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{t('booking.oneWay')}</span>
                      {tripType === 'oneWay' && (
                        <div className="w-2 h-2 bg-primary-foreground rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripType('roundTrip')}
                    className={`relative py-2.5 md:py-3 px-3 md:px-4 rounded-lg border-2 transition-all font-semibold text-sm md:text-base ${
                      tripType === 'roundTrip'
                        ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                        : 'bg-background text-foreground border-input hover:border-primary/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{t('booking.roundTrip')}</span>
                      <span className="text-xs bg-accent/20 px-1.5 py-0.5 rounded">{t('booking.save15Percent')}</span>
                      {tripType === 'roundTrip' && (
                        <div className="w-2 h-2 bg-primary-foreground rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </button>
                </div>

                {/* Round Trip Benefits */}
                {tripType === 'roundTrip' && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 animate-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-2 text-sm text-primary font-medium mb-2">
                      <span className="text-lg">💰</span>
                      <span>{t('booking.roundTripBenefits')}</span>
                    </div>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• {t('booking.roundTripDiscount')}</li>
                      <li>• {t('booking.sameDriver')}</li>
                      <li>• {t('booking.flexibleReturn')}</li>
                      <li>• {t('booking.prioritySupport')}</li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Search Button */}
              <Button
                onClick={handleSearch}
                disabled={isSearching || !isLoaded}
                className="w-full h-11 md:h-12 text-sm md:text-base font-semibold"
                size="lg"
              >
                {isSearching ? 'Searching...' : t('common.searchFare')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;