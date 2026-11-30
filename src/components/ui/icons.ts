import ArrowRight from '@lucide/astro/icons/arrow-right';
import Boxes from '@lucide/astro/icons/boxes';
import Building from '@lucide/astro/icons/building';
import Car from '@lucide/astro/icons/car';
import Check from '@lucide/astro/icons/check';
import CircleCheck from '@lucide/astro/icons/circle-check';
import CircleX from '@lucide/astro/icons/circle-x';
import Clock from '@lucide/astro/icons/clock';
import Handshake from '@lucide/astro/icons/handshake';
import Headset from '@lucide/astro/icons/headset';
import LoaderCircle from '@lucide/astro/icons/loader-circle';
import Mail from '@lucide/astro/icons/mail';
import MapIcon from '@lucide/astro/icons/map';
import MapPin from '@lucide/astro/icons/map-pin';
import Menu from '@lucide/astro/icons/menu';
import MessageCircleMore from '@lucide/astro/icons/message-circle-more';
import Package from '@lucide/astro/icons/package';
import PackageCheck from '@lucide/astro/icons/package-check';
import Phone from '@lucide/astro/icons/phone';
import Route from '@lucide/astro/icons/route';
import ShieldCheck from '@lucide/astro/icons/shield-check';
import Truck from '@lucide/astro/icons/truck';
import Weight from '@lucide/astro/icons/weight';
import X from '@lucide/astro/icons/x';
import Zap from '@lucide/astro/icons/zap';

/** Ícones Lucide usados no site, referenciados por nome nos arquivos de src/data. */
export const icons = {
  'arrow-right': ArrowRight,
  boxes: Boxes,
  building: Building,
  car: Car,
  check: Check,
  'circle-check': CircleCheck,
  'circle-x': CircleX,
  clock: Clock,
  handshake: Handshake,
  headset: Headset,
  loader: LoaderCircle,
  mail: Mail,
  map: MapIcon,
  'map-pin': MapPin,
  menu: Menu,
  message: MessageCircleMore,
  package: Package,
  'package-fast': PackageCheck,
  phone: Phone,
  route: Route,
  'shield-check': ShieldCheck,
  truck: Truck,
  weight: Weight,
  x: X,
  zap: Zap,
} as const;

export type IconName = keyof typeof icons;
