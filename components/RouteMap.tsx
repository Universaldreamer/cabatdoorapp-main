"use client"

import { useState, useEffect, useCallback } from "react";
import { GoogleMap, DirectionsRenderer } from "@react-google-maps/api";
import { useGoogleMaps } from "@/provider/GoogleMapsProvider";

interface RouteMapProps {
  pickup: string;
  destination: string;
}

const RouteMap = ({ pickup, destination }: RouteMapProps) => {
  const { isLoaded, loadError } = useGoogleMaps();
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [mapCenter, setMapCenter] = useState({ lat: 19.076, lng: 72.8777 }); // Default to Mumbai
  const [duration, setDuration] = useState<string>("");
  const [distance, setDistance] = useState<string>("");

  const calculateRoute = useCallback(async () => {
    if (!pickup || !destination || !isLoaded) return;

    try {
      const directionsService = new google.maps.DirectionsService();
      
      const results = await directionsService.route({
        origin: pickup,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
      });

      setDirections(results);
      
      if (results.routes[0]?.legs[0]) {
        const leg = results.routes[0].legs[0];
        setDistance(leg.distance?.text || "");
        setDuration(leg.duration?.text || "");
        
        // Center map on route
        if (leg.start_location) {
          setMapCenter({
            lat: leg.start_location.lat(),
            lng: leg.start_location.lng(),
          });
        }
      }
    } catch (error) {
      console.error("Error calculating route:", error);
      setDirections(null);
    }
  }, [pickup, destination, isLoaded]);

  useEffect(() => {
    if (pickup && destination && isLoaded) {
      calculateRoute();
    }
  }, [pickup, destination, isLoaded, calculateRoute]);

  if (loadError) {
    return (
      <div className="py-8 text-center text-destructive">
        Error loading maps. Please check your API key.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="py-8 text-center">
        <div className="animate-pulse">Loading map...</div>
      </div>
    );
  }

  if (!pickup || !destination) {
    return null;
  }

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Route Preview</h2>
        
        {distance && duration && (
          <div className="max-w-3xl mx-auto mb-6 p-4 bg-primary/10 rounded-lg">
            <div className="flex justify-around text-center">
              <div>
                <p className="text-sm text-muted-foreground">Distance</p>
                <p className="text-xl font-bold text-primary">{distance}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-xl font-bold text-primary">{duration}</p>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-5xl mx-auto">
          <div className="rounded-xl overflow-hidden shadow-lg border border-border">
            <GoogleMap
              mapContainerStyle={{
                width: "100%",
                height: "500px",
              }}
              center={mapCenter}
              zoom={12}
              options={{
                zoomControl: true,
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: true,
              }}
            >
              {directions && (
                <DirectionsRenderer
                  directions={directions}
                  options={{
                    polylineOptions: {
                      strokeColor: "hsl(var(--primary))",
                      strokeWeight: 5,
                    },
                  }}
                />
              )}
            </GoogleMap>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteMap;