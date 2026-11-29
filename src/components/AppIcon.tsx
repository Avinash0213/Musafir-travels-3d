import {
  AlarmClock,
  Armchair,
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Bike,
  Bus,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flame,
  Handshake,
  Headphones,
  Image,
  IndianRupee,
  Map,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  MousePointerClick,
  Navigation,
  Phone,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Star,
  Tent,
  Ticket,
  User,
  Waves,
  Wind,
  X,
  XCircle,
  Zap,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  bolt: Zap,
  flash_on: Zap,
  electric_bolt: Zap,
  verified: BadgeCheck,
  verified_user: ShieldCheck,
  security: ShieldCheck,
  call: Phone,
  phone_in_talk: PhoneCall,
  person: User,
  menu: Menu,
  close: X,
  local_fire_department: Flame,
  pin_drop: MapPin,
  support_agent: Headphones,
  currency_rupee: IndianRupee,
  currency_exchange: RefreshCw,
  two_wheeler: Bike,
  kayaking: Waves,
  paragliding: Wind,
  directions_bus: Bus,
  cabin: Tent,
  arrow_forward: ArrowRight,
  arrow_back: ArrowLeft,
  schedule: Clock,
  alarm: AlarmClock,
  military_tech: Award,
  airline_seat_recline_extra: Armchair,
  cancel: XCircle,
  check_circle: CheckCircle2,
  check: Check,
  handshake: Handshake,
  touch_app: MousePointerClick,
  quickreply: MessageCircle,
  chat: MessageCircle,
  chat_bubble: MessageCircle,
  image: Image,
  star: Star,
  near_me: Navigation,
  expand_more: ChevronDown,
  local_activity: Ticket,
  confirmation_number: Ticket,
  terrain: Mountain,
  landscape: Mountain,
  map: Map,
};

interface AppIconProps {
  name: string;
  size?: number;
  className?: string;
  filled?: boolean;
  strokeWidth?: number;
}

export function AppIcon({
  name,
  size = 18,
  className = '',
  filled = false,
  strokeWidth = 2.1,
}: AppIconProps) {
  const IconComponent = ICON_MAP[name] ?? Mountain;
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      fill={filled ? 'currentColor' : 'none'}
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    />
  );
}
