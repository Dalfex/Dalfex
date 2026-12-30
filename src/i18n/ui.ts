import type { Localized } from "./config";

/**
 * All site-chrome copy (everything except per-project text, which lives in
 * `src/data/projects.ts`). Each entry is a Localized string: { en, es }.
 *
 * Headings that mix the display serif font are split into parts so the
 * accent fragment can be wrapped in the serif span by the component.
 */
export const ui = {
  nav: {
    services: { en: "Services", es: "Servicios" } satisfies Localized,
    projects: { en: "Projects", es: "Proyectos" } satisfies Localized,
    about: { en: "About", es: "Nosotros" } satisfies Localized,
    contact: { en: "Contact", es: "Contacto" } satisfies Localized,
    cta: { en: "Start a project", es: "Inicia un proyecto" } satisfies Localized,
    openMenu: { en: "Open menu", es: "Abrir menú" } satisfies Localized,
    closeMenu: { en: "Close menu", es: "Cerrar menú" } satisfies Localized,
  },
  hero: {
    headingPre: { en: "We build our own products. ", es: "Creamos nuestros productos. " } satisfies Localized,
    headingAccent1: { en: "And yours", es: "Y también" } satisfies Localized,
    headingMid: { en: " ", es: " " } satisfies Localized,
    headingAccent2: { en: "too.", es: "el tuyo." } satisfies Localized,
    p1: {
      en: "A software studio in Colombia. Daclipy makes videos, Dabitu builds habits and DaLynk helps shops sell. If you have an idea, we design it, build it and launch it with you.",
      es: "Somos un estudio de software en Colombia. Daclipy hace videos, Dabitu crea hábitos y DaLynk ayuda a vender a los negocios. Si tienes una idea, la diseñamos, la construimos y la lanzamos contigo.",
    } satisfies Localized,
    ctaPrimary: { en: "Start a project", es: "Inicia un proyecto" } satisfies Localized,
    ctaSecondary: { en: "View projects", es: "Ver proyectos" } satisfies Localized,
  },
  services: {
    eyebrow: { en: "What we build", es: "Qué construimos" } satisfies Localized,
    // Heading: "{N} projects. <serif>One studio.</serif> We design, build, and ship."
    headingProjectsWord: { en: "projects.", es: "proyectos." } satisfies Localized,
    headingStudio: { en: "One studio.", es: "Un estudio." } satisfies Localized,
    headingTail: {
      en: "We design, build, and ship.",
      es: "Diseñamos, construimos y lanzamos.",
    } satisfies Localized,
  },
  projects: {
    eyebrow: { en: "Selected work", es: "Trabajo seleccionado" } satisfies Localized,
    headingPre: { en: "Projects we're ", es: "Proyectos que estamos " } satisfies Localized,
    headingAccent: { en: "building", es: "construyendo" } satisfies Localized,
  },
  about: {
    eyebrow: { en: "About Dalfex", es: "Sobre Dalfex" } satisfies Localized,
    quotePre: { en: 'We started ', es: 'Empezamos ' } satisfies Localized,
    quotePost: {
      en: " to build our own products. What we learn from them goes into yours.",
      es: " para hacer nuestros propios productos. Lo que aprendemos con ellos lo ponemos en el tuyo.",
    } satisfies Localized,
    attribution: {
      en: "Daniel Alférez, Founder",
      es: "Daniel Alférez, Fundador",
    } satisfies Localized,
  },
  contact: {
    eyebrow: { en: "Start a project", es: "Inicia un proyecto" } satisfies Localized,
    headingPre: { en: "Have an idea? ", es: "¿Tienes una idea? " } satisfies Localized,
    headingAccent: { en: "Let's make it real.", es: "Hagámosla realidad." } satisfies Localized,
    description: {
      en: "An online store, a mobile app or a tool with AI. Tell us what you need and we will tell you how we would build it.",
      es: "Una tienda en línea, una app o una herramienta con IA. Cuéntanos qué necesitas y te decimos cómo lo haríamos.",
    } satisfies Localized,
  },
  footer: {
    tagline1: { en: "Tech studio. Colombia.", es: "Estudio tecnológico. Colombia." } satisfies Localized,
    tagline2: {
      en: "AI, SaaS, Mobile, Automation.",
      es: "IA, SaaS, Móvil, Automatización.",
    } satisfies Localized,
    navigate: { en: "Navigate", es: "Navegar" } satisfies Localized,
    connect: { en: "Connect", es: "Conectar" } satisfies Localized,
    home: { en: "Home", es: "Inicio" } satisfies Localized,
    rights: { en: "All rights reserved.", es: "Todos los derechos reservados." } satisfies Localized,
    closing: {
      en: "Colombia · Building for the world",
      es: "Colombia · Construyendo para el mundo",
    } satisfies Localized,
  },
} as const;
