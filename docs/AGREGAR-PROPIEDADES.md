# Cómo agregar una propiedad (método manual)

> **La forma normal es el panel**: caneyinmobiliaria.com/admin. Ver
> [PANEL-EDITOR.md](PANEL-EDITOR.md). Esta guía es para hacerlo a mano en el
> repositorio (o para pedírselo a Claude) y explica el formato de los datos.

El flujo: **subir las fotos a la carpeta de la propiedad + crear su archivo
JSON en `src/propiedades/`**. Todo lo demás (página de detalle, tarjeta en la
página de la zona, sitemap, redirecciones, datos estructurados, página de
sector) se genera solo en el build de Netlify.

---

## 1. Elegir el slug y el código

- **slug**: la URL de la ficha. Título + sector, en minúsculas, sin acentos y
  con guiones. Ejemplo: «Apartamento en Naco, Torre Sol» en Naco →
  `apartamento-en-naco-torre-sol-naco`. **Queda fija para siempre.**
- **código de referencia** (`codigo`): dos letras y cuatro números, p. ej.
  `SN0002`.
  - Primera letra, la zona: **S** Santo Domingo, **P** Punta Cana,
    **J** Juan Dolio, **O** otra ciudad (Bayahibe, Cabarete, Las Terrenas,
    La Romana…). Un solar lleva la letra de la ciudad donde está.
  - Segunda letra: la inicial del sector, sin contar «El/La/Los/Las»,
    «Sector» ni «Av.» (Los Cacicazgos → C, Naco → N, 27 de Febrero → F).
  - Número: el siguiente libre de esas dos letras (si ya existen SN0001,
    la nueva es SN0002). Búscalo con `grep -h '"codigo": "SN' src/propiedades/*.json`.
  - No lleva venta/alquiler: el código no cambia nunca, aunque la operación sí.

## 2. Subir las fotos

```
src/css/images-caney/propiedades/<slug>/1.jpg
```

Ejemplo: `src/css/images-caney/propiedades/apartamento-en-naco-torre-sol-naco/1.jpg`.
Nombres en minúsculas, sin espacios ni paréntesis. Usa las JPG de la carpeta
`WEBPAGE …` de tus diseños (1080 × 1350, pesan unos 170 KB frente a ~3 MB las PNG).

El sitio achica cada foto sola cuando alguien la ve (Netlify Image CDN, ver
`src/_utils/fotos.js`), así que una foto pesada no hace lenta la página. Las JPG
siguen siendo preferibles porque los originales se guardan en el repositorio.

> Desde diciembre de 2026 cada propiedad tiene **su propia carpeta** dentro de
> `propiedades/`. Las carpetas viejas por zona (`santo-domingo/…`) ya no se
> usan para propiedades; sus URLs antiguas redirigen a las nuevas.

## 3. Crear `src/propiedades/<slug>.json`

Copia un archivo existente, renómbralo con el slug y cambia los valores. Los
campos van **siempre en este orden** (es el que usa el panel):

```json
{
  "slug": "apartamento-en-naco-torre-sol-naco",
  "orden": 0,
  "datePosted": "2026-12-11",
  "codigo": "SN0002",
  "title": "Apartamento en Naco, Torre Sol",
  "filename": "SN0002",
  "area": "Santo Domingo",
  "sector": "Naco",
  "type": "Apartamento",
  "location": "Calle Fantino Falco, Naco, Distrito Nacional",
  "price": "US$285,000",
  "size": "160 m²",
  "bedrooms": "3",
  "bathrooms": "2.5 baños",
  "operation": "",
  "parking": "",
  "level": "",
  "yearBuilt": "",
  "condition": "",
  "furnished": "",
  "status": "",
  "updated": "",
  "faq": [],
  "folder": "propiedades/apartamento-en-naco-torre-sol-naco",
  "images": ["1.jpg", "2.jpg", "3.jpg"],
  "description": "..."
}
```

- `orden: 0` y `datePosted` = hoy hacen que salga **de primera** en su zona y
  en /buscar/ (entre varias nuevas, la más reciente arriba). Las publicadas
  antes de noviembre de 2026 tienen 1, 2, 3…; un número negativo fija una
  arriba de todas.
- `datePosted` no se cambia después: para eso está `updated` (AAAA-MM-DD).
- `codigo` se muestra en la ficha técnica como «Código de referencia».
- `filename` es un nombre interno (lo usa el carrusel del inicio). En las
  propiedades nuevas basta con repetir el código; si se deja vacío, el sitio
  usa el código.
- `folder` es `propiedades/<slug>`; si se deja vacío, el sitio pone eso mismo.
- `area` decide en cuál de las cinco páginas de zona aparece.
- Opcionales (pueden quedar vacíos; si se llenan, salen en la ficha técnica y
  en los datos estructurados): `status` (Disponible, Reservado, Vendido,
  Alquilado; vacío = Disponible), `operation` (Venta o Alquiler; vacío = se
  deduce del precio), `parking`, `level`, `yearBuilt`, `condition`,
  `furnished`, `faq` (`[{"q": "¿…?", "a": "…"}]`).
- **Cambiar la URL a propósito** (casi nunca): cambia `slug`, renombra el
  archivo y la carpeta de fotos, actualiza `folder` y agrega
  `"slug-viejo": "slug-nuevo"` en `scripts/legacy-slugs.json`.

## 4. Verificar antes de subir

```bash
python3 scripts/validar_catalogo.py
```

Es la misma validación que corre **en cada build de Netlify**: campos
obligatorios, que existan la carpeta y cada foto, nombres en minúsculas, slug y
código únicos y bien escritos, fechas, estado. Si algo está mal, el build falla
con un mensaje que dice qué archivo y qué campo, y el sitio en vivo se queda
como estaba.

## 5. Subir

```bash
git add src/propiedades src/css/images-caney/propiedades
git commit -m "Agregar propiedad: Apartamento en Naco" && git push
```

Netlify reconstruye el sitio solo; `_redirects` también se genera solo.

---

## Para quitar una propiedad

Lo normal es **marcarla** como Vendida o Alquilada (`status`), no borrarla. Si
hay que borrarla: borra su archivo de `src/propiedades/` (y, si no volverá, su
carpeta de fotos). El build avisa en su registro que esa URL dejará de existir.
