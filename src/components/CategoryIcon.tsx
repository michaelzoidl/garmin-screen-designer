import {
  Gauge,
  Route,
  Clock,
  Mountain,
  Heart,
  RotateCw,
  Zap,
  Navigation,
  Thermometer,
  BatteryFull,
  Map,
  Bike,
  Lightbulb,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Gauge,
  Route,
  Clock,
  Mountain,
  Heart,
  RotateCw,
  Zap,
  Navigation,
  Thermometer,
  BatteryFull,
  Map,
  Bike,
  Lightbulb,
  TrendingUp,
};

export function CategoryIcon({
  name,
  className,
  size = 16,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Icon = ICONS[name] ?? Gauge;
  return <Icon className={className} size={size} strokeWidth={2.2} />;
}
