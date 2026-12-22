import {
  Wind,
  Tv,
  Wifi,
  Bath,
  Droplets,
  DoorClosed,
  Bell,
  Waves,
  UtensilsCrossed,
  Sun,
  Eye,
  Compass,
} from 'lucide-react';

export function AmenityIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case 'ac':
      return <Wind className={className} aria-hidden="true" />;
    case 'tv':
      return <Tv className={className} aria-hidden="true" />;
    case 'wifi':
      return <Wifi className={className} aria-hidden="true" />;
    case 'bathroom':
      return <Bath className={className} aria-hidden="true" />;
    case 'water':
      return <Droplets className={className} aria-hidden="true" />;
    case 'wardrobe':
      return <DoorClosed className={className} aria-hidden="true" />;
    case 'room-service':
      return <Bell className={className} aria-hidden="true" />;
    case 'pool':
      return <Waves className={className} aria-hidden="true" />;
    case 'rooftop':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'open-air':
      return <Sun className={className} aria-hidden="true" />;
    case 'city-view':
      return <Eye className={className} aria-hidden="true" />;
    default:
      return <Compass className={className} aria-hidden="true" />;
  }
}
