# Instalar el inicio de sesión del panel (una sola vez)

El panel /admin usa **Sveltia CMS Additions** para que los editores entren con
usuario y contraseña, sin cuenta de GitHub. Es un servicio gratuito que vive en
**tu** cuenta de Cloudflare (plan gratuito). Esto lo hace el dueño, una vez.

**Lo que vas a crear:** una cuenta de Cloudflare y una «clave maestra»
(`ADMIN_SECRET`). **Costo:** $0. **Secretos:** solo la clave maestra, que vive
en Cloudflare y en tu gestor de contraseñas; nada en el repositorio ni en
Netlify (no hay que crear variables de entorno en Netlify).

---

## Paso 1 · Cuenta de Cloudflare

1. Entra a https://dash.cloudflare.com/sign-up y crea la cuenta (plan Free).
2. Activa la verificación en dos pasos: icono de tu perfil → **My Profile** →
   **Authentication** → **Two-Factor Authentication**.

## Paso 2 · La clave maestra

1. Abre la app **Terminal** de tu Mac y pega:
   ```bash
   openssl rand -base64 32
   ```
2. Copia el texto que aparece (unos 44 caracteres). Es tu **clave maestra**.
3. Guárdala en la app **Contraseñas** de tu Mac (o tu gestor de contraseñas)
   con el nombre «Caney panel – ADMIN_SECRET». No la pegues en ningún chat ni
   correo: con ella se administra el panel.

## Paso 3 · Instalar el servicio en Cloudflare

1. Abre este enlace (el botón oficial de Sveltia):
   https://deploy.workers.cloudflare.com/?url=https://github.com/sveltia/sveltia-cms-additions/tree/main/templates/cloudflare
   **Ojo:** si Cloudflare te pide iniciar sesión, al terminar vuelve a abrir
   el enlace; a veces te deja en el inicio en vez de en el botón. La pantalla
   correcta copia `sveltia-cms-additions` y tiene un campo **ADMIN_SECRET**.
   Si ves `Daniell30/caneyinmobiliaria`, «Build command» o «Select a
   repository», estás en otra pantalla: **no pulses Deploy**, sal y abre el
   enlace de nuevo.
2. Cloudflare te pide conectar tu cuenta de GitHub: acepta. Va a crear un
   repositorio pequeño en tu cuenta con el código del servicio (así recibe
   actualizaciones).
3. Cuando pida **ADMIN_SECRET**, pega la clave maestra del paso 2.
4. Pulsa **Deploy** y espera a que termine (1–2 minutos).
5. En Cloudflare ve a **Workers & Pages** → el servicio recién creado →
   **Settings** → **Domains & Routes**. Si la dirección `…workers.dev` aparece
   desactivada, actívala.
6. Copia esa dirección (algo como `https://sveltia-cms-additions.tu-usuario.workers.dev`)
   y **pásamela** a Claude. La dirección no es secreta; la clave maestra sí.

Claude la pone en `src/admin/config.yml` (`base_url`) y te deja ese cambio
listo para publicar.

## Paso 4 · Configurar el panel (cuando el cambio de Claude ya esté publicado)

1. Abre https://caneyinmobiliaria.com/admin/ y pulsa **Use Admin Secret**.
2. Pega la clave maestra. Se abre el asistente:
   1. **Crea tu cuenta de administrador** (usuario y contraseña de al menos 12
      caracteres; guárdala también en Contraseñas). El asistente añade
      caneyinmobiliaria.com a los dominios permitidos.
   2. **Registra la app de GitHub**: te lleva a GitHub; confirma la creación y,
      al instalarla, elige **Only select repositories** y marca **solo**
      `caneyinmobiliaria`.
3. Entra con tu usuario y contraseña.

## Paso 5 · Agregar editores

En el panel: **Administration** (barra superior) → **Users** → añadir.

- Rol **Editor**: crea, edita y publica propiedades.
- Rol **Viewer**: solo mira y comenta.
- Rol **Admin**: además maneja usuarios (solo para ti).

Cada persona recibe una **contraseña temporal** que tú le entregas; al entrar
la cambia. Si la olvida: **Users** → la persona → **Reset Password**.

## Paso 6 · Protección recomendada en GitHub

En GitHub, el repositorio `caneyinmobiliaria` → **Settings** → **Rules** →
**Rulesets** → **New branch ruleset**:

- Nombre: «Proteger main». Enforcement: **Active**.
- Target branches: **Include default branch**.
- Marca **Restrict deletions** y **Block force pushes**. Nada más.
- No agregues la app del panel a la lista de excepciones (Bypass list).
- **Create**.

La sección **GitHub** del panel avisa hasta que exista esta regla.

## Si algo falla

- **Olvidaste tu contraseña de administrador**: en /admin, **Use Admin Secret**
  → **Reset Admin Password**.
- **Perdiste la clave maestra**: en Cloudflare pon una nueva en el servicio
  (**Settings** → **Variables and Secrets** → `ADMIN_SECRET`), abre el asistente
  con ella y elige **Start Over**. Las contraseñas se conservan; hay que volver a
  conectar la app de GitHub.
- **El servicio de Cloudflare se cae**: el sitio sigue en línea; solo el panel
  deja de dejar entrar a gente nueva hasta que vuelva.

## Para un cliente en el futuro

El mismo servicio sirve para varios sitios, cada uno con sus usuarios: en el
asistente, **Manage Other Sites** → agregar un sitio. Si prefieres separarlos
del todo, instala un servicio aparte por cliente con el mismo botón.
