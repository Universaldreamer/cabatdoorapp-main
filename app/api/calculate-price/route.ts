// ============================================
// FILE: app/api/calculate-price/route.ts
// ============================================
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import CarType from '@/models/CarType';
import { calculateDistance } from '@/lib/googleMaps';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const { pickupLocation, destinationLocation, tripType = 'oneWay' } = body;

    if (!pickupLocation || !destinationLocation) {
      return NextResponse.json(
        { success: false, error: 'Pickup and destination locations are required' },
        { status: 400 }
      );
    }

    if (!pickupLocation.lat || !pickupLocation.lng || !destinationLocation.lat || !destinationLocation.lng) {
      return NextResponse.json(
        { success: false, error: 'Latitude and longitude are required for both locations' },
        { status: 400 }
      );
    }

    const distanceData = await calculateDistance(
      { lat: pickupLocation.lat, lng: pickupLocation.lng },
      { lat: destinationLocation.lat, lng: destinationLocation.lng }
    );

    // Use type assertion
    const carTypes = await (CarType as any).find({ isActive: true }).sort({ pricePerKm: 1 });

    if (carTypes.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No car types available' },
        { status: 404 }
      );
    }

    // Calculate pricing based on trip type
    const EXTRA_DISTANCE_KM = 10;
    const actualDistance = distanceData.distance;
    let oneWayDistance = actualDistance + EXTRA_DISTANCE_KM;
    let totalDistance = oneWayDistance;
    let roundTripDiscount = 0;

    // For round trips: Calculate based on industry standard
    // Most services charge: (One Way Distance * 2) but with minimum km requirements
    if (tripType === 'roundTrip') {
      // Apply minimum km rule: if one way is less than 130km, charge for 260km minimum
      // This is common in Bihar region for round trips
      const MIN_ROUND_TRIP_KM = 260;
      totalDistance = oneWayDistance * 2;
      
      if (totalDistance < MIN_ROUND_TRIP_KM) {
        totalDistance = MIN_ROUND_TRIP_KM;
      }
      
      // No discount - charge full round trip fare
      // Driver bata (allowance) is included in the per km rate
      roundTripDiscount = 0;
    }

    const priceDetails = carTypes.map((carType: any) => {
      let basePrice = 0;
      let discountedPrice = 0;
      let driverAllowance = 0;
      
      if (tripType === 'roundTrip') {
        // For round trip: charge for total distance (or minimum)
        basePrice = Math.round(totalDistance * carType.pricePerKm * 100) / 100;
        
        // Driver allowance (bata) for overnight/multi-day trips
        // Typically 300-500 per day depending on car type
        const estimatedDays = Math.ceil(totalDistance / 300); // ~300km per day travel
        if (estimatedDays > 1) {
          driverAllowance = estimatedDays * (carType.name.toLowerCase().includes('innova') || 
                                             carType.name.toLowerCase().includes('crysta') ? 500 : 400);
        }
        
        discountedPrice = basePrice + driverAllowance;
      } else {
        // One way trip
        basePrice = Math.round(oneWayDistance * carType.pricePerKm * 100) / 100;
        discountedPrice = basePrice;
      }

      return {
        carTypeId: carType._id,
        carTypeName: carType.name,
        pricePerKm: carType.pricePerKm,
        distance: actualDistance, // Show actual one-way distance to user
        oneWayDistance: oneWayDistance, // One way with extra km
        totalDistance: totalDistance, // Total distance for billing
        priceCalculationDistance: totalDistance,
        basePrice: basePrice,
        driverAllowance: driverAllowance,
        discountedPrice: Math.round(discountedPrice * 100) / 100,
        totalPrice: Math.round(discountedPrice * 100) / 100,
        roundTripDiscount: roundTripDiscount * 100, // Percentage (will be 0 for round trips)
        estimatedDuration: tripType === 'roundTrip' ? `${distanceData.duration} (one way)` : distanceData.duration,
        capacity: carType.capacity,
        description: carType.description,
        image: carType.image,
        distanceText: tripType === 'roundTrip' 
          ? `${actualDistance.toFixed(1)} km × 2 = ${(actualDistance * 2).toFixed(1)} km` 
          : distanceData.distanceText,
        durationText: tripType === 'roundTrip' 
          ? `${distanceData.duration} (one way)` 
          : distanceData.durationText,
        tripType: tripType,
        minKmApplied: tripType === 'roundTrip' && (oneWayDistance * 2) < 260,
        fareBreakdown: {
          perKmRate: carType.pricePerKm,
          distanceCharge: basePrice,
          driverAllowance: driverAllowance,
          total: Math.round(discountedPrice * 100) / 100
        }
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        distance: actualDistance, // Actual one-way distance
        oneWayDistance: oneWayDistance, // One way with extra km
        totalDistance: totalDistance, // Total distance for billing
        distanceText: distanceData.distanceText,
        duration: distanceData.duration,
        durationText: distanceData.durationText,
        priceCalculationDistance: totalDistance,
        extraDistanceAdded: EXTRA_DISTANCE_KM,
        tripType: tripType,
        roundTripDiscount: roundTripDiscount * 100, // Will be 0 for round trips
        minKmRule: tripType === 'roundTrip' ? '260 km minimum for round trips' : null,
        prices: priceDetails,
      },
    });
  } catch (error: any) {
    console.error('Error calculating price:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to calculate price' },
      { status: 500 }
    );
  }
}