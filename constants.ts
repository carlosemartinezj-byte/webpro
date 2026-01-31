import {
  Timer,
  Target,
  Wind,
  Droplets,
  ShieldCheck,
  Sprout
} from 'lucide-react';
import { ComparisonItem, ServiceItem } from './types';

export const CONFIG = {
  logoUrl: "https://i.postimg.cc/qR5n2cwh/SYNC-PARTY-7.png",
  heroImageUrl: "https://i.postimg.cc/vTKXXxxz/DJI-Agras-T50-2.webp",
  formDroneUrl: "https://i.postimg.cc/ZKrS6vHB/T50-whitepropeller-moving-20240322-080084-T50.webp",
  whatsappNumber: "+593985226265",
  displayEmail: "fumiagridron@gmail.com",
  formspreeId: "mreeyvzq",
  seoTitle: "FUMIAGRIDRON | Fumigacion Agricola en Ecuador",
  seoDescription: "FUMIAGRO Servicio de fumigación agrícola con drone, para todo tipo de cultivo. contáctanos: info@fumiagroec.com 0988713995."
};

export const CULTIVOS = [
  "Banano", "Arroz", "Maíz", "Cacao", "Café", "Flores", "Aguacate",
  "Palma Africana", "Caña de Azúcar", "Papa", "Pitahaya", "Teca / Balsa", "Otros"
];

export const PROVINCIAS = ["Guayas", "Los Ríos", "El Oro", "Manabí", "Esmeraldas", "Santa Elena", "Pichincha", "Loja", "Azuay"];

export const COMPARATIVA_VISUAL: ComparisonItem[] = [
  {
    icon: Timer,
    title: "Ahorro de Tiempo",
    subtitle: "Operatividad Inmediata",
    dron: { val: "Despegue en 2 min", percent: 95, color: "from-amber-400 to-amber-600" },
    trad: { val: "Logística Pesada", percent: 25, color: "bg-slate-300" }
  },
  {
    icon: Target,
    title: "Precisión",
    subtitle: "Margen de Error",
    dron: { val: "±2 cm (RTK)", percent: 98, color: "from-emerald-500 to-green-700" },
    trad: { val: "Avioneta (±10m)", percent: 35, color: "bg-slate-300" }
  },
  {
    icon: Wind,
    title: "Impacto Ambiental",
    subtitle: "Deriva y Emisiones",
    dron: { val: "Cero Emisiones", percent: 100, color: "from-cyan-400 to-blue-600" },
    trad: { val: "Combustión Fósil", percent: 20, color: "bg-slate-300" }
  }
];

export const SERVICES: ServiceItem[] = [
  {
    icon: Droplets,
    title: "Fumigación agrícola con Dron",
    description: "Aplicación a cualquier cultivo con drones agrícolas.",
    color: "eng-orange"
  },
  {
    icon: ShieldCheck,
    title: "Asesoría técnica",
    description: "Consultoría especializada para optimizar sus cultivos y monitoreo de precisión.",
    color: "eng-yellow"
  },
  {
    icon: Sprout,
    title: "Venta de insumos agrícolas",
    description: "Suministro de productos de alta calidad diseñados para optimizar el rendimiento de su producción agrícola.",
    color: "eng-cyan"
  }
];
