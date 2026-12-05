/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DE LA INVITACIÓN — Hannah (Pikachu)
 * ─────────────────────────────────────────────────────────────
 *  TODO el contenido editable de la invitación vive aquí.
 *  Los componentes NUNCA contienen datos del evento.
 *
 *  ⚠️ DATOS PENDIENTES: deja "" o null donde no haya información
 *  confirmada. La invitación mostrará "Próximamente confirmaremos
 *  los detalles" automáticamente. NO inventar datos.
 * ─────────────────────────────────────────────────────────────
 */

export type LocationMode = "primary" | "secondary" | "pending";

export interface Photo {
  src: string;
  alt: string;
}

export const invitation = {
  childName: "Hannah",
  age: 7,

  event: {
    /** Fecha del evento en formato ISO "2026-12-20". "" = por definir */
    date: "2026-12-20",
    /** Hora del evento. "" = por definir */
    time: "9:00 am",
    /** Nombre del salón o lugar. "" = por definir */
    locationName: "Rancho Los Mandarinos",
    /** Dirección textual. "" = por definir */
    address: "San Carlos, Alajuela, Costa Rica",
    /** URL directa de Google Maps del lugar. "" = por definir */
    mapsUrl: "https://www.google.com/maps?q=10.3436537,-84.2916935&z=17&hl=es",
    /** URL directa de Waze. "" = se construye desde coordenadas si existen */
    wazeUrl: "",
    /** Coordenadas para construir la URL de Waze. null = por definir */
    latitude: 10.3436537 as number | null,
    longitude: -84.2916935 as number | null,
  },

  /**
   * Ubicación activa:
   *  - "pending"   → muestra "Ubicación por confirmar"
   *  - "primary"   → usa primaryLocation (Google Maps directo)
   *  - "secondary" → usa secondaryLocation (GPS)
   */
  activeLocation: "primary" as LocationMode,

  primaryLocation: {
    mapsUrl: "https://www.google.com/maps?q=10.3436537,-84.2916935&z=17&hl=es",
    label: "Ver en Google Maps",
  },

  secondaryLocation: {
    mapsUrl: "https://maps.google.com/?q=10.3436537,-84.2916935",
    label: "Ver ubicación GPS",
  },

  rsvp: {
    /** Número de WhatsApp con código de país, sin "+", espacios ni guiones.
     *  Ej. "50661969427". "" = confirmación deshabilitada temporalmente */
    whatsappNumber: "50689610814",
    /** Máximo de personas por confirmación */
    maxGuests: 6,
    /** Fecha límite de confirmación en ISO "2026-12-16".
     *  Después de esta fecha el formulario se cierra solo. "" = sin límite */
    rsvpDeadline: "2026-12-16",
    /** URL del Web App de Apps Script (termina en /exec).
     *  "" = envío directo al Sheet deshabilitado (solo WhatsApp) */
    sheetsEndpoint:
      "https://script.google.com/macros/s/AKfycbxlP5GpWsV-LZbEoC3MGE8aefOhWBXfvxALT0NL6tfQoIKMJl2y-2iRjpu3TMi3KmSf/exec",
  },

  music: {
    enabled: true,
    /** Música vía YouTube IFrame API (reproductor invisible).
     *  Solo el ID del video, ej. "tFK2Y_p7MwM".
     *  Suena tras pulsar "Abrir invitación" (política de autoplay). */
    /** Canción 1: portada con la Pokébola. Suena con el primer toque. */
    heroVideoId: "7R2Wdg_rNQU",
    /** Canción 2: mientras se lee la invitación (reemplaza a la 1 al abrir). */
    invitationVideoId: "LznJmn3Dv6M",
  },

  /** Fotografías de Hannah. Archivos en public/images/.
   *  01 → TrainerCard · 02 → AgeHighlight · 03–05 → Gallery (Pokédex) · 06–07 → libres */
  photos: [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    src: `${import.meta.env.BASE_URL}images/hannah-0${n}.${n <= 4 ? "jpg" : "jpeg"}`,
    alt: "Hannah",
  })) as Photo[],

  /** Stickers animados: archivos GIF en public/images/gifs/. Vacío "" = no se muestra. */
  gifs: {
    welcome: "pikachu-welcome.gif",
    run: "pikachu-run.gif",
    closing: "pikachu-closing.gif",
  },

  trainer: {
    title: "Tarjeta de entrenadora",
    type: "Eléctrica",
    id: "No. 20-12-26",
    footer: "Entrenadora de corazones · Misión: ¡celebrar!",
    stats: [
      { label: "Energía", value: 100, tone: "hp-green" },
      { label: "Alegría", value: 100, tone: "hp-yellow" },
      { label: "Travesura", value: 92, tone: "hp-yellow" },
      { label: "Valentía", value: 96, tone: "hp-pink" },
      { label: "Ternura", value: 100, tone: "hp-lilac" },
    ],
  },

  /** Todos los textos de la invitación — editables */
  texts: {
    heroSubtitle: "¡Un Pikachu salvaje de 7 años ha aparecido!",
    heroButton: "¡Atrápame!",

    envelopeHint: "Una invitación especial para ti",
    letterIntro: "¡La aventura está por comenzar!",
    scrollHint: "desliza",

    ageKicker: "¡Nivel desbloqueado!",
    ageSuffix: "años de energía",

    welcomeTitle: "¡Una chispa que llegó a iluminar nuestras vidas!",
    welcomeMessage:
      "¡Un Pikachu salvaje de 7 años ha aparecido! La aventura apenas comienza y necesitamos a los mejores entrenadores para celebrar. ¡No faltes a esta fiesta llena de energía y diversión!",

    soundHint: "🔊 Con música · sube el volumen",
    galleryCaptions: [
      "¡Sonrisa eléctrica!",
      "Impactrueno de alegría",
      "Modo travesura activado",
      "Nivel de ternura: máximo",
    ],

    galleryTitle: "Recuerdos electrizantes",
    gallerySubtitle: "Cada sonrisa suya es una descarga de alegría en nuestro corazón",

    eventTitle: "Un día para celebrar",
    pendingDetails: "Próximamente confirmaremos los detalles.",

    countdownTitle: "Cuenta regresiva",
    countdownPending: "Pronto comenzará nuestra cuenta regresiva.",
    countdownToday: "¡HOY CELEBRAMOS A HANNAH! ⚡",
    countdownPast: "Gracias por haber sido parte de este día tan especial.",

    locationTitle: "¿Dónde será la celebración?",
    locationPending: "La ubicación será confirmada próximamente.",

    tipsTitle: "Un consejito de entrenador",
    tipsPool: "El lugar cuenta con piscina, así que ven preparados para mojarse 💦",

    rsvpTitle: "¿Nos acompañas?",
    rsvpSubtitle: "Confirma antes del miércoles 16 de diciembre",
    rsvpButton: "Confirmar asistencia",
    rsvpPending: "La confirmación estará disponible muy pronto ⚡",
    rsvpClosed: "La confirmación ya cerró ⚡ ¡Gracias por todo el cariño!",

    closingTitle: "Gracias por acompañarnos a celebrar",
    closingMessage: "Tu presencia hará que este día sea aún más especial.",
    closingTagline: "Hannah — 7 años",
  },
};

/** URL de Waze: usa la directa si existe, si no construye desde coordenadas */
export function getWazeUrl(): string {
  if (invitation.event.wazeUrl) return invitation.event.wazeUrl;
  const { latitude, longitude } = invitation.event;
  if (latitude !== null && longitude !== null) {
    return `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`;
  }
  return "";
}

/** URL de Google Maps según la ubicación activa */
export function getActiveMapsUrl(): string {
  switch (invitation.activeLocation) {
    case "primary":
      return invitation.primaryLocation.mapsUrl;
    case "secondary":
      return invitation.secondaryLocation.mapsUrl;
    default:
      return invitation.event.mapsUrl;
  }
}
