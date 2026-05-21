import { useEffect, useRef, useState, useCallback } from 'react';
import { DB } from '../db';

// Capacitor Geolocation — falls back to browser navigator.geolocation on web
let Geolocation;
try {
  Geolocation = (await import('@capacitor/geolocation')).Geolocation;
} catch {
  Geolocation = {
    requestPermissions: async () => ({ location: 'granted' }),
    watchPosition: (opts, cb) => {
      if (!navigator.geolocation) return 0;
      const id = navigator.geolocation.watchPosition(
        (pos) => cb({ coords: { latitude: pos.coords.latitude, longitude: pos.coords.longitude, accuracy: pos.coords.accuracy } }),
        (err) => cb(null, err),
        { enableHighAccuracy: true }
      );
      return id;
    },
    clearWatch: ({ id }) => navigator.geolocation?.clearWatch(id),
  };
}

// Haversine distance in metres between two lat/lng points
function distanceMetres(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Known par-3 tee boxes: { name, number, yards, course, lat, lng }
// In production this would be fetched from an API / course database.
export const PAR3_TEE_BOXES = [
  { name: 'The Island Green',     number: 7,  yards: 162, course: 'Pebble Beach Golf Links',          lat: 36.5684,   lng: -121.9486 },
  { name: 'Postage Stamp',        number: 8,  yards: 123, course: 'Royal Troon Golf Club',             lat: 55.5464,   lng: -4.6647  },
  { name: 'Golden Bell',          number: 12, yards: 155, course: 'Augusta National Golf Club',        lat: 33.5020,   lng: -82.0233 },
  { name: 'Redan',                number: 15, yards: 192, course: 'North Berwick Golf Club',            lat: 56.0570,   lng: -2.7180  },
  { name: 'Ocean Course Par 3',   number: 3,  yards: 139, course: 'Kiawah Island Golf Resort',         lat: 32.6073,   lng: -80.0853 },
  { name: 'Bay Hill 17',          number: 17, yards: 219, course: 'Bay Hill Club & Lodge',              lat: 28.4557,   lng: -81.4973 },
  { name: 'Cypress 15',           number: 15, yards: 143, course: 'Cypress Point Club',                lat: 36.5801,   lng: -121.9672 },
  { name: 'TPC Sawgrass 17',      number: 17, yards: 137, course: 'TPC Sawgrass',                      lat: 30.1964,   lng: -81.3964 },
  { name: 'Riviera 4',            number: 4,  yards: 236, course: 'Riviera Country Club',              lat: 34.0489,   lng: -118.5117 },
  { name: 'Torrey Pines 16',      number: 16, yards: 218, course: 'Torrey Pines Golf Course',          lat: 32.8996,   lng: -117.2522 },
];

const ARRIVAL_RADIUS_M = 50; // trigger within 50 metres of the tee box

export function useGPS({ enabled = true, onArrival } = {}) {
  const [status, setStatus] = useState('idle'); // idle | requesting | active | denied | error
  const [position, setPosition] = useState(null);
  const [nearbyHole, setNearbyHole] = useState(null);
  const watchIdRef = useRef(null);
  const triggeredHoles = useRef(new Set()); // avoid re-triggering same hole

  const requestAndStart = useCallback(async () => {
    setStatus('requesting');
    try {
      const perm = await Geolocation.requestPermissions();
      if (perm.location !== 'granted') {
        setStatus('denied');
        return;
      }
      startWatch();
    } catch {
      setStatus('error');
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const startWatch = useCallback(async () => {
    setStatus('active');
    try {
      watchIdRef.current = await Geolocation.watchPosition(
        { enableHighAccuracy: true, timeout: 10000 },
        (pos, err) => {
          if (err || !pos) return;
          const { latitude: lat, longitude: lng } = pos.coords;
          setPosition({ lat, lng, accuracy: pos.coords.accuracy });

          DB.log('location_ping', { lat, lng, course: 'scanning' });

          // Check proximity to every known par-3
          for (const hole of PAR3_TEE_BOXES) {
            const dist = distanceMetres(lat, lng, hole.lat, hole.lng);
            const key = `${hole.course}-${hole.number}`;
            if (dist <= ARRIVAL_RADIUS_M && !triggeredHoles.current.has(key)) {
              triggeredHoles.current.add(key);
              setNearbyHole(hole);
              if (onArrival) onArrival(hole);
              // Clear the trigger after leaving so it can fire again next visit
              setTimeout(() => triggeredHoles.current.delete(key), 5 * 60 * 1000);
            }
          }
        }
      );
    } catch {
      setStatus('error');
    }
  }, [onArrival]);

  useEffect(() => {
    if (!enabled) return;
    requestAndStart();
    return () => {
      if (watchIdRef.current != null) {
        Geolocation.clearWatch({ id: watchIdRef.current });
      }
    };
  }, [enabled, requestAndStart]);

  const clearNearbyHole = useCallback(() => setNearbyHole(null), []);

  return { status, position, nearbyHole, clearNearbyHole };
}
