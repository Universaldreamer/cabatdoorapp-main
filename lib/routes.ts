// ============================================
// FILE 2: lib/routes.ts
// Route Data Management
// ============================================
export const POPULAR_ROUTES = {
  // Bihar routes
  'patna-to-gaya': { from: 'Patna, Bihar', to: 'Gaya, Bihar', distance: 100, duration: '2 hours', fromLat: 25.5941, fromLng: 85.1376, toLat: 24.7955, toLng: 85.0002 },
  'patna-to-muzaffarpur': { from: 'Patna, Bihar', to: 'Muzaffarpur, Bihar', distance: 77, duration: '1.5 hours', fromLat: 25.5941, fromLng: 85.1376, toLat: 26.1225, toLng: 85.3906 },
  'patna-to-ranchi': { from: 'Patna, Bihar', to: 'Ranchi, Jharkhand', distance: 331, duration: '7 hours', fromLat: 25.5941, fromLng: 85.1376, toLat: 23.3441, toLng: 85.3096 },
  'patna-to-kolkata': { from: 'Patna, Bihar', to: 'Kolkata, West Bengal', distance: 567, duration: '10 hours', fromLat: 25.5941, fromLng: 85.1376, toLat: 22.5726, toLng: 88.3639 },
  'gaya-to-patna': { from: 'Gaya, Bihar', to: 'Patna, Bihar', distance: 100, duration: '2 hours', fromLat: 24.7955, fromLng: 85.0002, toLat: 25.5941, toLng: 85.1376 },
  
  // UP routes
  'lucknow-to-delhi': { from: 'Lucknow, Uttar Pradesh', to: 'Delhi', distance: 555, duration: '9 hours', fromLat: 26.8467, fromLng: 80.9462, toLat: 28.6139, toLng: 77.2090 },
  'lucknow-to-varanasi': { from: 'Lucknow, Uttar Pradesh', to: 'Varanasi, Uttar Pradesh', distance: 286, duration: '5 hours', fromLat: 26.8467, fromLng: 80.9462, toLat: 25.3176, toLng: 82.9739 },
  'varanasi-to-patna': { from: 'Varanasi, Uttar Pradesh', to: 'Patna, Bihar', distance: 253, duration: '5 hours', fromLat: 25.3176, fromLng: 82.9739, toLat: 25.5941, toLng: 85.1376 },
  
  // West Bengal routes
  'kolkata-to-siliguri': { from: 'Kolkata, West Bengal', to: 'Siliguri, West Bengal', distance: 570, duration: '10 hours', fromLat: 22.5726, fromLng: 88.3639, toLat: 26.7271, toLng: 88.3953 },
  'kolkata-to-patna': { from: 'Kolkata, West Bengal', to: 'Patna, Bihar', distance: 567, duration: '10 hours', fromLat: 22.5726, fromLng: 88.3639, toLat: 25.5941, toLng: 85.1376 },
  'siliguri-to-kolkata': { from: 'Siliguri, West Bengal', to: 'Kolkata, West Bengal', distance: 570, duration: '10 hours', fromLat: 26.7271, fromLng: 88.3953, toLat: 22.5726, toLng: 88.3639 },
  
  // Jharkhand routes
  'ranchi-to-jamshedpur': { from: 'Ranchi, Jharkhand', to: 'Jamshedpur, Jharkhand', distance: 135, duration: '3 hours', fromLat: 23.3441, fromLng: 85.3096, toLat: 22.8046, toLng: 86.2029 },
  'ranchi-to-patna': { from: 'Ranchi, Jharkhand', to: 'Patna, Bihar', distance: 331, duration: '7 hours', fromLat: 23.3441, fromLng: 85.3096, toLat: 25.5941, toLng: 85.1376 },
  'jamshedpur-to-kolkata': { from: 'Jamshedpur, Jharkhand', to: 'Kolkata, West Bengal', distance: 265, duration: '5 hours', fromLat: 22.8046, fromLng: 86.2029, toLat: 22.5726, toLng: 88.3639 },
};

export function getAllRoutes() {
  return Object.keys(POPULAR_ROUTES);
}

export function getRouteData(routeKey: string) {
  return POPULAR_ROUTES[routeKey as keyof typeof POPULAR_ROUTES];
}