# Guía del panel de propiedades

Dirección: **https://caneyinmobiliaria.com/admin/**

Desde aquí se crean y editan las propiedades del sitio. No hace falta cuenta de
GitHub ni saber programar. Cada cambio se guarda primero como **borrador**, se
revisa en una vista previa y solo sale al sitio cuando se **publica**.

## Entrar

1. Abre caneyinmobiliaria.com/admin/.
2. Escribe tu **usuario** y tu **contraseña**. La primera vez entras con una
   contraseña temporal que te da el administrador; el panel te pide cambiarla
   (mínimo 12 caracteres).
3. ¿Olvidaste la contraseña? Pídele al administrador que la reinicie (el panel
   no envía correos de recuperación).

Si el panel aparece en inglés, cámbialo a español en la configuración de tu
cuenta (icono de tu usuario, arriba a la derecha).

## Crear una propiedad

1. En **Propiedades**, pulsa **Nueva propiedad**.
2. Llena el formulario:
   - **Código de referencia**: dos letras y cuatro números, p. ej. `SB0009`
     (zona + sector + número; ver [cómo se arma](AGREGAR-PROPIEDADES.md#1-elegir-el-slug-y-el-código)).
     No puede repetirse.
   - **Título**, **Zona del sitio**, **Sector** (escríbelo igual que las demás
     del sector, p. ej. «Bella Vista»), **Tipo**, **Ubicación**, **Precio**.
   - **Fotos**: arrástralas o súbelas. **La primera es la principal**; puedes
     reordenarlas. Usa las JPG de la carpeta `WEBPAGE` (pesan mucho menos).
   - **Descripción**: idealmente de 250 a 400 palabras, solo con datos reales.
   - Lo demás es opcional: lo que llenes aparece en la ficha técnica.
   - **Orden** y **Fecha de publicación** ya vienen bien (0 y hoy): así la
     propiedad sale de primera en su zona. No hace falta tocarlos.
3. Pulsa **Guardar**. Se crea un **borrador**: todavía no sale en el sitio.
   La dirección web de la ficha se crea en este momento con el título y el
   sector, y ya no cambia aunque después corrijas el título.

## Revisar el borrador

Al guardar, el sitio prepara una **vista previa** con tu cambio (tarda 1 o 2
minutos). En el borrador aparece el enlace a esa vista previa; ábrelo y revisa
la ficha, las fotos y la página de su zona.

La vista previa también pasa por la **revisión automática** del sitio (fotos que
existan, campos obligatorios, código repetido, etc.). Si algo está mal, la vista
previa no se crea: mira [Si algo sale mal](#si-algo-sale-mal).

**Los borradores y sus comentarios son públicos:** quedan en GitHub, donde
cualquiera puede leerlos. No escribas ahí datos del dueño, teléfonos ni precios
de negociación.

## Publicar

Cuando el borrador esté bien, márcalo como listo y pulsa **Publicar**. El sitio
se actualiza solo en unos minutos.

## Editar una propiedad existente

Ábrela en **Propiedades**, cambia lo que necesites, **Guardar** (borrador) y,
después de revisarla, **Publicar**. Puedes cambiar las fotos, el precio, el
texto… todo menos la dirección web, que es fija.

## Marcar como Vendida, Reservada o Alquilada

No borres la propiedad: ábrela, en **Estado** elige *Vendido*, *Reservado* o
*Alquilado*, guarda y publica. La ficha sigue en línea con su estado. (Vacío =
Disponible.)

## Borrar o descartar

- **Descartar cambios** de una propiedad publicada que aún no has publicado:
  en la página de flujo de trabajo, **Descartar cambios** (*Discard Changes*). La propiedad queda
  como estaba en el sitio.
- **Borrar un borrador nuevo** que nunca se publicó: **Eliminar** (*Delete*). Se quita por
  completo.
- **Borrar una propiedad publicada**: ábrela → menú de los tres puntos →
  **Eliminar**. Queda como «pendiente» y **sigue en el sitio hasta que publiques
  ese borrado**; antes de eso puedes cancelarlo.

Borrar una propiedad publicada hace que su página deje de existir: los enlaces
compartidos y Google llegarán a «no encontrada». Si se vendió o alquiló, es
mejor cambiar su **Estado**. Antes de borrar **Las Terrenas - Playa Bonita**,
avisa al administrador: una imagen de la portada enlaza a su página.

## Poseidonia (Cana Bay)

Es un proyecto con varias tipologías y está en su propia sección,
**Proyectos con varias tipologías**: allí tipo, metraje y habitaciones son
listas (una línea por tipología).

## Si algo sale mal

- **La vista previa no aparece o sale en rojo**: la revisión automática
  encontró un error. El administrador puede ver el mensaje exacto en Netlify
  (dice qué propiedad y qué campo). Corrígelo en el borrador y guarda de nuevo.
  Mientras tanto **el sitio en vivo no cambia**.
- **Publicaste y el sitio no se actualizó**: lo mismo; la revisión detuvo la
  publicación y el sitio quedó como estaba. Corrige y vuelve a publicar.
- **Dos personas editando la misma propiedad**: el panel la bloquea mientras
  otra persona la tiene abierta y muestra quién es.
- **Errores comunes**: un código repetido o mal escrito (deben ser dos
  mayúsculas y cuatro números), una foto con nombre raro, el título vacío.
