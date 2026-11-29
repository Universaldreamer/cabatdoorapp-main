/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Calendar, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSession } from "next-auth/react";
import AuthModal from "@/components/AuthModal";
import { getTodayLocalDateInputValue } from "@/lib/booking-date";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicleType: string;
  price: number;
  pickup: string;
  destination: string;
  distance: number;
  phone: string;
  passengers: number;
  luggage: number;
  pricePerKm?: number;
  pickupLocation?: {
    address: string;
    lat: number;
    lng: number;
  };
  destinationLocation?: {
    address: string;
    lat: number;
    lng: number;
  };
}

interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
  whatsappLink?: string;
}

const api = {
  post: async (url: string, data: any): Promise<ApiResponse> => {
    const response = await fetch(`/api${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  }
};

const TERMS_CONDITIONS = {
  title: "Terms and Conditions / Rules and Regulations",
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

const BookingDialog = ({
  open,
  onOpenChange,
  vehicleType,
  price,
  pickup,
  destination,
  distance,
  phone,
  passengers,
  luggage,
  pricePerKm = 0,
  pickupLocation,
  destinationLocation,
}: BookingDialogProps) => {
  const { t } = useTranslation();
  const { data: session } = useSession();
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [luggageItems, setLuggageItems] = useState<string[]>([]);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get user details from session
  const userName = session?.user?.name || "";
  const userEmail = session?.user?.email || "";
  const userPhone = (session?.user as any)?.phone || phone; // fallback to prop if session doesn't have phone

  const advancePayment = (price * 0.1).toFixed(2);

  const handleLuggageToggle = (item: string) => {
    setLuggageItems(prev => 
      prev.includes(item) 
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userName || !userEmail || !userPhone || !pickupDate || !pickupTime) {
      toast.error("User information is missing. Please ensure you're logged in.");
      return;
    }

    if (!acceptedTerms) {
      toast.error("Please accept the terms and conditions to proceed.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Use authenticated user's ID
      const userId = (session?.user as any)?.id || `user_${Date.now()}`;

      const bookingData = {
        userId,
        userName: userName,
        userPhone: userPhone,
        userEmail: userEmail,
        pickupLocation: pickupLocation || {
          address: pickup,
          lat: 0,
          lng: 0,
        },
        destinationLocation: destinationLocation || {
          address: destination,
          lat: 0,
          lng: 0,
        },
        carType: vehicleType,
        distance: distance,
        pricePerKm: pricePerKm || (price / distance),
        totalPrice: price,
        numberOfPersons: passengers,
        numberOfLuggage: luggageItems.length,
        pickupDateTime: `${pickupDate}T${pickupTime}`,
        luggageDetails: luggageItems,
        advancePayment: parseFloat(advancePayment),
      };

      const result: ApiResponse = await api.post('/bookings', bookingData);

      if (!result.success) {
        throw new Error(result.error || 'Failed to create booking');
      }

      const bookingId = result.data?._id || result.data?.bookingId;
      
      if (result.whatsappLink) {
        toast.success(
          <div>
            <div className="font-semibold">Booking Confirmed! 🎉</div>
            <div className="mt-2">
              <a 
                href={result.whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Click here to confirm via WhatsApp
              </a>
            </div>
          </div>,
          { duration: 10000 }
        );
        
        // Open WhatsApp automatically
        window.open(result.whatsappLink, '_blank');
      } else {
        toast.success("Booking Confirmed! 🎉 You'll receive confirmation shortly.");
      }

      // Reset form
      setPickupDate("");
      setPickupTime("");
      setLuggageItems([]);
      setAcceptedTerms(false);
      onOpenChange(false);

      // Redirect to success page if booking ID is available
      if (bookingId) {
        setTimeout(() => {
          window.location.href = `/booking-success/${bookingId}`;
        }, 1500);
      }
    } catch (error) {
      console.error("Booking error:", error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="text-2xl">Complete Your Booking</DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto flex-1 px-6 py-4">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Booking Form - Left Side */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Trip Summary */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold mb-3 text-lg">Trip Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-semibold">{vehicleType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Distance:</span>
                      <span className="font-semibold">{distance} km</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Passengers:</span>
                      <span className="font-semibold">{passengers}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 mt-2">
                      <span className="font-semibold">Total Fare:</span>
                      <span className="text-xl font-bold text-blue-600">₹{price}</span>
                    </div>
                    <div className="flex justify-between bg-yellow-50 -mx-4 -mb-4 mt-2 p-3 rounded-b-lg border-t">
                      <span className="text-gray-700 font-medium">Advance Payment (10%):</span>
                      <span className="font-bold text-green-600">₹{advancePayment}</span>
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="bg-gray-50 border rounded-lg p-4 space-y-2">
                  <p className="text-sm">
                    <strong>From:</strong> {pickup}
                  </p>
                  <p className="text-sm">
                    <strong>To:</strong> {destination}
                  </p>
                </div>

                {/* User Information */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold mb-3 text-lg">Booking Details</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="font-semibold ml-2">{userName}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <span className="font-semibold ml-2">{userEmail}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-semibold ml-2">{userPhone}</span>
                    </div>
                  </div>
                </div>

                {/* Date and Time */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pickupDate">Pickup Date *</Label>
                    <Input
                      id="pickupDate"
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      min={getTodayLocalDateInputValue()}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pickupTime">Pickup Time *</Label>
                    <Input
                      id="pickupTime"
                      type="time"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Luggage Selection */}
                <div className="space-y-2">
                  <Label>Luggage Items</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Small Bag', 'Medium Bag', 'Large Bag'].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={item}
                          checked={luggageItems.includes(item)}
                          onCheckedChange={() => handleLuggageToggle(item)}
                        />
                        <label
                          htmlFor={item}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="border-t pt-4">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="terms"
                      checked={acceptedTerms}
                      onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
                      required
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm leading-relaxed cursor-pointer"
                    >
                      I accept the <span className="text-blue-600 font-semibold">Terms and Conditions</span> and agree to all the rules and regulations mentioned
                    </label>
                  </div>
                </div>
              </form>
            </div>

            {/* Terms & Conditions - Right Side */}
            <div className="lg:col-span-1">
              <div className="bg-white border rounded-lg p-4 sticky top-4">
                <h3 className="font-bold text-lg mb-4">{TERMS_CONDITIONS.title}</h3>
                
                <div className="space-y-4">
                  {/* Restrictions */}
                  <div>
                    <h4 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                      <span className="text-xl">🔴</span>
                      Important Rules
                    </h4>
                    <ul className="space-y-2 text-xs">
                      {TERMS_CONDITIONS.restrictions.map((rule, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-red-500 mt-0.5">•</span>
                          <span className="text-gray-700">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Inclusions */}
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                      <span className="text-xl">🟢</span>
                      Ride Inclusions
                    </h4>
                    <ul className="space-y-2 text-xs">
                      {TERMS_CONDITIONS.inclusions.map((inclusion, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs text-gray-600 text-center">
                    By proceeding, you agree to all terms
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Footer Button */}
        <div className="px-6 pb-6 pt-4 border-t bg-white">
          <Button 
            onClick={handleSubmit}
            className="w-full h-12 text-base" 
            disabled={isSubmitting || !acceptedTerms}
          >
            {isSubmitting ? "Processing..." : `Confirm Booking - Pay ₹${advancePayment} Advance`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;
