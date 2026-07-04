# indicadores-argentina

Tablero de indicadores de seguimiento de la economía argentina.

Todos los indicadores provienen de la [API de Series de Tiempo de la República Argentina](http://apis.datos.gob.ar/series).

## Acceso restringido con Google (GitHub Pages)

El tablero está protegido por un login de Google: solo los correos que figuran en
la lista blanca pueden verlo. La configuración vive en [`auth-config.js`](auth-config.js).

### Puesta en marcha (una sola vez)

1. **Crear el OAuth Client ID de Google**
   - Entrá a <https://console.cloud.google.com/apis/credentials>.
   - Creá (o elegí) un proyecto.
   - *Create Credentials → OAuth client ID → Application type: Web application*.
   - En **Authorized JavaScript origins** agregá la URL de tu GitHub Pages, por ejemplo
     `https://abenassi.github.io` (sin barra final). Si querés probar localmente,
     agregá también `http://localhost:8000`.
   - Copiá el **Client ID** (termina en `.apps.googleusercontent.com`).

2. **Pegar el Client ID** en `auth-config.js`, en el campo `CLIENT_ID`.

3. **Autorizar correos**: agregá los Gmail permitidos al array `ALLOWED_EMAILS`
   de `auth-config.js` (por defecto solo está `agusbenassi@gmail.com`).

4. **Activar GitHub Pages**: en el repo, *Settings → Pages → Build and deployment*,
   fuente *Deploy from a branch*, rama `master` (o `main`), carpeta `/ (root)`.

### Cómo agregar o quitar personas

Editá la lista `ALLOWED_EMAILS` en `auth-config.js` y hacé commit. No hace falta
tocar nada más.

## ⚠️ Alcance de esta protección

GitHub Pages sirve archivos estáticos de forma **pública**: este login es una barrera
que impide el acceso casual, pero **no es control de acceso real**. El HTML del tablero
se puede descargar inspeccionando el sitio, y de todos modos los datos que muestra son
públicos (provienen de datos.gob.ar). Sirve para "que no lo encuentre ni lo use
cualquiera", no para proteger información sensible.

### Seguridad real con Cloudflare Access (opcional)

Si en algún momento necesitás que el servidor **de verdad** rechace a quien no esté
autorizado, la opción gratuita recomendada es **Cloudflare Pages + Cloudflare Access**:

1. Creá una cuenta en Cloudflare y conectá este repositorio a **Cloudflare Pages**
   (hostea el mismo `index.html`, sin cambios).
2. En **Zero Trust → Access → Applications**, creá una aplicación self-hosted
   apuntando al dominio de tu sitio.
3. Definí una política que permita solo tu email (o un dominio), con **Google** como
   proveedor de identidad.

Con eso, Cloudflare exige el login antes de servir cualquier byte del sitio: es
verificación del lado del servidor, no cosmética. En ese caso el gate de `auth-config.js`
deja de ser necesario.
