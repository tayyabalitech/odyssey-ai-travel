import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet using CDN urls
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to update map view when coordinates change
function RecenterMap({ coords }: { coords: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(coords, 10, { animate: true });
  }, [coords, map]);
  return null;
}

interface MapProps {
  locations: string[];
  destination: string;
}

export function MapComponent({ locations, destination }: MapProps) {
  const [coords, setCoords] = useState<[number, number]>([34.0151, 71.5249]); // Default (Peshawar region)
  const [isFinding, setIsFinding] = useState(false);

  useEffect(() => {
    if (!destination) return;
    
    async function geocode() {
      setIsFinding(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}&limit=1`
        );
        const data = await response.json();
        if (data && data.length > 0) {
          setCoords([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
        }
      } catch (error) {
        console.error('Geocoding error:', error);
      } finally {
        setIsFinding(false);
      }
    }

    geocode();
  }, [destination]);

  return (
    <div className="h-64 md:h-80 w-full rounded-[2rem] overflow-hidden border border-natural-border shadow-inner z-0">
      <MapContainer center={coords} zoom={10} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <RecenterMap coords={coords} />
        <Marker position={coords}>
          <Popup>
            <div className="text-center">
              <p className="font-bold text-natural-ink-dark">{destination}</p>
              <p className="text-[10px] text-natural-muted">Your curated adventure center</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
      <div className="p-3 bg-natural-highlight border-t border-natural-border text-[10px] text-natural-muted font-medium flex items-center justify-between">
        <span className="flex items-center gap-2">
          {isFinding ? (
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-natural-accent rounded-full animate-pulse" />
              Locating...
            </span>
          ) : 'Map Active'}
        </span>
        <span className="italic">{locations.length} points of interest identified</span>
      </div>
    </div>
  );
}
