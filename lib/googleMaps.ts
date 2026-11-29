import { Client, TravelMode, UnitSystem } from '@googlemaps/google-maps-services-js';
import { unstable_cache } from 'next/cache';

const client = new Client({});

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || '';

interface LocationCoords {
  lat: number;
  lng: number;
}

interface DistanceResult {
  distance: number; // in kilometers
  duration: number; // in minutes
  distanceText: string;
  durationText: string;
}

function haversineDistance(origin: LocationCoords, destination: LocationCoords): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(destination.lat - origin.lat);
  const dLng = toRad(destination.lng - origin.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(origin.lat)) *
      Math.cos(toRad(destination.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export const getCachedDistance = unstable_cache(
  async (
    oLat: number, oLng: number, dLat: number, dLng: number,
    avoidHighways?: boolean, avoidTolls?: boolean, avoidFerries?: boolean
  ) => {
    return calculateDistance(
      { lat: oLat, lng: oLng },
      { lat: dLat, lng: dLng },
      { avoidHighways, avoidTolls, avoidFerries }
    );
  },
  ['google-maps-distance-calculation'],
  { revalidate: 604800 } // 1 week
);

export async function calculateDistance(
  origin: LocationCoords,
  destination: LocationCoords,
  options?: {
    avoidHighways?: boolean;
    avoidTolls?: boolean;
    avoidFerries?: boolean;
  }
): Promise<DistanceResult> {
  console.log('=== calculateDistance called ===');
  console.log('Origin:', origin);
  console.log('Destination:', destination);
  console.log('Options:', options);
  console.log('API Key exists:', !!GOOGLE_MAPS_API_KEY);

  // If no API key, use Haversine formula
  if (!GOOGLE_MAPS_API_KEY) {
    console.warn('⚠️ No Google Maps API key found, using Haversine formula');
    const straightLine = haversineDistance(origin, destination);
    const roadDistance = straightLine * 1.3; // Add 30% for road curves
    const distance = Math.round(roadDistance * 100) / 100;
    const duration = Math.round((distance / 50) * 60); // Assume 50 km/h average

    return {
      distance,
      distanceText: `${distance} km (estimated)`,
      duration,
      durationText: `${Math.floor(duration / 60)}h ${duration % 60}m (estimated)`,
    };
  }

  try {
    console.log('Calling Google Maps Distance Matrix API...');
    
    // IMPORTANT: Use exact lat,lng format without spaces
    const originString = `${origin.lat},${origin.lng}`;
    const destinationString = `${destination.lat},${destination.lng}`;
    
    console.log('Origin string:', originString);
    console.log('Destination string:', destinationString);
    
    // Build avoid parameter if options are provided
    const avoid: string[] = [];
    if (options?.avoidHighways) avoid.push('highways');
    if (options?.avoidTolls) avoid.push('tolls');
    if (options?.avoidFerries) avoid.push('ferries');
    
    const response = await client.distancematrix({
      params: {
        origins: [originString],
        destinations: [destinationString],
        key: GOOGLE_MAPS_API_KEY,
        mode: TravelMode.driving,
        units: UnitSystem.metric,
        ...(avoid.length > 0 && { avoid: avoid as any }),
      },
      timeout: 15000,
    });

    console.log('API Response Status:', response.data.status);
    console.log('Full Response:', JSON.stringify(response.data, null, 2));

    if (response.data.status !== 'OK') {
      console.error('Google Maps API error:', response.data.status);
      console.error('Error message:', response.data.error_message);
      
      // Fallback to Haversine if API fails
      console.warn('⚠️ Falling back to Haversine formula');
      const straightLine = haversineDistance(origin, destination);
      const roadDistance = straightLine * 1.4;
      const distance = Math.round(roadDistance * 100) / 100;
      const duration = Math.round((distance / 45) * 60);

      return {
        distance,
        distanceText: `${distance} km (estimated)`,
        duration,
        durationText: `${Math.floor(duration / 60)}h ${duration % 60}m (estimated)`,
      };
    }

    const element = response.data.rows[0]?.elements[0];
    console.log('Route element:', element);

    if (!element || element.status !== 'OK') {
      console.error('Route calculation error:', element?.status);
      
      if (element?.status === 'ZERO_RESULTS') {
        console.error('No route found between these locations');
      } else if (element?.status === 'NOT_FOUND') {
        console.error('One or both locations could not be geocoded');
      }
      
      // Fallback to Haversine
      console.warn('⚠️ No route found, using Haversine formula');
      const straightLine = haversineDistance(origin, destination);
      const roadDistance = straightLine * 1.4;
      const distance = Math.round(roadDistance * 100) / 100;
      const duration = Math.round((distance / 45) * 60);

      return {
        distance,
        distanceText: `${distance} km (estimated)`,
        duration,
        durationText: `${Math.floor(duration / 60)}h ${duration % 60}m (estimated)`,
      };
    }

    // Calculate distance in kilometers with 2 decimal precision
    const distanceInKm = Math.round((element.distance.value / 1000) * 100) / 100;
    
    // Duration in minutes
    const durationInMinutes = Math.round(element.duration.value / 60);
    
    // Check if duration_in_traffic is available
    const trafficDuration = element.duration_in_traffic 
      ? Math.round(element.duration_in_traffic.value / 60)
      : durationInMinutes;

    const result = {
      distance: distanceInKm,
      duration: trafficDuration,
      distanceText: element.distance.text,
      durationText: element.duration_in_traffic?.text || element.duration.text,
    };

    console.log('✅ Calculated result:', result);
    console.log(`Distance: ${result.distance} km (${result.distanceText})`);
    console.log(`Duration: ${result.duration} min (${result.durationText})`);
    
    return result;
  } catch (error: any) {
    console.error('=== Error in calculateDistance ===');
    console.error('Error type:', error.constructor.name);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    
    // Last resort: use Haversine
    console.warn('⚠️ Exception caught, using Haversine formula as fallback');
    const straightLine = haversineDistance(origin, destination);
    const roadDistance = straightLine * 1.4;
    const distance = Math.round(roadDistance * 100) / 100;
    const duration = Math.round((distance / 45) * 60);

    return {
      distance,
      distanceText: `${distance} km (estimated)`,
      duration,
      durationText: `${Math.floor(duration / 60)}h ${duration % 60}m (estimated)`,
    };
  }
}

export async function geocodeAddress(address: string): Promise<LocationCoords> {
  if (!GOOGLE_MAPS_API_KEY) {
    throw new Error('Google Maps API key is not configured. Please add GOOGLE_MAPS_API_KEY to your .env.local file');
  }

  try {
    const response = await client.geocode({
      params: {
        address,
        key: GOOGLE_MAPS_API_KEY,
      },
      timeout: 10000,
    });

    if (response.data.status !== 'OK' || response.data.results.length === 0) {
      console.error('Geocoding error:', response.data.status);
      throw new Error(`Address not found: ${response.data.status}`);
    }

    const location = response.data.results[0].geometry.location;
    return {
      lat: location.lat,
      lng: location.lng,
    };
  } catch (error: any) {
    console.error('Error geocoding address:', error);
    throw new Error(error.message || 'Failed to geocode address');
  }
}

// Function to get multiple route alternatives with different options
export async function getRouteAlternatives(
  origin: LocationCoords,
  destination: LocationCoords
): Promise<{ route: string; data: DistanceResult }[]> {
  if (!GOOGLE_MAPS_API_KEY) {
    throw new Error('Google Maps API key is required');
  }

  try {
    const routes: { route: string; data: DistanceResult }[] = [];
    
    console.log('\n🛣️ Calculating multiple route alternatives...\n');
    
    // Default route (fastest)
    const defaultRoute = await calculateDistance(origin, destination);
    routes.push({ route: 'Default (Fastest)', data: defaultRoute });
    console.log(`✅ Default route: ${defaultRoute.distance} km`);
    
    // Route avoiding highways
    const noHighwayRoute = await calculateDistance(origin, destination, { avoidHighways: true });
    routes.push({ route: 'Avoiding Highways', data: noHighwayRoute });
    console.log(`✅ No highways route: ${noHighwayRoute.distance} km`);
    
    // Route avoiding tolls
    const noTollRoute = await calculateDistance(origin, destination, { avoidTolls: true });
    routes.push({ route: 'Avoiding Tolls', data: noTollRoute });
    console.log(`✅ No tolls route: ${noTollRoute.distance} km`);
    
    // Route avoiding both highways and tolls
    const noHighwayNoTollRoute = await calculateDistance(origin, destination, { 
      avoidHighways: true, 
      avoidTolls: true 
    });
    routes.push({ route: 'Avoiding Highways & Tolls', data: noHighwayNoTollRoute });
    console.log(`✅ No highways & tolls route: ${noHighwayNoTollRoute.distance} km`);
    
    console.log('\n📊 Route comparison:');
    routes.forEach(({ route, data }) => {
      console.log(`  ${route}: ${data.distance} km (${data.durationText})`);
    });
    
    return routes;
  } catch (error) {
    console.error('Error getting route alternatives:', error);
    throw error;
  }
}