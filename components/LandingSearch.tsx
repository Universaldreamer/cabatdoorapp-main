"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { MapPin, Navigation, ArrowRight, Loader2, Car, Clock, DollarSign, Users, RotateCcw, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Autocomplete } from "@react-google-maps/api";
import { useGoogleMaps } from "@/provider/GoogleMapsProvider";
import { useSession } from "next-auth/react";
import AuthModal from "@/components/AuthModal";
import { useBookingStore } from "@/lib/store/useBookingStore";
import api from "@/lib/api";
import CarCard from "@/components/CarCard";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PriceDetail {
  carTypeId: string;
  carTypeName: string;
  capacity: number;
  totalPrice: number;
  pricePerKm: number;
  distance?: number;
  distanceText?: string;
  durationText?: string;
}

const LandingSearch = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const { isLoaded } = useGoogleMaps();
  const { data: session, status } = useSession();

  const {
    pickup, setPickup,
    destination, setDestination,
    tripType, setTripType,
    passengers, setPassengers,
    luggage, setLuggage,
    searchResults, setSearchResults,
    distanceInfo, setDistanceInfo,
    clearSearch
  } = useBookingStore();

  const [isSearching, setIsSearching] = useState(false);
  const [showResultsDialog, setShowResultsDialog] = useState(false);

  // Open dialog automatically when search results arrive
  useEffect(() => {
    if (searchResults.length > 0 && !isSearching) {
      setShowResultsDialog(true);
    }
  }, [searchResults, isSearching]);

  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [pendingBooking, setPendingBooking] = useState<PriceDetail | null>(null);

  const pickupAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const destinationAutocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const pickupCoords = useRef<{ lat: number; lng: number } | null>(null);
  const destinationCoords = useRef<{ lat: number; lng: number } | null>(null);

  const handlePickupChange = () => {
    const place = pickupAutocompleteRef.current?.getPlace();
    if (place?.formatted_address && place?.geometry?.location) {
      setPickup(place.formatted_address);
      pickupCoords.current = { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() };
    }
  };

  const handleDestinationChange = () => {
    const place = destinationAutocompleteRef.current?.getPlace();
    if (place?.formatted_address && place?.geometry?.location) {
      setDestination(place.formatted_address);
      destinationCoords.current = { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() };
    }
  };

  const handleReset = () => {
    clearSearch();
    pickupCoords.current = null;
    destinationCoords.current = null;
    setShowResultsDialog(false);
    toast.success("Search cleared");
  };

  const handleSearch = async () => {
    if (!pickup.trim() || !destination.trim()) {
      toast.error("Please enter both pickup and destination locations");
      return;
    }

    setSearchResults([]);
    setIsSearching(true);

    let pCoords = pickupCoords.current;
    let dCoords = destinationCoords.current;

    try {
        if (!pCoords || !dCoords) {
            const geocoder = new google.maps.Geocoder();
            const geocode = (address: string): Promise<{lat: number, lng: number}> => {
                return new Promise((resolve, reject) => {
                    geocoder.geocode({ address }, (results, status) => {
                        if (status === 'OK' && results?.[0]?.geometry?.location) {
                            resolve({
                                lat: results[0].geometry.location.lat(),
                                lng: results[0].geometry.location.lng()
                            });
                        } else reject(new Error(`Geocoding failed: ${status}`));
                    });
                });
            };
            if (!pCoords) pCoords = await geocode(pickup);
            if (!dCoords) dCoords = await geocode(destination);
        }
    } catch (geoError: any) {
        toast.error("Could not find coordinates. Please refine your search.");
        setIsSearching(false);
        return;
    }

    try {
      const response = await api.post('/calculate-price', {
        pickupLocation: { address: pickup, lat: pCoords?.lat || 0, lng: pCoords?.lng || 0 },
        destinationLocation: { address: destination, lat: dCoords?.lat || 0, lng: dCoords?.lng || 0 },
        tripType,
      });

      if (response.success) {
        setSearchResults(response.data.prices);
        setDistanceInfo({ distance: response.data.distanceText, duration: response.data.durationText });
        toast.success("Search completed successfully!");
      } else {
        toast.error(response.error || 'Failed to fetch prices');
      }
    } catch (error: any) {
      toast.error(error.error || error.message || 'Failed to load prices.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleBookNow = (car: PriceDetail) => {
    if (status !== 'authenticated') {
      setPendingBooking(car);
      setShowAuthDialog(true);
      return;
    }
    proceedToBooking(car);
  };

  const proceedToBooking = (car: PriceDetail) => {
    const params = new URLSearchParams({
      pickup, pickupLat: pickupCoords.current?.lat.toString() || '', pickupLng: pickupCoords.current?.lng.toString() || '',
      destination, destLat: destinationCoords.current?.lat.toString() || '', destLng: destinationCoords.current?.lng.toString() || '',
      tripType, passengers: passengers.toString(), luggage: luggage.toString(),
      carId: car.carTypeId, carName: car.carTypeName, price: car.totalPrice.toString(),
      pricePerKm: car.pricePerKm.toString(), distance: car.distance?.toString() || '0',
      distanceText: car.distanceText || distanceInfo?.distance || '', durationText: car.durationText || distanceInfo?.duration || '',
      capacity: car.capacity?.toString() || '4',
    });
    setShowResultsDialog(false);
    router.push(`/booking?${params.toString()}`);
  };

  const handleAuthSuccess = async () => {
    setShowAuthDialog(false);
    if (pendingBooking) {
      proceedToBooking(pendingBooking);
      setPendingBooking(null);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Modern Compact Search Card */}
      <Card className="border-none bg-background/60 backdrop-blur-3xl shadow-2xl rounded-[2.5rem] overflow-hidden">
        <CardHeader className="pb-4 pt-6 px-6 md:px-8 border-b border-border/40">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-xl font-black tracking-tighter text-foreground">
                {t('search.findRide') || 'Find Your Ride'}
              </h3>
              <p className="text-[0.625rem] capitalize tracking-widest font-black text-primary/60">Premium Fleet • Verified Pilots</p>
            </div>
            {(pickup || destination || searchResults.length > 0) && (
              <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={handleReset}
                  className="rounded-full w-8 h-8 hover:bg-destructive/10 hover:text-destructive group transition-colors"
                  title="Clear Search"
              >
                  <RotateCcw className="w-4 h-4 transition-transform group-hover:-rotate-90" />
              </Button>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-6 md:p-8 space-y-6">
          {/* Location Grid Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[0.625rem] font-black capitalize tracking-widest opacity-60 ml-2">Pickup Location</Label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-4 h-4 z-10" />
                {isLoaded ? (
                  <Autocomplete
                    onLoad={(a) => { pickupAutocompleteRef.current = a; a.setFields(['formatted_address', 'geometry', 'name']); }}
                    onPlaceChanged={handlePickupChange}
                  >
                    <Input
                      placeholder={t('search.enterPickup') || 'Where from?'}
                      className="pl-12 h-14 bg-muted/30 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-primary/20 text-sm font-bold shadow-inner"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                    />
                  </Autocomplete>
                ) : <div className="h-14 w-full animate-pulse bg-muted rounded-2xl" />}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[0.625rem] font-black capitalize tracking-widest opacity-60 ml-2">Destination</Label>
              <div className="relative">
                <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary w-4 h-4 z-10" />
                {isLoaded ? (
                  <Autocomplete
                    onLoad={(a) => { destinationAutocompleteRef.current = a; a.setFields(['formatted_address', 'geometry', 'name']); }}
                    onPlaceChanged={handleDestinationChange}
                  >
                    <Input
                      placeholder={t('search.enterDestination') || 'Where to?'}
                      className="pl-12 h-14 bg-muted/30 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-primary/20 text-sm font-bold shadow-inner"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </Autocomplete>
                ) : <div className="h-14 w-full animate-pulse bg-muted rounded-2xl" />}
              </div>
            </div>
          </div>

          {/* Bottom Controls Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-[0.625rem] font-black capitalize tracking-widest opacity-60 ml-2">Trip Type</Label>
              <div className="flex p-1.5 bg-muted/30 rounded-2xl shadow-inner h-14">
                <button
                  onClick={() => setTripType('oneWay')}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-xl text-[0.625rem] font-black transition-all duration-300 ${
                    tripType === 'oneWay' 
                      ? 'bg-background text-primary shadow-sm scale-95' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                   <ArrowRight className="w-3 h-3" />
                   ONE WAY
                </button>
                <button
                  onClick={() => setTripType('roundTrip')}
                  className={`flex-1 flex items-center justify-center gap-2 rounded-xl text-[0.625rem] font-black transition-all duration-300 ${
                    tripType === 'roundTrip' 
                      ? 'bg-background text-secondary shadow-sm scale-95' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                   <RotateCcw className="w-3 h-3" />
                   ROUND TRIP
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[0.625rem] font-black capitalize tracking-widest opacity-60 ml-2">Passengers</Label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 z-10" />
                <Input
                  type="number" min="1" max="10" value={passengers}
                  onChange={(e) => setPassengers(parseInt(e.target.value))}
                  className="pl-12 h-14 bg-muted/30 border-none rounded-2xl text-sm font-black shadow-inner"
                />
              </div>
            </div>

            <div className="col-span-2 md:col-span-1 flex items-end">
              <Button
                onClick={handleSearch}
                disabled={isSearching || !isLoaded}
                className="w-full h-14 rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 font-black capitalize tracking-widest text-xs group transition-all active:scale-95"
              >
                {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <span className="flex items-center gap-2">
                    {t('search.searchCabs') || 'Search Cabs'}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <AuthModal open={showAuthDialog} onOpenChange={setShowAuthDialog} onAuthSuccess={handleAuthSuccess} />

      {/* Available Vehicles Dialog */}
      <Dialog open={showResultsDialog} onOpenChange={setShowResultsDialog}>
        <DialogContent className="max-w-xl p-0 gap-0 border-none shadow-2xl bg-transparent">
          <div className="bg-background/95 backdrop-blur-2xl rounded-[2.5rem] overflow-hidden border border-border/40 shadow-2xl">
            <DialogHeader className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border/40 px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-2xl font-black tracking-tight text-foreground">
                    {t('search.availableVehicles') || 'Available Vehicles'}
                  </DialogTitle>
                  {distanceInfo && (
                    <p className="text-[0.625rem] text-muted-foreground mt-1 font-black uppercase tracking-widest opacity-60">
                      {distanceInfo.distance} • {distanceInfo.duration}
                    </p>
                  )}
                </div>
                {distanceInfo && (
                  <Badge variant="outline" className="px-4 py-2 rounded-full border-primary/20 bg-primary/5 text-primary text-[0.625rem] font-black capitalize shadow-sm">
                    {searchResults.length} {searchResults.length === 1 ? 'vehicle' : 'vehicles'}
                  </Badge>
                )}
              </div>
            </DialogHeader>
            
            <ScrollArea className="h-[60vh] md:h-[31.25rem]">
              <div className="p-8 space-y-4">
                {/* Loading State inside dialog */}
                {isSearching && (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-4 bg-card/40 border border-border/50 rounded-[2rem] space-y-4 animate-pulse">
                        <div className="flex gap-4">
                          <div className="w-24 h-20 bg-muted rounded-xl" />
                          <div className="flex-1 space-y-3 pt-2">
                             <div className="h-4 w-1/3 bg-muted rounded-lg" />
                             <div className="h-3 w-2/3 bg-muted rounded-lg" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Vehicle Cards */}
                {searchResults.length > 0 && !isSearching && (
                  <div className="grid gap-4 pb-4">
                    {searchResults.map((car, index) => (
                      <CarCard 
                        key={car.carTypeId} 
                        car={{ ...car, _id: car.carTypeId, name: car.carTypeName }} 
                        onBookNow={() => handleBookNow(car)} 
                        tripType={tripType}
                      />
                    ))}
                  </div>
                )}

                {searchResults.length === 0 && !isSearching && (
                  <div className="text-center py-20 space-y-4">
                     <Car className="w-12 h-12 text-muted-foreground/20 mx-auto" />
                     <p className="text-sm font-bold text-muted-foreground">No vehicles found for this route.</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LandingSearch;
