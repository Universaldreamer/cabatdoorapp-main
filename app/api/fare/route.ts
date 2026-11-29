// ============================================
// FILE: app/api/fare/route.ts
// Public Fare Lookup API — Agent-Ready (Audit §5.2)
// GET /api/fare?from=patna&to=gaya&type=dzire
// ============================================

import { NextRequest } from 'next/server';
import { getCityBySlug, getRouteInfo } from '@/lib/cities';

const CAB_RATES: Record<string, number> = {
  dzire: 10,
  sedan: 11,
  suv: 14,
  innova: 18,
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get('from')?.toLowerCase().trim();
  const to = searchParams.get('to')?.toLowerCase().trim();
  const cabType = searchParams.get('type')?.toLowerCase().trim() || 'dzire';

  // Validate parameters
  if (!from || !to) {
    return Response.json(
      { error: 'Missing required parameters: from, to' },
      { status: 400 }
    );
  }

  if (from === to) {
    return Response.json(
      { error: 'from and to cities must be different' },
      { status: 400 }
    );
  }

  const fromCity = getCityBySlug(from);
  const toCity = getCityBySlug(to);

  if (!fromCity) {
    return Response.json(
      { error: `City not found: ${from}` },
      { status: 404 }
    );
  }

  if (!toCity) {
    return Response.json(
      { error: `City not found: ${to}` },
      { status: 404 }
    );
  }

  const routeInfo = getRouteInfo(from, to);

  if (!routeInfo) {
    return Response.json(
      { error: `No route data found for ${from} to ${to}` },
      { status: 404 }
    );
  }

  const ratePerKm = CAB_RATES[cabType] ?? CAB_RATES.dzire;
  const distanceKm = routeInfo.priceCalculationDistance || routeInfo.distance;
  const estimatedFare = Math.round(distanceKm * ratePerKm);

  // Build all vehicle options
  const allOptions = Object.entries(CAB_RATES).map(([type, rate]) => ({
    cabType: type,
    ratePerKm: rate,
    estimatedFare: Math.round(distanceKm * rate),
    currency: 'INR',
  }));

  const responseData = {
    from: fromCity.name,
    fromSlug: fromCity.slug,
    to: toCity.name,
    toSlug: toCity.slug,
    distanceKm,
    distanceText: routeInfo.distanceText,
    durationText: routeInfo.durationText,
    cabType,
    ratePerKm,
    estimatedFare,
    currency: 'INR',
    allOptions,
    bookingUrl: `https://www.cabatdoor.com/cab-from-${from}-to-${to}`,
    whatsappBooking: `https://wa.me/917654466209?text=${encodeURIComponent(`Book cab from ${fromCity.name} to ${toCity.name} – ${cabType.charAt(0).toUpperCase() + cabType.slice(1)} – CabAtDoor`)}`,
    note: 'Toll charges and state taxes are paid separately by the passenger.',
    provider: {
      name: 'CabAtDoor',
      phone: '+91-7654466209',
      website: 'https://www.cabatdoor.com',
    },
  };

  return Response.json(responseData, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
