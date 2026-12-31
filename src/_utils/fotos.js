// src/_utils/fotos.js
// Fotos livianas: las plantillas piden cada foto a Netlify Image CDN
// (/.netlify/images), que la achica y la convierte al vuelo. Los originales no
// se tocan y siguen publicados en su dirección de siempre; las fotos que suba
// el panel /admin pasan por aquí sin hacer nada más.
// Documentación: https://docs.netlify.com/build/image-cdn/overview/
const fs = require("fs");
const path = require("path");
const site = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "_data", "site.json"), "utf-8"));

const S = v => String(v ?? "");
const esc = v => S(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CDN = "/.netlify/images";

// Dirección original de una foto del catálogo.
const original = (p, img) => `/css/images-caney/${S(p.folder)}/${S(img)}`;

function transform(src, params) {
  const url = encodeURIComponent(src).replace(/%2F/g, "/");
  return `${CDN}?url=${url}&${params}`;
}

// WebP fijo: en la foto de prueba pesó menos que AVIF (69 KB contra 99 KB) y
// Netlify lo generó más rápido.
const grande    = src => transform(src, "w=1080&fm=webp");             // foto principal de la ficha
const miniatura = src => transform(src, "w=200&h=200&fit=cover&fm=webp"); // tira de miniaturas (80 px)
const tarjeta   = (src, w) => transform(src, `w=${w}&fm=webp`);
// WhatsApp, Facebook, etc.: JPG, el formato que todos aceptan.
const compartir = src => transform(src, "w=1200&fm=jpg&q=80");

// Si la versión liviana falla (o el sitio corre fuera de Netlify), el
// navegador carga el original, que va en data-original. No puede repetirse:
// después del cambio la dirección ya no contiene /.netlify/images.
const RESPALDO = `onerror="if(this.dataset.original&amp;&amp;this.src.indexOf('${CDN}')>-1){this.removeAttribute('srcset');this.src=this.dataset.original}"`;

// Ancho real de la tarjeta en santodomingoinmuebles.css: 1 columna hasta
// 820 px, 2 hasta 1100 px, 3 en adelante.
const ANCHOS = [480, 720, 1080];
const SIZES = "(max-width: 820px) calc(100vw - 64px), (max-width: 1100px) calc(50vw - 80px), 340px";

// <img> de portada para las tarjetas de zonas, sectores y buscar.
function portada(p, { lazy = true } = {}) {
  const alt = `alt="${esc(p.title)}" class="property-image"`;
  const carga = `${lazy ? `loading="lazy" ` : ""}decoding="async"`;
  if (!(p.images && p.images[0])) return `<img src="${S(site.logo)}" ${alt} ${carga}>`;
  const src = original(p, p.images[0]);
  const srcset = ANCHOS.map(w => `${esc(tarjeta(src, w))} ${w}w`).join(", ");
  return `<img src="${esc(tarjeta(src, 720))}" srcset="${srcset}" sizes="${SIZES}" data-original="${esc(src)}" ${alt} ${carga} ${RESPALDO}>`;
}

module.exports = { original, grande, miniatura, compartir, portada, esc, RESPALDO };
