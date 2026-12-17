// Servidor de producción del frontend (sin dependencias).
// Sirve `dist/` y, además de lo que hacía un servidor estático, entrega a buscadores y
// redes sociales lo que una SPA no puede: título/descripción/imagen por página en el HTML,
// robots.txt, sitemap.xml y códigos 404 reales.
//
// Variables: PORT, API_URL (o VITE_API_URL: URL pública de Strapi), NOINDEX=true (instancia de pruebas).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const PORT = Number(process.env.PORT || 8080);
const API = (process.env.API_URL || process.env.VITE_API_URL || 'http://localhost:1337').replace(/\/+$/, '');
const NOINDEX = String(process.env.NOINDEX || '').toLowerCase() === 'true';

const SITE_NAME = 'Fundación MGM';
const DEFAULT_TITLE = 'Fundación MGM | Energía limpia y conectividad rural';
const DEFAULT_DESCRIPTION =
  'Fundación MGM lleva energía limpia, conectividad y educación a comunidades rurales de Colombia. Conoce nuestros proyectos y cómo sumarte.';
const PARENT = { name: 'MGM Ingeniería y Proyectos', url: 'https://www.mgmingenieriayproyectos.com/' };

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.map': 'application/json', '.pdf': 'application/pdf',
};
const COMPRIMIBLES = /^(text\/|application\/(json|xml|javascript)|image\/svg)/;

const indexHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

// ---------- utilidades ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripSlash = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

const blocksToText = (blocks, max = 160) => {
  const partes = [];
  const rec = (nodos) => { for (const n of nodos || []) { if (typeof n.text === 'string') partes.push(n.text); if (Array.isArray(n.children)) rec(n.children); } };
  rec(blocks);
  const t = partes.join(' ').replace(/\s+/g, ' ').trim();
  return t.length <= max ? t : t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
};
const buildTitle = (metaTitulo, titulo) => {
  const base = (metaTitulo || titulo || '').trim();
  if (!base) return DEFAULT_TITLE;
  return base.toLowerCase().includes(SITE_NAME.toLowerCase()) ? base : `${base} | ${SITE_NAME}`;
};
const absMedia = (url) => (!url ? undefined : /^https?:\/\//.test(url) ? url : `${API}${url}`);

// ---------- Strapi (con caché corta y tolerancia a fallos) ----------
const cache = new Map();
const TTL = 60_000;
async function api(pathAndQuery) {
  const hit = cache.get(pathAndQuery);
  if (hit && Date.now() - hit.t < TTL) return hit.v;
  try {
    const res = await fetch(`${API}${pathAndQuery}`, { signal: AbortSignal.timeout(5000) });
    if (res.status === 404) { cache.set(pathAndQuery, { t: Date.now(), v: { notFound: true } }); return { notFound: true }; }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const v = await res.json();
    cache.set(pathAndQuery, { t: Date.now(), v });
    return v;
  } catch (e) {
    if (hit) return hit.v; // si Strapi falla, usa el último dato bueno
    console.error('[seo] API', pathAndQuery, e.message);
    return null;
  }
}
const SEO_POP = 'populate[seo][populate][imagenCompartir][fields][0]=url&populate[seo][populate][imagenCompartir][fields][1]=alternativeText';

// ---------- metadatos por ruta ----------
// Devuelve { status, titulo, descripcion, imagen, noIndex }
async function metaForRoute(pathname) {
  const inicio = await api(`/api/inicio?${SEO_POP}`);
  const dflt = inicio?.data?.seo;
  const defImg = absMedia(dflt?.imagenCompartir?.url);
  const defDesc = dflt?.metaDescripcion || DEFAULT_DESCRIPTION;
  const out = (o) => ({ status: 200, noIndex: false, imagen: defImg, descripcion: defDesc, ...o });
  const fromSeo = (seo, titulo, descripcion, imagen) => out({
    titulo: buildTitle(seo?.metaTitulo, titulo),
    descripcion: seo?.metaDescripcion || descripcion || defDesc,
    imagen: absMedia(seo?.imagenCompartir?.url) || absMedia(imagen) || defImg,
    noIndex: !!seo?.noIndexar,
  });

  if (pathname === '/') return fromSeo(dflt, null, defDesc);
  if (pathname === '/about-us') {
    const d = (await api(`/api/about-us?${SEO_POP}&populate[secciones][on][about.indexed-section][fields][0]=cuerpo`))?.data;
    return fromSeo(d?.seo, d?.titulo || 'Quiénes somos', blocksToText(d?.secciones?.[0]?.cuerpo));
  }
  if (pathname === '/tienda') {
    const d = (await api(`/api/tienda?${SEO_POP}`))?.data;
    return fromSeo(d?.seo, d?.titulo || 'Tienda', blocksToText(d?.descripcion));
  }
  if (pathname === '/contact') {
    const d = (await api(`/api/contact-us?${SEO_POP}`))?.data;
    return fromSeo(d?.seo, d?.title || 'Contacto');
  }
  let m = pathname.match(/^\/lineas\/([^/]+)$/);
  if (m) {
    const r = await api(`/api/lineas?filters[slug][$eq]=${encodeURIComponent(m[1])}&${SEO_POP}&populate[imagen][fields][0]=url`);
    const d = r?.data?.[0];
    if (r && !d) return out({ status: 404, titulo: buildTitle(null, 'Página no encontrada'), noIndex: true });
    return d ? fromSeo(d.seo, d.nombre, blocksToText(d.descripcion), d.imagen?.url) : out({ titulo: DEFAULT_TITLE });
  }
  m = pathname.match(/^\/p\/([^/]+)$/);
  if (m) {
    const r = await api(`/api/paginas?filters[slug][$eq]=${encodeURIComponent(m[1])}&${SEO_POP}`);
    const d = r?.data?.[0];
    if (r && !d) return out({ status: 404, titulo: buildTitle(null, 'Página no encontrada'), noIndex: true });
    return d ? fromSeo(d.seo, d.titulo) : out({ titulo: DEFAULT_TITLE });
  }
  return out({ status: 404, titulo: buildTitle(null, 'Página no encontrada'), noIndex: true });
}

function renderHead(meta, origin, pathname) {
  const url = `${origin}${pathname === '/' ? '/' : stripSlash(pathname)}`;
  const noindex = NOINDEX || meta.noIndex;
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'NGO', name: SITE_NAME, url: `${origin}/`,
    logo: `${origin}/icon-512.png`, description: DEFAULT_DESCRIPTION, areaServed: 'CO',
    parentOrganization: { '@type': 'Organization', name: PARENT.name, url: PARENT.url },
  };
  const t = [
    `<title>${esc(meta.titulo)}</title>`,
    `<meta name="description" content="${esc(meta.descripcion)}" />`,
    noindex ? '<meta name="robots" content="noindex, nofollow" />' : '',
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="es_CO" />',
    `<meta property="og:title" content="${esc(meta.titulo)}" />`,
    `<meta property="og:description" content="${esc(meta.descripcion)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    meta.imagen ? `<meta property="og:image" content="${esc(meta.imagen)}" />` : '',
    `<meta name="twitter:card" content="${meta.imagen ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(meta.titulo)}" />`,
    `<meta name="twitter:description" content="${esc(meta.descripcion)}" />`,
    meta.imagen ? `<meta name="twitter:image" content="${esc(meta.imagen)}" />` : '',
    `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
  return indexHtml.replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, t);
}

// ---------- sitemap y robots ----------
async function sitemap(origin) {
  const [lineas, paginas] = await Promise.all([
    api('/api/lineas?fields[0]=slug&fields[1]=updatedAt&populate[seo][fields][0]=noIndexar&pagination[pageSize]=100'),
    api('/api/paginas?fields[0]=slug&fields[1]=updatedAt&populate[seo][fields][0]=noIndexar&pagination[pageSize]=100'),
  ]);
  const urls = ['/', '/about-us', '/tienda', '/contact'].map((p) => ({ loc: p }));
  for (const l of lineas?.data || []) if (!l.seo?.noIndexar) urls.push({ loc: `/lineas/${l.slug}`, lastmod: l.updatedAt });
  for (const p of paginas?.data || []) if (!p.seo?.noIndexar) urls.push({ loc: `/p/${p.slug}`, lastmod: p.updatedAt });
  const body = urls.map((u) => `  <url><loc>${esc(origin + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ''}</url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
const robots = (origin) =>
  NOINDEX ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;

// ---------- respuesta ----------
const compressCache = new Map();
function send(req, res, status, type, body, headers = {}) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  const h = { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', ...headers };
  if (NOINDEX) h['X-Robots-Tag'] = 'noindex, nofollow';
  const ae = String(req.headers['accept-encoding'] || '');
  if (buf.length > 1024 && COMPRIMIBLES.test(type)) {
    const enc = ae.includes('br') ? 'br' : ae.includes('gzip') ? 'gzip' : null;
    if (enc) {
      const key = `${enc}:${type}:${buf.length}:${buf.subarray(0, 64).toString('hex')}`;
      let z = compressCache.get(key);
      if (!z) { z = enc === 'br' ? zlib.brotliCompressSync(buf) : zlib.gzipSync(buf); if (compressCache.size < 200) compressCache.set(key, z); }
      h['Content-Encoding'] = enc; h['Vary'] = 'Accept-Encoding'; h['Content-Length'] = z.length;
      res.writeHead(status, h); return req.method === 'HEAD' ? res.end() : res.end(z);
    }
  }
  h['Content-Length'] = buf.length;
  res.writeHead(status, h);
  req.method === 'HEAD' ? res.end() : res.end(buf);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(req, res, 405, 'text/plain; charset=utf-8', 'Method Not Allowed');
    const url = new URL(req.url, 'http://x');
    const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0];
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost').split(',')[0];
    const origin = `${host.startsWith('localhost') || host.startsWith('127.') ? 'http' : proto}://${host}`;
    let pathname = decodeURIComponent(url.pathname);

    if (pathname === '/robots.txt') return send(req, res, 200, MIME['.txt'], robots(origin), { 'Cache-Control': 'public, max-age=3600' });
    if (pathname === '/sitemap.xml') return send(req, res, 200, MIME['.xml'], await sitemap(origin), { 'Cache-Control': 'public, max-age=3600' });
    if (pathname === '/quienes-somos') { res.writeHead(301, { Location: '/about-us' }); return res.end(); }

    // Archivos estáticos
    const file = path.normalize(path.join(DIST, pathname));
    if (file.startsWith(DIST + path.sep) && pathname !== '/' && fs.existsSync(file) && fs.statSync(file).isFile()) {
      const ext = path.extname(file).toLowerCase();
      const immutable = pathname.startsWith('/assets/');
      return send(req, res, 200, MIME[ext] || 'application/octet-stream', fs.readFileSync(file), {
        'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'public, max-age=86400',
      });
    }
    if (path.extname(pathname)) return send(req, res, 404, 'text/plain; charset=utf-8', 'Not found');

    // Páginas de la SPA
    pathname = stripSlash(pathname);
    const meta = await metaForRoute(pathname);
    return send(req, res, meta.status, MIME['.html'], renderHead(meta, origin, pathname), { 'Cache-Control': 'no-cache' });
  } catch (e) {
    console.error('[server]', e);
    // Ante cualquier fallo, la SPA sin metas es mejor que un error.
    send(req, res, 200, MIME['.html'], indexHtml, { 'Cache-Control': 'no-cache' });
  }
});

server.listen(PORT, '0.0.0.0', () => console.log(`fmgm-ui escuchando en :${PORT} (API ${API}${NOINDEX ? ', NOINDEX' : ''})`));
