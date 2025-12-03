import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';

const defaultIcon = leaflet.icon({
  iconUrl: 'img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39]
});

const activeIcon = leaflet.icon({
  iconUrl: 'img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39]
});

type MapProps = {
  city: {
    name: string;
    location: {
      latitude: number;
      longitude: number;
      zoom: number;
    };
  };
  points: Array<{
    id: string;
    latitude: number;
    longitude: number;
  }>;
  selectedPointId?: string;
};

function Map({ city, points, selectedPointId }: MapProps): React.JSX.Element {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<leaflet.Map | null>(null);
  const markersRef = useRef<leaflet.Marker[]>([]);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      // Инициализация карты
      mapInstanceRef.current = leaflet.map(mapRef.current, {
        center: [city.location.latitude, city.location.longitude],
        zoom: city.location.zoom,
      });

      leaflet
        .tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png')
        .addTo(mapInstanceRef.current);
    }
  }, [city]);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    points.forEach((point) => {
      const marker = leaflet
        .marker(
          [point.latitude, point.longitude],
          { icon: point.id === selectedPointId ? activeIcon : defaultIcon }
        )
        .addTo(mapInstanceRef.current!);
      
      markersRef.current.push(marker);
    });

  }, [points, selectedPointId]);

  return <div ref={mapRef} className="map" style={{ height: '100%' }} />;
}

export { Map };