const CHANNELS = [
  // Entretenimiento y Variedades
  { id: "las-estrellas", title: "Las Estrellas", category: "Entretenimiento", slug: "las-estrellas", logo: "https://images.vix.com/prd/tv/las-estrellas.png" },
  { id: "canal-5", title: "Canal 5", category: "Entretenimiento", slug: "canal-5", logo: "https://images.vix.com/prd/tv/canal-5.png" },
  { id: "nu9ve", title: "Nu9ve", category: "Entretenimiento", slug: "nu9ve", logo: "https://images.vix.com/prd/tv/nu9ve.png" },
  { id: "unicable", title: "Unicable", category: "Entretenimiento", slug: "unicable", logo: "https://images.vix.com/prd/tv/unicable.png" },
  { id: "distrito-comedia", title: "Distrito Comedia", category: "Entretenimiento", slug: "distrito-comedia", logo: "https://images.vix.com/prd/tv/distrito-comedia.png" },

  // Novelas
  { id: "tlnovelas", title: "TLNovelas", category: "Novelas", slug: "tlnovelas", logo: "https://images.vix.com/prd/tv/tlnovelas.png" },
  { id: "novelas-de-oro", title: "Novelas de Oro", category: "Novelas", slug: "novelas-de-oro", logo: "https://images.vix.com/prd/tv/novelas-de-oro.png" },

  // Noticias
  { id: "nmas-foro", title: "FOROtv / N+", category: "Noticias", slug: "foro-tv", logo: "https://images.vix.com/prd/tv/foro-tv.png" },
  { id: "noticias-univision", title: "Noticias Univision 24/7", category: "Noticias", slug: "noticias-univision-24-7", logo: "https://images.vix.com/prd/tv/noticias-univision.png" },
  { id: "milenio-tv", title: "Milenio Televisión", category: "Noticias", slug: "milenio-tv", logo: "https://images.vix.com/prd/tv/milenio-tv.png" },
  { id: "adn40", title: "adn40", category: "Noticias", slug: "adn40", logo: "https://images.vix.com/prd/tv/adn40.png" },
  { id: "azteca-noticias", title: "Azteca Noticias", category: "Noticias", slug: "azteca-noticias", logo: "https://images.vix.com/prd/tv/azteca-noticias.png" },
  { id: "telemundo-noticias", title: "Noticias Telemundo Ahora", category: "Noticias", slug: "noticias-telemundo-ahora", logo: "https://images.vix.com/prd/tv/noticias-telemundo.png" },

  // Deportes
  { id: "tudn", title: "TUDN", category: "Deportes", slug: "tudn", logo: "https://images.vix.com/prd/tv/tudn.png" },
  { id: "zona-tudn", title: "Zona TUDN", category: "Deportes", slug: "zona-tudn", logo: "https://images.vix.com/prd/tv/zona-tudn.png" },
  { id: "bein-sports-xtra", title: "beIN SPORTS XTRA en Español", category: "Deportes", slug: "bein-sports-xtra-espanol", logo: "https://images.vix.com/prd/tv/bein-sports-xtra.png" },
  { id: "canela-deportes", title: "Canela Deportes", category: "Deportes", slug: "canela-deportes", logo: "https://images.vix.com/prd/tv/canela-deportes.png" },

  // Cine y Series
  { id: "cine-de-oro", title: "Cine de Oro", category: "Cine y Series", slug: "cine-de-oro", logo: "https://images.vix.com/prd/tv/cine-de-oro.png" },
  { id: "cine-mexicano", title: "Cine Mexicano", category: "Cine y Series", slug: "cine-mexicano", logo: "https://images.vix.com/prd/tv/cine-mexicano.png" },
  { id: "panico", title: "Pánico", category: "Cine y Series", slug: "panico", logo: "https://images.vix.com/prd/tv/panico.png" },
  { id: "la-rosa-de-guadalupe", title: "La Rosa de Guadalupe", category: "Cine y Series", slug: "la-rosa-de-guadalupe", logo: "https://images.vix.com/prd/tv/la-rosa-de-guadalupe.png" },
  { id: "como-dice-el-dicho", title: "Como Dice el Dicho", category: "Cine y Series", slug: "como-dice-el-dicho", logo: "https://images.vix.com/prd/tv/como-dice-el-dicho.png" },

  // Comedia
  { id: "el-chavo", title: "El Chavo", category: "Comedia", slug: "el-chavo", logo: "https://images.vix.com/prd/tv/el-chavo.png" },
  { id: "vecinos", title: "Vecinos", category: "Comedia", slug: "vecinos", logo: "https://images.vix.com/prd/tv/vecinos.png" },
  { id: "la-familia-peluche", title: "La Familia P. Luche", category: "Comedia", slug: "la-familia-p-luche", logo: "https://images.vix.com/prd/tv/la-familia-peluche.png" }
];

const STREAM_REGEX = /\.(m3u8|mpd)(\?|$)/i;

function buildStreamResult(streamUrl, capturedHeaders) {
  const isDash = /\.mpd(\?|$)/i.test(streamUrl);
  return {
    url: streamUrl,
    mime: isDash ? "application/dash+xml" : "application/vnd.apple.mpegurl",
    headers: {
      "Referer": "https://www.vix.com/",
      "Origin": "https://www.vix.com",
      "User-Agent": (capturedHeaders && capturedHeaders["User-Agent"]) ||
        "Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
    }
  };
}

function toLiveItem(ch) {
  return {
    id: ch.id,
    ref: `https://www.vix.com/es-es/canales/${ch.slug}`,
    title: ch.title,
    kind: "live",
    poster: ch.logo
  };
}

export async function home() {
  const categories = [...new Set(CHANNELS.map(c => c.category))];
  return categories.map(cat => ({
    id: cat.toLowerCase().replace(/\s+/g, "-"),
    title: `ViX — ${cat}`,
    items: CHANNELS.filter(c => c.category === cat).map(toLiveItem)
  }));
}

export async function search({ query }) {
  const q = (query || "").toLowerCase().trim();
  if (!q) return [];
  return CHANNELS
    .filter(c => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
    .map(toLiveItem);
}

export async function liveCategories() {
  const categories = [...new Set(CHANNELS.map(c => c.category))];
  return categories.map(cat => ({
    id: cat.toLowerCase().replace(/\s+/g, "-"),
    title: cat,
    country: "MX"
  }));
}

export async function liveChannels({ categoryId }) {
  return CHANNELS
    .filter(c => c.category.toLowerCase().replace(/\s+/g, "-") === categoryId)
    .map(ch => ({
      id: ch.id,
      title: ch.title,
      categoryId,
      ref: `https://www.vix.com/es-es/canales/${ch.slug}`,
      logo: ch.logo
    }));
}

export async function resolve(ref) {
  const pageUrl = ref.replace("://vix.com/", "://www.vix.com/");
  kino.log("Resolviendo canal ViX:", pageUrl);

  // 1. Intento directo con kino.browser.capture (acepta .m3u8 y .mpd)
  try {
    const captured = await kino.browser.capture(pageUrl, {
      match: STREAM_REGEX,
      timeoutMs: 18000
    });
    if (captured && captured.url) {
      kino.log("Stream capturado:", captured.url);
      return buildStreamResult(captured.url, captured.headers);
    }
  } catch (err) {
    kino.log("Error en kino.browser.capture:", String(err));
  }

  // 2. Respaldo con kino.browser.page (para SPAs que requieren esperar hidratación o pulsar play)
  if (kino.browser && typeof kino.browser.page === "function") {
    let page;
    try {
      page = await kino.browser.page(pageUrl, { timeoutMs: 20000 });
      await kino.sleep(4000);
      const foundUrl = await page.eval(`(() => {
        const v = document.querySelector("video");
        if (v) {
          v.muted = true;
          v.play().catch(() => {});
          if (v.src && /\\.(m3u8|mpd)/i.test(v.src)) return v.src;
        }
        const entries = performance.getEntriesByType("resource").map(e => e.name);
        return entries.find(u => /\\.(m3u8|mpd)(\\?|$)/i.test(u)) || null;
      })()`);

      if (foundUrl) {
        kino.log("Stream encontrado vía page.eval:", foundUrl);
        return buildStreamResult(foundUrl, null);
      }
    } catch (err) {
      kino.log("Error en kino.browser.page:", String(err));
    } finally {
      if (page && typeof page.close === "function") {
        await page.close();
      }
    }
  }

  throw kino.error(
    "STREAM_NOT_FOUND",
    `No se encontró flujo .m3u8/.mpd en ${pageUrl}`,
    { userMessage: "Este canal de ViX requiere DRM o no está disponible en web." }
  );
}
