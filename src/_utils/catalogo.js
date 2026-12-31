// src/_utils/catalogo.js
// Único punto de lectura del catálogo: un archivo JSON por propiedad en
// src/propiedades/. Todas las plantillas y la variable global `properties`
// pasan por aquí; scripts/catalogo.py replica exactamente el mismo orden.
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "..", "propiedades");

// Campos que el filtro del navegador no usa (administración del catálogo y
// el código de referencia). No se envían en el JSON de las páginas de área
// (ALL_DATA).
const CMS_FIELDS = ["slug", "orden", "datePosted", "codigo"];

const ordenOf = p => (typeof p.orden === "number" ? p.orden : 0);
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// Orden del sitio: `orden` ascendente (las nuevas llevan 0 y quedan arriba),
// después la fecha de publicación más reciente y, si todo empata, el slug.
function compare(a, b) {
  return (ordenOf(a) - ordenOf(b))
    || cmp(String(b.datePosted || ""), String(a.datePosted || ""))
    || cmp(a.slug, b.slug);
}

// [{ file, data }] en orden alfabético de archivo. Un `slug` vacío toma el
// nombre del archivo: es la URL fija, y el panel /admin crea el archivo con
// ese nombre sin poder escribir el campo.
function readFiles() {
  return fs.readdirSync(DIR)
    .filter(f => f.endsWith(".json"))
    .sort()
    .map(f => {
      let data;
      try {
        data = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf-8"));
      } catch (err) {
        throw new Error(`src/propiedades/${f}: JSON inválido (${err.message})`);
      }
      if (!String(data.slug || "").trim()) data.slug = f.replace(/\.json$/, "");
      return { file: f, data };
    });
}

// Completa lo que una propiedad creada en el panel deja vacío (el código
// interno es su código de referencia; sus fotos van en propiedades/<slug>/)
// y devuelve las propiedades en el orden del sitio.
function prepare(props) {
  for (const p of props) {
    if (!String(p.filename || "").trim() && String(p.codigo || "").trim()) p.filename = p.codigo;
    if (!String(p.folder || "").trim()) p.folder = `propiedades/${p.slug}`;
  }
  return props.sort(compare);
}

function loadProperties() {
  return prepare(readFiles().map(f => f.data));
}

// La propiedad sin los campos de administración, con el resto en su orden.
function publicFields(p) {
  return Object.fromEntries(Object.entries(p).filter(([k]) => !CMS_FIELDS.includes(k)));
}

module.exports = { loadProperties, publicFields, readFiles, prepare };
