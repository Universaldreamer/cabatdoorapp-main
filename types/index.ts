// types/index.ts

export interface Location {
  address: string;
  lat: number;
  lng: number;
}

export interface CarType {
  _id: string;
  name: string;
  pricePerKm: number;
  description: string;
  image: string;
  capacity: number;
  isActive: boolean;
}

export interface PriceDetail {
  carTypeId: string;
  carTypeName: string;
  pricePerKm: number;
  distance: number;
  totalDistance?: number;
  priceCalculationDistance?: number;
  basePrice?: number;
  discountedPrice?: number;
  totalPrice: number;
  roundTripDiscount?: number;
  estimatedDuration: number | string;
  capacity: number;
  description: string;
  image: string;
  distanceText: string;
  durationText: string;
  tripType?: string;
}

export interface CalculatePriceResponse {
  distance: number;
  totalDistance?: number;
  distanceText: string;
  duration: number;
  durationText: string;
  priceCalculationDistance?: number;
  extraDistanceAdded?: number;
  tripType?: string;
  roundTripDiscount?: number;
  prices: PriceDetail[];
}

export interface BookingFormData {
  userName: string;
  userPhone: string;
  userEmail: string;
  numberOfPersons: number;
  numberOfLuggage: number;
}

export interface Advertisement {
  _id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  position: 'top' | 'bottom' | 'sidebar' | 'banner';
  isActive: boolean;
  order: number;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
  isActive: boolean;
}

export interface Booking {
  _id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupLocation: Location;
  destinationLocation: Location;
  carType: string;
  distance: number;
  pricePerKm: number;
  totalPrice: number;
  numberOfPersons?: number;
  numberOfLuggage?: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  whatsappMessageSent: boolean;
  createdAt: string;
  updatedAt: string;
}