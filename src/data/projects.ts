import {
  Film,
  Building2,
  Smartphone,
  Gamepad2,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Lang, Localized } from "../i18n/config";

/**
 * Single source of truth for the projects shown on the landing page.
 *
 * To hide a project from the site, flip its `enabled` flag to `false`.
 * Disabled projects disappear from every section (the "What we build" list,
 * the "Selected work" cards, and the project count in the heading) and never
 * ship in the build. Re-enable by setting `enabled: true`.
 *
 * Text fields are Localized ({ en, es }). When real product screenshots
 * exist, set `image` to the URL — otherwise the cards render a branded
 * gradient placeholder built from `color` + `icon` + `name`.
 */
export interface Project {
  /** Master visibility switch. `false` hides the project everywhere. */
  enabled: boolean;
  /** Product name (e.g. "DaLynk"). Also used as the tag chip. Not translated. */
  name: string;
  /** Product's own brand asset. Each mark keeps its native color and visual language. */
  logo?: string;
  /** One-line product descriptor used on the "Selected work" cards. */
  subtitle: Localized;
  /** lucide icon for the "What we build" service row and card placeholder. */
  icon: LucideIcon;
  /** Short service-style title for the "What we build" section. */
  serviceTitle: Localized;
  /** Phrase inside `serviceDescription` rendered in the display serif font. */
  accent: Localized;
  /** Service-oriented blurb for the "What we build" rows. */
  serviceDescription: Localized;
  /** Product-oriented description for the "Selected work" cards. */
  description: Localized;
  /** Tech stack chips. Not translated. */
  tags: string[];
  /** Lifecycle label. */
  status: Localized;
  /** Accent color used for the card placeholder / image overlay. */
  color: string;
  /** Optional real screenshot URL. When omitted, a branded placeholder shows. */
  image?: string;
  /** The product's own site, when it is open to the public. */
  url?: string;
}

export const projects: Project[] = [
  {
    enabled: true,
    name: "DaLynk",
    logo: "/project-logos/dalynk.svg",
    image: "/prints/project-dalynk.webp",
    subtitle: {
      en: "Business Management Platform",
      es: "Plataforma de gestión de negocios",
    },
    icon: Building2,
    serviceTitle: { en: "Business SaaS", es: "SaaS para negocios" },
    accent: { en: "builders", es: "que escalan" },
    serviceDescription: {
      en: "E-commerce, clinic scheduling, inventory, payments — modular tools for builders scaling fast in Colombia and beyond.",
      es: "E-commerce, agenda de citas, inventario, pagos — herramientas modulares para negocios que escalan rápido en Colombia y más allá.",
    },
    description: {
      en: "Modular multi-tenant SaaS for Colombian businesses. E-commerce, clinic booking, WhatsApp integration, payments — one dashboard.",
      es: "SaaS multi-tenant modular para negocios colombianos. E-commerce, reservas de citas, WhatsApp, pagos — un solo panel.",
    },
    tags: ["Next.js", "NestJS", "PostgreSQL"],
    status: { en: "In Development", es: "En desarrollo" },
    color: "#051A24",
  },
  {
    enabled: true,
    name: "Daclipy",
    url: "https://daclipy.com",
    logo: "/project-logos/daclipy.png",
    image: "/prints/project-daclipy.webp",
    subtitle: { en: "Videos for your channel, made with AI", es: "Videos para tu canal, hechos con IA" },
    icon: Film,
    serviceTitle: { en: "AI Video Creation", es: "Creación de video con IA" },
    accent: { en: "ready to post", es: "listo para publicar" },
    serviceDescription: {
      en: "Write an idea and get a video ready to post: script, voice, 2D or 3D pictures and music, with an editor to change whatever you want.",
      es: "Escribe una idea y recibe un video listo para publicar: guion, voz, imágenes en 2D o 3D y música, con un editor para cambiar lo que quieras.",
    },
    description: {
      en: "Turn an idea into a finished video for YouTube, TikTok and other networks. It designs your channel, writes the script, adds the voice and draws every scene in 2D or 3D.",
      es: "Convierte una idea en un video terminado para YouTube, TikTok y otras redes. Diseña tu canal, escribe el guion, pone la voz y dibuja cada escena en 2D o 3D.",
    },
    tags: ["Next.js", "NestJS", "Three.js", "Python"],
    status: { en: "Live", es: "Disponible" },
    color: "#16324A",
  },
  {
    enabled: true,
    name: "Dabitu",
    url: "https://dabitu.dalfex.com",
    logo: "/project-logos/dabitu.webp",
    image: "/prints/project-dabitu.webp",
    subtitle: { en: "Habits & Personal Finance", es: "Hábitos y finanzas personales" },
    icon: Smartphone,
    serviceTitle: { en: "Habit Tracking & Finance", es: "Hábitos y finanzas" },
    accent: { en: "self-improvement", es: "crecimiento personal" },
    serviceDescription: {
      en: "Offline-first mobile app for self-improvement. Daily habit streaks, gym, meditation, and personal finance — all in your pocket.",
      es: "App móvil offline-first para tu crecimiento personal. Rachas de hábitos, gym, meditación y finanzas personales — todo en tu bolsillo.",
    },
    description: {
      en: "Track daily habits with streaks and build financial awareness. Offline-first mobile app designed for self-improvement.",
      es: "Registra hábitos diarios con rachas y mejora tu conciencia financiera. App móvil offline-first diseñada para el crecimiento personal.",
    },
    tags: ["Swift", "SwiftUI", "GRDB"],
    status: { en: "MVP Ready", es: "MVP listo" },
    color: "#33261A",
  },
  {
    // Paused — not sure we'll continue this one yet. Hidden from the landing.
    enabled: false,
    name: "Dancet",
    subtitle: { en: "Social Discovery for Dancers", es: "Descubrimiento social para bailarines" },
    icon: Users,
    serviceTitle: { en: "Social Discovery", es: "Descubrimiento social" },
    accent: { en: "perfect partner", es: "pareja perfecta" },
    serviceDescription: {
      en: "Find your perfect partner for dancing at bars and clubs. Real-time matching by skill level, dance style, and venue location.",
      es: "Encuentra tu pareja perfecta para bailar en bares y clubes. Match en tiempo real por nivel, estilo de baile y ubicación.",
    },
    description: {
      en: "Find your perfect dance partner at bars and clubs. Real-time matching by skill, style, and venue location.",
      es: "Encuentra tu pareja de baile perfecta en bares y clubes. Match en tiempo real por habilidad, estilo y lugar.",
    },
    tags: ["React Native", "Supabase", "PostGIS"],
    status: { en: "In Development", es: "En desarrollo" },
    color: "#273C46",
  },
  {
    // Paused — not sure we'll continue this one yet. Hidden from the landing.
    enabled: false,
    name: "DaDaBatt",
    subtitle: { en: "Card Battle Game", es: "Juego de batalla de cartas" },
    icon: Gamepad2,
    serviceTitle: { en: "Mobile Gaming", es: "Juegos móviles" },
    accent: { en: "collect and battle", es: "colecciona y batalla" },
    serviceDescription: {
      en: "Collect and battle with cards across multiple game modes. Daily rewards, leveling, and haptic-driven gameplay built for mobile.",
      es: "Colecciona y batalla con cartas en múltiples modos de juego. Recompensas diarias, niveles y jugabilidad con vibración hecha para móvil.",
    },
    description: {
      en: "Collect cards and battle across multiple game modes. Daily rewards, leveling system, and haptic-driven gameplay in a mobile-first experience.",
      es: "Colecciona cartas y batalla en múltiples modos. Recompensas diarias, sistema de niveles y jugabilidad con vibración en una experiencia mobile-first.",
    },
    tags: ["React Native", "Expo", "Zustand"],
    status: { en: "In Development", es: "En desarrollo" },
    color: "#0D212C",
  },
];

/** Projects currently visible on the site (respects the `enabled` flag). */
export const enabledProjects = projects.filter((p) => p.enabled);

// Re-exported for convenience so components can import from one place.
export type { Lang };
