const DESKTOP_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const DEFAULT_HEADERS = {
  "User-Agent": DESKTOP_UA,
  "Referer": "https://www.vix.com/",
  "Origin": "https://www.vix.com",
  "Accept-Language": "es-MX,es;q=0.9"
};

const CATEGORIES = [
  { id: "top", title: "TOP", country: "MX", genre: "tv" },
  { id: "noticias", title: "Noticias", country: "MX", genre: "news" },
  { id: "deportes", title: "Deportes", country: "MX", genre: "sports" }
];

const CHANNELS = [
  // --- CATEGORÍA: TOP ---
  {
    id: "top-Noticias-Univision-24-7",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Noticias-Univision-24-7",
    title: "Noticias Univision 24/7",
    categoryId: "top"
  },
  {
    id: "top-Z005",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Z005",
    title: "Canal ViX Z005",
    categoryId: "top"
  },
  {
    id: "top-Zona_TUDN_MX",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Zona_TUDN_MX",
    title: "Zona TUDN MX",
    categoryId: "top"
  },
  {
    id: "top-Z159",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Z159",
    title: "Canal ViX Z159",
    categoryId: "top"
  },
  {
    id: "top-Z033",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Z033",
    title: "Canal ViX Z033",
    categoryId: "top"
  },
  {
    id: "top-Amores_que_Fuimos",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Amores_que_Fuimos",
    title: "Amores que Fuimos",
    categoryId: "top"
  },
  {
    id: "top-Z050",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Z050",
    title: "Canal ViX Z050",
    categoryId: "top"
  },
  {
    id: "top-Z071",
    ref: "https://www.vix.com/es-es/canales/top/channel-callsign-Z071",
    title: "Canal ViX Z071",
    categoryId: "top"
  },

  // --- CATEGORÍA: NOTICIAS ---
  {
    id: "noticias-ForoTV-LATAM",
    ref: "https://www.vix.com/es-es/canales/noticias/channel-callsign-ForoTV-LATAM",
    title: "Foro TV",
    categoryId: "noticias"
  },
  {
    id: "noticias-N_Plus_MEX",
    ref: "https://www.vix.com/es-es/canales/noticias/channel-callsign-N_Plus_MEX",
    title: "N+ México",
    categoryId: "noticias"
  },
  {
    id: "noticias-N_Plus_Guadalajara",
    ref: "https://www.vix.com/es-es/canales/noticias/channel-callsign-N_Plus_Guadalajara",
    title: "N+ Guadalajara",
    categoryId: "noticias"
  },
  {
    id: "noticias-Noticias_Monterrey",
    ref: "https://www.vix.com/es-es/canales/noticias/channel-callsign-Noticias_Monterrey",
    title: "Noticias Monterrey",
    categoryId: "noticias"
  },
  {
    id: "noticias-Noticias-Univision-24-7",
    ref: "https://www.vix.com/es-es/canales/noticias/channel-callsign-Noticias-Univision-24-7",
    title: "Noticias Univision 24/7",
    categoryId: "noticias"
  },
  {
    id: "noticias-NMAS_MEDIA_TIM",
    ref: "https://www.vix.com/es-es/canales/noticias/channel-callsign-NMAS_MEDIA_TIM",
    title: "N+ Media",
    categoryId: "noticias"
  },

  // --- CATEGORÍA: DEPORTES ---
  {
    id: "deportes-Zona_TUDN_MX",
    ref: "https://www.vix.com/es-es/canales/deportes/channel-callsign-Zona_TUDN_MX",
    title: "Zona TUDN MX",
    categoryId: "deportes"
  },
  {
    id: "deportes-Top_BARCA_Spanish",
    ref: "https://www.vix.com/es-es/canales/deportes/channel-callsign-Top_BARCA_Spanish",
    title: "Top Barça",
    categoryId: "deportes"
  },
  {
    id: "deportes-Z180",
    ref: "https://www.vix.com/es-es/canales/deportes/channel-callsign-Z180",
    title: "Canal ViX Z180",
    categoryId: "deportes"
  },
  {
    id: "deportes-RedBullTV",
    ref: "https://www.vix.com/es-es/canales/deportes/channel-callsign-RedBullTV",
    title: "Red Bull TV",
    categoryId: "deportes"
  },
  {
    id: "deportes-El_Ritmo_del_Jaripeo",
    ref: "https://www.vix.com/es-es/canales/deportes/channel-callsign-El_Ritmo_del_Jaripeo",
    title: "El Ritmo del Jaripeo",
    categoryId: "deportes"
  }
];

const VOD_SECTIONS = [
  { id: "peliculas", title: "ViX — Películas Gratis", url: "https://www.vix.com/es-es/peliculas", defaultKind: "movie" },
  { id: "series", title: "ViX — Series Gratis", url: "https://www.vix.com/es-es/series", defaultKind: "series" },
  { id: "novelas", title: "ViX — Novelas Gratis", url: "https://www.vix.com/es-es/novelas", defaultKind: "series" }
];

function decodeHtml(str) {
  return String(str || "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\u002F/g, "/")
    .trim();
}

function slugToTitle(slug) {
  return decodeURIComponent(String(slug || ""))
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function normalizeVixUrl(href) {
  if (!href) return null;
  let u = decodeHtml(href);
  if (u.startsWith("//")) u = "https:" + u;
  else if (u.startsWith("/")) u = "https://www.vix.com" + u;
  u = u.replace("://vix.com/", "://www.vix.com/");
  return u;
}

function detectVodKind(url, fallbackKind = "movie") {
  const u = String(url || "").toLowerCase();
  if (u.includes("/series") || u.includes("/novela") || u.includes("series-") || u.includes("novela-")) {
    return "series";
  }
  if (u.includes("/pelicula") || u.includes("movie-")) {
    return "movie";
  }
  return fallbackKind;
}

function extractItemsFromNextData(html, defaultKind = "movie") {
  const items = [];
  const seen = new Set();
  const m = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  if (!m) return items;

  try {
    const data = JSON.parse(m[1]);
    const stack = [data];
    while (stack.length > 0 && items.length < 60) {
      const node = stack.pop();
      if (!node || typeof node !== "object") continue;

      if (Array.isArray(node)) {
        for (let i = node.length - 1; i >= 0; i--) stack.push(node[i]);
        continue;
      }

      // Buscar objetos típicos de contenido en ViX (title + slug/url/id)
      const rawUrl = node.url || node.href || node.canonicalUrl || node.webUrl || node.path;
      const rawTitle = node.title || node.name || node.headline;
      const isPremiumOnly = node.tier === "SVOD" || node.entitlement === "SVOD" || node.isPremium === true;

      if (!isPremiumOnly && typeof rawUrl === "string" && /\/(detail|video|peliculas|series|novelas)\//i.test(rawUrl)) {
        const fullUrl = normalizeVixUrl(rawUrl);
        if (fullUrl && !seen.has(fullUrl) && !fullUrl.includes("/canales/")) {
          seen.add(fullUrl);
          const poster =
            node.poster ||
            node.posterUrl ||
            node.image ||
            node.imageUrl ||
            (node.images && (node.images.poster || node.images.vertical || node.images.thumbnail)) ||
            undefined;
          const title = decodeHtml(rawTitle) || slugToTitle(fullUrl.split("/").pop());
          const kind = detectVodKind(fullUrl, node.type === "SERIES" ? "series" : defaultKind);
          const id = "vod-" + fullUrl.replace(/[^a-z0-9]/gi, "").slice(-24);
          items.push({
            id,
            ref: fullUrl,
            title,
            kind,
            ...(poster ? { poster: normalizeVixUrl(poster) } : {})
          });
        }
      }

      for (const k of Object.keys(node)) {
        const val = node[k];
        if (val && typeof val === "object") stack.push(val);
      }
    }
  } catch (e) {
    kino.log("Error parseando __NEXT_DATA__:", String(e));
  }
  return items;
}

function extractItemsFromHtml(html, defaultKind = "movie") {
  const fromJson = extractItemsFromNextData(html, defaultKind);
  if (fromJson.length > 0) return fromJson;

  const items = [];
  const seen = new Set();
  const anchorRegex = /<a\b[^>]*href=["']([^"']*\/(?:detail|video)\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRegex.exec(html)) !== null && items.length < 50) {
    const fullUrl = normalizeVixUrl(match[1]);
    if (!fullUrl || seen.has(fullUrl) || fullUrl.includes("/canales/")) continue;

    const inner = match[2];
    const altMatch = inner.match(/alt=["']([^"']+)["']/i);
    const imgMatch = inner.match(/<img[^>]+src=["']([^"']+)["']/i);
    const textOnly = decodeHtml(inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
    const title = decodeHtml(altMatch ? altMatch[1] : textOnly) || slugToTitle(fullUrl.split("/").pop());

    if (!title || title.length < 2) continue;
    seen.add(fullUrl);

    const id = "vod-" + fullUrl.replace(/[^a-z0-9]/gi, "").slice(-24);
    items.push({
      id,
      ref: fullUrl,
      title,
      kind: detectVodKind(fullUrl, defaultKind),
      ...(imgMatch && imgMatch[1] ? { poster: normalizeVixUrl(imgMatch[1]) } : {})
    });
  }
  return items;
}

async function fetchVodCatalog(sectionUrl, defaultKind = "movie") {
  try {
    const res = await kino.fetch(sectionUrl, {
      headers: DEFAULT_HEADERS
    });
    const html = typeof res === "string" ? res : await res.text();
    const parsed = extractItemsFromHtml(html, defaultKind);
    kino.log(`Catálogo ${sectionUrl}: ${parsed.length} títulos encontrados`);
    return parsed;
  } catch (err) {
    kino.log(`Error cargando catálogo ${sectionUrl}:`, String(err));
    return [];
  }
}

function buildStreamResult(streamUrl, capturedHeaders) {
  const isDash = /\.mpd(\?|$)/i.test(streamUrl);
  const headers = {
    "Referer": "https://www.vix.com/",
    "Origin": "https://www.vix.com",
    "User-Agent": (capturedHeaders && (capturedHeaders["User-Agent"] || capturedHeaders["user-agent"])) || DESKTOP_UA
  };
  const cookie = capturedHeaders && (capturedHeaders["Cookie"] || capturedHeaders["cookie"]);
  if (cookie) headers["Cookie"] = cookie;

  return {
    url: streamUrl,
    mime: isDash ? "application/dash+xml" : "application/vnd.apple.mpegurl",
    headers
  };
}

export async function home() {
  const rows = [];

  // 1. Filas de Canales en Vivo (FAST)
  for (const cat of CATEGORIES) {
    rows.push({
      id: `vix-live-${cat.id}`,
      title: `ViX En Vivo — ${cat.title}`,
      items: CHANNELS.filter((ch) => ch.categoryId === cat.id).map((ch) => ({
        id: ch.id,
        ref: ch.ref,
        title: ch.title,
        kind: "live"
      }))
    });
  }

  // 2. Filas de Películas, Series y Novelas Gratis (AVOD)
  const vodResults = await Promise.all(
    VOD_SECTIONS.map((sec) => fetchVodCatalog(sec.url, sec.defaultKind))
  );

  VOD_SECTIONS.forEach((sec, idx) => {
    const items = vodResults[idx];
    if (items && items.length > 0) {
      rows.push({
        id: `vix-vod-${sec.id}`,
        title: sec.title,
        moreRef: `cat:${sec.id}`,
        items: items.slice(0, 20)
      });
    }
  });

  return rows;
}

export async function browse(params) {
  const ref = typeof params === "string" ? params : (params?.ref || params?.id || "");
  const sec = VOD_SECTIONS.find((s) => ref === `cat:${s.id}` || ref.includes(s.id));
  if (sec) {
    const items = await fetchVodCatalog(sec.url, sec.defaultKind);
    return {
      id: `vix-vod-${sec.id}`,
      title: sec.title,
      items
    };
  }
  return { id: "vix-all", title: "ViX Gratis", items: [] };
}

export async function search(params) {
  const raw = typeof params === "string" ? params : (params?.query ?? params?.q ?? "");
  const q = String(raw).toLowerCase().trim();
  if (!q) return [];

  const results = [];
  const seen = new Set();

  // 1. Coincidencias en canales en vivo
  for (const ch of CHANNELS) {
    if (ch.title.toLowerCase().includes(q) && !seen.has(ch.title)) {
      seen.add(ch.title);
      results.push({
        id: ch.id,
        ref: ch.ref,
        title: ch.title,
        kind: "live"
      });
    }
  }

  // 2. Búsqueda en catálogo web gratuito de ViX
  try {
    const searchUrl = `https://www.vix.com/es-es/buscar?q=${encodeURIComponent(raw)}`;
    const vodHits = await fetchVodCatalog(searchUrl, "movie");
    for (const item of vodHits) {
      if (!seen.has(item.ref)) {
        seen.add(item.ref);
        results.push(item);
      }
    }
  } catch (err) {
    kino.log("Error en búsqueda VOD:", String(err));
  }

  // 3. Respaldo filtrando secciones principales si la búsqueda directa vino vacía
  if (results.length === 0) {
    const allSections = await Promise.all(
      VOD_SECTIONS.map((sec) => fetchVodCatalog(sec.url, sec.defaultKind))
    );
    for (const list of allSections) {
      for (const item of list) {
        if (item.title.toLowerCase().includes(q) && !seen.has(item.ref)) {
          seen.add(item.ref);
          results.push(item);
        }
      }
    }
  }

  return results;
}

export async function episodes(ref) {
  const pageUrl = normalizeVixUrl(ref);
  if (!pageUrl) return [];

  try {
    const res = await kino.fetch(pageUrl, { headers: DEFAULT_HEADERS });
    const html = typeof res === "string" ? res : await res.text();
    const eps = [];
    const seen = new Set();

    // Extraer enlaces a episodios (/es-es/video/...)
    const epRegex = /<a\b[^>]*href=["']([^"']*\/video\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let m;
    let idx = 1;
    while ((m = epRegex.exec(html)) !== null && eps.length < 150) {
      const epUrl = normalizeVixUrl(m[1]);
      if (!epUrl || seen.has(epUrl)) continue;
      seen.add(epUrl);

      const text = decodeHtml(m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
      const seMatch = text.match(/T(\d+).*?E(\d+)|S(\d+).*?E(\d+)/i);
      const season = seMatch ? Number(seMatch[1] || seMatch[3] || 1) : 1;
      const episode = seMatch ? Number(seMatch[2] || seMatch[4] || idx) : idx;

      eps.push({
        id: `ep-${season}-${episode}-${idx}`,
        ref: epUrl,
        title: text || `Episodio ${idx}`,
        season,
        episode
      });
      idx++;
    }

    if (eps.length > 0) return eps;
  } catch (err) {
    kino.log("Error obteniendo episodios:", String(err));
  }

  return [
    {
      id: "ep-1-1",
      ref: pageUrl,
      title: "Reproducir ahora",
      season: 1,
      episode: 1
    }
  ];
}

export async function liveCategories() {
  return CATEGORIES;
}

export async function liveChannels(params) {
  const categoryId = typeof params === "string" ? params : params?.categoryId;
  const items = !categoryId
    ? CHANNELS
    : CHANNELS.filter((ch) => ch.categoryId === categoryId);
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
  const pageUrl = normalizeVixUrl(ref);
  kino.log("Resolviendo ViX (Desktop UA):", pageUrl);

  // 1. Captura directa de manifiesto .m3u8 / .mpd con User-Agent de escritorio
  try {
    const hit = await kino.browser.capture(pageUrl, {
      match: "\\.(m3u8|mpd)",
      userAgent: DESKTOP_UA,
      headers: DEFAULT_HEADERS,
      timeoutMs: 22000
    });
    if (hit && hit.url) {
      kino.log("Stream capturado:", hit.url);
      return buildStreamResult(hit.url, hit.headers);
    }
    kino.log("capture() terminó sin coincidencia .m3u8/.mpd");
  } catch (err) {
    kino.log("Error en capture():", String(err));
  }

  // 2. Navegador oculto interactivo con clic automático en Play y lectura de red/HTML
  if (kino.browser && typeof kino.browser.page === "function") {
    let page;
    try {
      page = await kino.browser.page(pageUrl, {
        userAgent: DESKTOP_UA,
        headers: DEFAULT_HEADERS,
        timeoutMs: 25000
      });
      await kino.sleep(6000);
      const result = await page.eval(`(() => {
        const buttons = Array.from(document.querySelectorAll("button, [role='button'], a"));
        for (const b of buttons) {
          const txt = ((b.innerText || "") + " " + (b.getAttribute("aria-label") || "")).toLowerCase();
          if (txt.includes("play") || txt.includes("reproducir") || txt.includes("ver ahora") || txt.includes("ver gratis") || txt.includes("aceptar")) {
            try { b.click(); } catch (_) {}
          }
        }
        const v = document.querySelector("video");
        if (v) {
          v.muted = true;
          v.play().catch(() => {});
          if (v.currentSrc && /\\.(m3u8|mpd)/i.test(v.currentSrc)) return { url: v.currentSrc, drm: false };
          if (v.src && /\\.(m3u8|mpd)/i.test(v.src)) return { url: v.src, drm: false };
        }
        const entries = performance.getEntriesByType("resource").map(e => e.name);
        let media = entries.find(u => /\\.(m3u8|mpd)(\\?|$)/i.test(u));
        if (!media) {
          const html = document.documentElement.innerHTML || "";
          const m = html.match(/https?:\\/\\/[^"'\\s<>]+\\.(m3u8|mpd)(?:\\?[^"'\\s<>]*)?/i);
          if (m) media = m[0].replace(/\\u002F/g, "/");
        }
        const hasDrm = entries.some(u => /widevine|license|cenc|drm/i.test(u));
        return {
          url: media || null,
          drm: hasDrm,
          title: document.title,
          finalUrl: location.href,
          reqCount: entries.length
        };
      })()`);

      kino.log("Resultado page.eval:", JSON.stringify(result));
      if (result && result.url) {
        return buildStreamResult(result.url, null);
      }
      if (result && result.drm) {
        throw kino.error("drm_unsupported", "Contenido protegido con Widevine DRM en web", {
          userMessage: "Este título de ViX usa cifrado Widevine DRM en web y no puede reproducirse en Kino."
        });
      }
    } catch (err) {
      if (err && err.code === "drm_unsupported") throw err;
      kino.log("Error en page():", String(err));
    } finally {
      if (page && typeof page.close === "function") {
        await page.close();
      }
    }
  }

  throw kino.error("not_found", "No se pudo extraer flujo HLS/DASH de ViX", {
    userMessage: "ViX no entregó un stream abierto (puede requerir suscripción ViX Premium o DRM)."
  });
}
