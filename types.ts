import { LucideIcon } from 'lucide-react';

export interface ComparisonItem {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  dron: {
    val: string;
    percent: number;
    color: string;
  };
  trad: {
    val: string;
    percent: number;
    color: string;
  };
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export interface Point {
  x: number;
  originX: number;
  y: number;
  originY: number;
  active: number;
  circle: {
    radius: number;
  };
  closest?: Point[];
}
