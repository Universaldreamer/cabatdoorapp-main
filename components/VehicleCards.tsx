import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Users } from "lucide-react";
import { useState, useEffect } from "react";

interface VehicleCardsProps {
  distance: number;
  onBook: (vehicleType: string, price: number) => void;
}

interface Vehicle {
  _id: string;
  name: string;
  model: string;
  pricePerKm: number;
  capacity: number;
  features: string[];
  image?: string;
  isActive: boolean;
}

interface ApiResponse {
  success: boolean;
  data?: Vehicle[];
  error?: string;
}

const api = {
  get: async (url: string): Promise<ApiResponse> => {
    const response = await fetch(`/api${url}`);
    return response.json();
  }
};

// Fallback images - using direct URLs or placeholder images
const vehicleImages: { [key: string]: string } = {
  Mini: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
  Sedan: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop",
  SUV: "https://images.unsplash.com/photo-1563720223485-2442c946d4f3?w=400&h=300&fit=crop",
  Hatchback: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
  Luxury: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop"
};

const VehicleCards = ({ distance, onBook }: VehicleCardsProps) => {
  const { t } = useTranslation();
  const [loadingImages, setLoadingImages] = useState(true);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const result: ApiResponse = await api.get('/car-types?activeOnly=true');

      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch vehicles');
      }

      setVehicles(result.data || []);
    } catch (error: any) {
      console.error("Error fetching vehicles:", error);
      setError(error.message || "Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  };

  if (distance === 0) return null;

  if (loading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">
            {t('common.chooseVehicle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardHeader>
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-20 mb-4" />
                  <Skeleton className="h-8 w-32 mb-2" />
                  <Skeleton className="h-4 w-40" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {t('common.chooseVehicle')}
          </h2>
          <div className="text-center text-red-600">
            {error}
          </div>
        </div>
      </section>
    );
  }

  if (vehicles.length === 0) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {t('common.chooseVehicle')}
          </h2>
          <div className="text-center text-muted-foreground">
            No vehicles available at the moment.
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">
          {t('common.chooseVehicle')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {vehicles.map((vehicle, index) => {
            const totalPrice = (vehicle.pricePerKm * distance).toFixed(2);
            // Use vehicle image if available, otherwise fallback to type-based image
            const vehicleImage = vehicle.image || vehicleImages[vehicle.name] || vehicleImages.Sedan;

            return (
              <Card 
                key={vehicle._id} 
                className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 bg-muted">
                  {loadingImages && (
                    <Skeleton className="absolute inset-0" />
                  )}
                  <img
                    src={vehicleImage}
                    alt={`${vehicle.name} - ${vehicle.model}`}
                    className="w-full h-full object-cover"
                    onLoad={() => setLoadingImages(false)}
                    onError={(e) => {
                      // If image fails to load, use fallback
                      const target = e.target as HTMLImageElement;
                      target.src = vehicleImages.Sedan;
                    }}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{vehicle.name}</CardTitle>
                  <CardDescription className="text-lg">{vehicle.model}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-muted-foreground mb-4">
                    <Users className="w-5 h-5" />
                    <span>{vehicle.capacity} {t('vehicles.people')}</span>
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    ₹{totalPrice}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    ₹{vehicle.pricePerKm}/{t('vehicles.perKm')} × {distance} km
                  </p>
                  {vehicle.features && vehicle.features.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {vehicle.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={() => onBook(vehicle.name, parseFloat(totalPrice))}
                  >
                    {t('booking.book')}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VehicleCards;