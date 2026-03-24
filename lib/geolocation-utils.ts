/**
 * Geolocation utilities for venue navigation
 */

export interface GeoLocation {
  latitude: number
  longitude: number
  accuracy: number
  timestamp: number
}

export interface VenueLocation {
  name: string
  latitude: number
  longitude: number
  description?: string
  type: 'booth' | 'entrance' | 'restroom' | 'food' | 'info' | 'emergency'
}

/**
 * Request user's current location
 */
export function getCurrentLocation(): Promise<GeoLocation> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords
        resolve({
          latitude,
          longitude,
          accuracy,
          timestamp: position.timestamp,
        })
      },
      (error) => {
        console.error('[v0] Geolocation error:', error)
        reject(error)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )
  })
}

/**
 * Watch user's location for real-time updates
 */
export function watchLocation(
  onLocationChange: (location: GeoLocation) => void,
  onError?: (error: GeolocationPositionError) => void
): number {
  if (!navigator.geolocation) {
    console.error('[v0] Geolocation is not supported')
    return 0
  }

  return navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords
      onLocationChange({
        latitude,
        longitude,
        accuracy,
        timestamp: position.timestamp,
      })
    },
    (error) => {
      console.error('[v0] Watch location error:', error)
      onError?.(error)
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 1000,
    }
  )
}

/**
 * Stop watching location
 */
export function stopWatchingLocation(watchId: number): void {
  if (watchId) {
    navigator.geolocation.clearWatch(watchId)
  }
}

/**
 * Calculate distance between two locations (in meters)
 */
export function calculateDistance(
  loc1: { latitude: number; longitude: number },
  loc2: { latitude: number; longitude: number }
): number {
  const R = 6371000 // Earth's radius in meters
  const lat1 = (loc1.latitude * Math.PI) / 180
  const lat2 = (loc2.latitude * Math.PI) / 180
  const deltaLat = ((loc2.latitude - loc1.latitude) * Math.PI) / 180
  const deltaLng = ((loc2.longitude - loc1.longitude) * Math.PI) / 180

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c

  return Math.round(distance)
}

/**
 * Calculate bearing between two locations (in degrees)
 */
export function calculateBearing(
  loc1: { latitude: number; longitude: number },
  loc2: { latitude: number; longitude: number }
): number {
  const lat1 = (loc1.latitude * Math.PI) / 180
  const lat2 = (loc2.latitude * Math.PI) / 180
  const deltaLng = ((loc2.longitude - loc1.longitude) * Math.PI) / 180

  const y = Math.sin(deltaLng) * Math.cos(lat2)
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLng)

  const bearing = (Math.atan2(y, x) * 180) / Math.PI
  return (bearing + 360) % 360
}

/**
 * Find nearest venues from user location
 */
export function findNearestVenues(
  userLocation: GeoLocation,
  venues: VenueLocation[],
  limit: number = 5
): Array<VenueLocation & { distance: number; bearing: number }> {
  return venues
    .map((venue) => ({
      ...venue,
      distance: calculateDistance(userLocation, venue),
      bearing: calculateBearing(userLocation, venue),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
}

/**
 * Check if user is near a venue (within specified radius in meters)
 */
export function isNearVenue(
  userLocation: GeoLocation,
  venue: VenueLocation,
  radiusMeters: number = 100
): boolean {
  const distance = calculateDistance(userLocation, venue)
  return distance <= radiusMeters
}

/**
 * Mock venue locations for The Glashouse
 */
export const MOCK_VENUE_LOCATIONS: VenueLocation[] = [
  {
    name: 'Main Entrance',
    latitude: 40.7128,
    longitude: -74.0060,
    description: 'Main entry to the event',
    type: 'entrance',
  },
  {
    name: 'Tech Booth Zone',
    latitude: 40.7130,
    longitude: -74.0055,
    description: 'Primary technology exhibitor area',
    type: 'booth',
  },
  {
    name: 'AI Innovation Hub',
    latitude: 40.7125,
    longitude: -74.0065,
    description: 'AI and machine learning focused booths',
    type: 'booth',
  },
  {
    name: 'Restrooms (Level 1)',
    latitude: 40.7132,
    longitude: -74.0058,
    type: 'restroom',
  },
  {
    name: 'Restrooms (Level 2)',
    latitude: 40.7123,
    longitude: -74.0062,
    type: 'restroom',
  },
  {
    name: 'Food Court',
    latitude: 40.7129,
    longitude: -74.0062,
    description: 'Complimentary snacks and beverages',
    type: 'food',
  },
  {
    name: 'Information Desk',
    latitude: 40.7128,
    longitude: -74.0058,
    description: 'Event information and support',
    type: 'info',
  },
  {
    name: 'Emergency Exit',
    latitude: 40.7126,
    longitude: -74.0068,
    type: 'emergency',
  },
]

/**
 * Format distance for display
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`
  }
  return `${(meters / 1000).toFixed(1)} km`
}

/**
 * Format bearing as compass direction
 */
export function formatBearing(degrees: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const index = Math.round(degrees / 45) % 8
  return directions[index]
}

/**
 * Request permission for geolocation
 */
export async function requestGeolocationPermission(): Promise<boolean> {
  if (!navigator.geolocation) {
    return false
  }

  try {
    const result = await navigator.permissions.query({ name: 'geolocation' })
    return result.state === 'granted' || result.state === 'prompt'
  } catch (error) {
    console.error('[v0] Permission query error:', error)
    return true // Assume permission available
  }
}
