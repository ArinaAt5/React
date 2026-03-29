import { useEffect, useRef } from 'react';
import L, { Map as LeafletMap, Icon, Marker } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CityOffer, OfferLocation } from '../../types/offer';

// Исправление иконок для Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;

// Создаем кастомные иконки
const defaultIcon = new Icon({
  iconUrl: '/img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
  shadowUrl: '',
});

const activeIcon = new Icon({
  iconUrl: '/img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
  shadowUrl: '',
});

type MapPoint = {
  id: string;
  location: OfferLocation;
};

type MapProps = {
  city: CityOffer;
  points: MapPoint[];
  className: string;
  selectedPoint?: MapPoint;
};

function Map({ city, points, className, selectedPoint }: MapProps): JSX.Element {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Marker[]>([]);

  // Проверяем валидность данных
  if (!city || !city.location) {
    return (
      <div className={`${className} map`} style={{ height: '500px', backgroundColor: '#eee' }}>
        <p style={{ textAlign: 'center', padding: '20px' }}>City data is missing</p>
      </div>
    );
  }

  // Инициализация карты - один раз
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) {
      return;
    }

    try {
      mapInstanceRef.current = L.map(mapRef.current, {
        center: [city.location.latitude, city.location.longitude],
        zoom: city.location.zoom,
        zoomControl: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(mapInstanceRef.current);

      L.control.zoom({
        position: 'topright'
      }).addTo(mapInstanceRef.current);
    } catch {
      // Игнорируем ошибки инициализации
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markersRef.current = [];
    };
  }, []);

  // Обновление маркеров и центра при изменении данных
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) {
      return;
    }

    try {
      map.setView([city.location.latitude, city.location.longitude], city.location.zoom);
    } catch {
      // Игнорируем ошибки изменения вида
    }

    // Удаляем старые маркеры
    markersRef.current.forEach((marker) => {
      try {
        marker.remove();
      } catch {
        // Игнорируем ошибки удаления
      }
    });
    markersRef.current = [];

    if (!points || points.length === 0) {
      return;
    }

    points.forEach((point) => {
      try {
        if (!point.location || typeof point.location.latitude !== 'number' || typeof point.location.longitude !== 'number') {
          return;
        }

        const isActive = selectedPoint && point.id === selectedPoint.id;
        const marker = L.marker([point.location.latitude, point.location.longitude], {
          icon: isActive ? activeIcon : defaultIcon,
        }).addTo(map);
        
        markersRef.current.push(marker);
      } catch {
        // Игнорируем ошибки создания маркеров
      }
    });
  }, [city, points, selectedPoint]);

  return (
    <section
      className={`${className} map`}
      ref={mapRef}
      style={{ 
        height: '500px', 
        width: '100%',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    />
  );
}

export { Map };