import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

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

interface BookingState {
  pickup: string;
  destination: string;
  tripType: string;
  passengers: number;
  luggage: number;
  searchResults: PriceDetail[];
  distanceInfo: {
    distance: string;
    duration: string;
  } | null;
  
  // Actions
  setPickup: (pickup: string) => void;
  setDestination: (destination: string) => void;
  setTripType: (tripType: string) => void;
  setPassengers: (passengers: number) => void;
  setLuggage: (luggage: number) => void;
  setSearchResults: (results: PriceDetail[]) => void;
  setDistanceInfo: (info: { distance: string; duration: string } | null) => void;
  clearSearch: () => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      pickup: '',
      destination: '',
      tripType: 'oneWay',
      passengers: 1,
      luggage: 0,
      searchResults: [],
      distanceInfo: null,

      setPickup: (pickup) => set({ pickup }),
      setDestination: (destination) => set({ destination }),
      setTripType: (tripType) => set({ tripType }),
      setPassengers: (passengers) => set({ passengers }),
      setLuggage: (luggage) => set({ luggage }),
      setSearchResults: (searchResults) => set({ searchResults }),
      setDistanceInfo: (distanceInfo) => set({ distanceInfo }),
      clearSearch: () => set({ 
        pickup: '', 
        destination: '', 
        searchResults: [], 
        distanceInfo: null 
      }),
    }),
    {
      name: 'cabdoor-booking-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
