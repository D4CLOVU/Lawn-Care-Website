/**
 * ============================================================================
 * SITE CONFIG — everything you'll ever need to edit lives in this one file.
 * ============================================================================
 *
 * To customize this site for your business:
 *   1. Update CONTACT below with your real phone number.
 *   2. Update NEIGHBORHOODS with the areas you serve.
 *   3. Update SERVICES with your real services and prices.
 *   4. Replace the 4 files in /public/images/gallery/ with real photos
 *      (keep the same file names, or update GALLERY below to match).
 *   5. Update TEXT.en and TEXT.es with your own wording — every English
 *      string has a matching Spanish string right below it.
 *
 * Nothing outside this file needs to change for a content update.
 */

// ---------------------------------------------------------------------------
// 1. CONTACT INFO
// ---------------------------------------------------------------------------
export const CONTACT = {
  // Digits only (with country code, no spaces/dashes/parens) — used to build
  // the tap-to-call and tap-to-text links.
  phoneRaw: "12109809212",
  // How the phone number is displayed on the page.
  phoneDisplay: "(210) 980-9212",
};

// ---------------------------------------------------------------------------
// 2. NEIGHBORHOODS SERVED (shown in the footer)
// ---------------------------------------------------------------------------
export const NEIGHBORHOODS = [
  "Alamo Heights",
  "Stone Oak",
  "Terrell Hills",
  "Northwest Side",
  "Helotes",
  "Boerne",
  "Schertz",
  "Universal City",
];

// ---------------------------------------------------------------------------
// 3. SERVICES & PRICES
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    name: { en: "Lawn Mowing", es: "Corte de Pasto" },
    description: {
      en: "Mowing, edging, and blowing off walkways and driveways.",
      es: "Corte, bordeado y limpieza de banquetas y entradas.",
    },
    price: { en: "Starting at $55", es: "Desde $55" },
  },
  {
    name: { en: "Edging & Trimming", es: "Bordeado y Recorte" },
    description: {
      en: "Clean edges along walkways, driveways, and flower beds.",
      es: "Bordes limpios en banquetas, entradas y jardines.",
    },
    price: { en: "Starting at $35", es: "Desde $35" },
  },
  {
    name: { en: "Weed Control", es: "Control de Maleza" },
    description: {
      en: "Spot treatment to keep weeds out of your lawn and beds.",
      es: "Tratamiento localizado para eliminar la maleza.",
    },
    price: { en: "Starting at $30", es: "Desde $30" },
  },
  {
    name: { en: "Yard Cleanup", es: "Limpieza de Jardín" },
    description: {
      en: "Leaf and debris removal, bagged and hauled away.",
      es: "Recolección de hojas y ramas del jardín; los embolsamos y nos los llevamos.",
    },
    price: { en: "Starting at $90", es: "Desde $90" },
  },
];

// ---------------------------------------------------------------------------
// 4. GALLERY PHOTOS
// ---------------------------------------------------------------------------
// Replace the files in /public/images/gallery/ with real photos of your
// work (same file names), or change the "src" paths below to match new
// file names. Keep exactly 4 for the layout, or add/remove entries freely.
export const GALLERY = [
  {
    src: "/images/gallery/photo-1.svg",
    alt: { en: "Freshly mowed lawn", es: "Pasto recién cortado" },
  },
  {
    src: "/images/gallery/photo-2.svg",
    alt: { en: "Clean edging along a driveway", es: "Bordeado limpio junto a la entrada" },
  },
  {
    src: "/images/gallery/photo-3.svg",
    alt: { en: "Before and after yard cleanup", es: "Jardín antes y después de la limpieza" },
  },
  {
    src: "/images/gallery/photo-4.svg",
    alt: { en: "Lawn care truck and equipment", es: "Camioneta y equipo de jardinería" },
  },
];

// ---------------------------------------------------------------------------
// 5. TEXT CONTENT — English (en) and Spanish (es)
// ---------------------------------------------------------------------------
export const TEXT = {
  en: {
    businessName: "Alamo Lawn Care",
    tagline: "Reliable mobile lawn care in San Antonio",

    callButton: "Call Now",
    textButton: "Text Us",

    heroHeadline: "San Antonio's Reliable Lawn Care",
    heroSubheadline:
      "Mowing, edging, and cleanup for homes across San Antonio. Call or text for a free quote.",

    servicesHeading: "Services & Pricing",
    servicesNote: "Final price depends on lawn size — call or text for an exact quote.",

    galleryHeading: "Our Work",

    aboutHeading: "About Us",
    aboutParagraphs: [
      "We're a locally owned, mobile lawn care crew serving San Antonio and the surrounding area. No office, no hassle — we come to you.",
      "We show up on time, do the job right, and treat every yard like our own. Give us a call and see the difference.",
    ],

    footerAreasHeading: "Areas We Serve",
    footerCallLabel: "Call or text",
  },
  es: {
    businessName: "Alamo Lawn Care",
    tagline: "Cuidado de pasto confiable, a domicilio, en San Antonio",

    callButton: "Llamar",
    textButton: "Mandar Mensaje",

    heroHeadline: "Cuidado de Pasto Confiable en San Antonio",
    heroSubheadline:
      "Corte, bordeado y limpieza para casas en todo San Antonio. Llame o mande un mensaje para una cotización gratis.",

    servicesHeading: "Servicios y Precios",
    servicesNote:
      "El precio final depende del tamaño del pasto — llame o mande un mensaje para una cotización exacta.",

    galleryHeading: "Nuestro Trabajo",

    aboutHeading: "Sobre Nosotros",
    aboutParagraphs: [
      "Somos un equipo local que da servicio de jardinería a domicilio en San Antonio y sus alrededores. Sin oficina, sin complicaciones — vamos a su casa.",
      "Llegamos a tiempo, hacemos bien el trabajo y tratamos cada jardín como si fuera nuestro. Llámenos y vea la diferencia.",
    ],

    footerAreasHeading: "Áreas Que Atendemos",
    footerCallLabel: "Llame o mande un mensaje",
  },
} as const;

export type Lang = keyof typeof TEXT;
