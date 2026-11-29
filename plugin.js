/// <reference path="./kino.d.ts" />

const DEFAULT_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
  "Referer": "https://www.vix.com/",
  "Origin": "https://www.vix.com"
};

const CATEGORIES = [
  { id: "top", title: "TOP" },
  { id: "noticias", title: "Noticias" },
  { id: "deportes", title: "Deportes" }
];

const CHANNELS = [
  // --- CATEGORÍA: TOP ---
  {
    id: "top-Noticias-Univision-24-7",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Noticias-Univision-24-7",
    title: "Noticias Univision 24/7",
    category: "top",
    resolve: true
  },
  {
    id: "top-Z005",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Z005",
    title: "Canal ViX Z005",
    category: "top",
    resolve: true
  },
  {
    id: "top-Zona_TUDN_MX",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Zona_TUDN_MX",
    title: "Zona TUDN MX",
    category: "top",
    resolve: true
  },
  {
    id: "top-Z159",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Z159",
    title: "Canal ViX Z159",
    category: "top",
    resolve: true
  },
  {
    id: "top-Z033",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Z033",
    title: "Canal ViX Z033",
    category: "top",
    resolve: true
  },
  {
    id: "top-Amores_que_Fuimos",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Amores_que_Fuimos",
    title: "Amores que Fuimos",
    category: "top",
    resolve: true
  },
  {
    id: "top-Z050",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Z050",
    title: "Canal ViX Z050",
    category: "top",
    resolve: true
  },
  {
    id: "top-Z071",
    ref: "https://vix.com/es-es/canales/top/channel-callsign-Z071",
    title: "Canal ViX Z071",
    category: "top",
    resolve: true
  },

  // --- CATEGORÍA: NOTICIAS ---
  {
    id: "noticias-ForoTV-LATAM",
    ref: "https://vix.com/es-es/canales/noticias/channel-callsign-ForoTV-LATAM",
    title: "Foro TV",
    category: "noticias",
    resolve: true
  },
  {
    id: "noticias-N_Plus_MEX",
    ref: "https://vix.com/es-es/canales/noticias/channel-callsign-N_Plus_MEX",
    title: "N+ México",
    category: "noticias",
    resolve: true
  },
  {
    id: "noticias-N_Plus_Guadalajara",
    ref: "https://vix.com/es-es/canales/noticias/channel-callsign-N_Plus_Guadalajara",
    title: "N+ Guadalajara",
    category: "noticias",
    resolve: true
  },
  {
    id: "noticias-Noticias_Monterrey",
    ref: "https://vix.com/es-es/canales/noticias/channel-callsign-Noticias_Monterrey",
    title: "Noticias Monterrey",
    category: "noticias",
    resolve: true
  },
  {
    id: "noticias-Noticias-Univision-24-7",
    ref: "https://vix.com/es-es/canales/noticias/channel-callsign-Noticias-Univision-24-7",
    title: "Noticias Univision 24/7",
    category: "noticias",
    resolve: true
  },
  {
    id: "noticias-NMAS_MEDIA_TIM",
    ref: "https://vix.com/es-es/canales/noticias/channel-callsign-NMAS_MEDIA_TIM",
    title: "N+ Media",
    category: "noticias",
    resolve: true
  },

  // --- CATEGORÍA: DEPORTES ---
  {
    id: "deportes-Zona_TUDN_MX",
    ref: "https://vix.com/es-es/canales/deportes/channel-callsign-Zona_TUDN_MX",
    title: "Zona TUDN MX",
    category: "deportes",
    resolve: true
  },
  {
    id: "deportes-Top_BARCA_Spanish",
    ref: "https://vix.com/es-es/canales/deportes/channel-callsign-Top_BARCA_Spanish",
    title: "Top Barça",
    category: "deportes",
    resolve: true
  },
  {
    id: "deportes-Z180",
    ref: "https://vix.com/es-es/canales/deportes/channel-callsign-Z180",
    title: "Canal ViX Z180",
    category: "deportes",
    resolve: true
  },
  {
    id: "deportes-RedBullTV",
    ref: "https://vix.com/es-es/canales/deportes/channel-callsign-RedBullTV",
    title: "Red Bull TV",
    category: "deportes",
    resolve: true
  },
  {
    id: "deportes-El_Ritmo_del_Jaripeo",
    ref: "https://vix.com/es-es/canales/deportes/channel-callsign-El_Ritmo_del_Jaripeo",
    title: "El Ritmo del Jaripeo",
    category: "deportes",
    resolve: true
  }
];

export async function liveCategories() {
  return CATEGORIES;
}

export async function liveChannels(params) {
  const categoryId = typeof params === "string" ? params : params?.categoryId;
  const items = !categoryId
    ? CHANNELS
    : CHANNELS.filter((ch) => ch.category === categoryId);
  return { items };
}

export async function liveSearch(params) {
  const raw = typeof params === "string" ? params : (params?.query ?? params?.q ?? "");
  const q = String(raw).toLowerCase().trim();
  const seen = new Set();
  const items = CHANNELS.filter((ch) => {
    if (!ch.title.toLowerCase().includes(q)) return false;
    if (seen.has(ch.title)) return false;
    seen.add(ch.title);
    return true;
  });
  return { items };
}

export async function resolve(ref) {
  const hit = await kino.browser.capture(ref, {
    match: "\\.m3u8",
    timeoutMs: 15000
  });

  if (!hit?.url) {
    throw kino.error("not_found", {
      userMessage: "No se pudo obtener el stream del canal o requiere DRM."
    });
  }

  return {
    url: hit.url,
    headers: DEFAULT_HEADERS
  };
}
