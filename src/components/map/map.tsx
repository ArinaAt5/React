import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';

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

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      // Инициализация карты
      mapInstanceRef.current = leaflet.map(mapRef.current, {
        center: [city.location.latitude, city.location.longitude],
        zoom: city.location.zoom,
      });

      // Добавление слоя с картой
      leaflet
        .tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png')
        .addTo(mapInstanceRef.current);
    }
  }, [city]);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Удаляем все маркеры
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof leaflet.Marker) {
        mapInstanceRef.current?.removeLayer(layer);
      }
    });

    // Добавляем новые маркеры
    points.forEach((point) => {
      leaflet
        .marker([point.latitude, point.longitude])
        .addTo(mapInstanceRef.current!);
    });

  }, [points]);

  return <div ref={mapRef} className="map" style={{ height: '100%' }} />;
}

export { Map };