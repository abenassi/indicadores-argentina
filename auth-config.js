// ============================================================================
//  CONFIGURACIÓN DE ACCESO
// ============================================================================
//
//  1) CLIENT_ID: pegá acá el "OAuth 2.0 Client ID" que crees en Google Cloud
//     Console (tipo "Web application"). Pasos:
//       - Andá a https://console.cloud.google.com/apis/credentials
//       - Creá un proyecto (o usá uno existente).
//       - "Create Credentials" -> "OAuth client ID" -> Application type: "Web application".
//       - En "Authorized JavaScript origins" agregá la URL de tu GitHub Pages,
//         por ejemplo:  https://abenassi.github.io
//         (sin barra final; agregá también http://localhost:8000 si querés probar local)
//       - Copiá el "Client ID" (termina en .apps.googleusercontent.com) y pegalo abajo.
//
//  2) ALLOWED_EMAILS: la lista blanca de correos autorizados. Para agregar a
//     alguien, sumá su Gmail a este array. Por ahora sólo estás vos.
//
//  NOTA IMPORTANTE DE SEGURIDAD:
//  GitHub Pages sirve archivos estáticos de forma pública. Este login es una
//  barrera "cosmética": impide el acceso casual, pero el contenido del tablero
//  (que además usa datos 100% públicos de datos.gob.ar) sigue siendo descargable
//  por alguien técnico que inspeccione el sitio. Si necesitás control de acceso
//  REAL, ver el README (sección "Seguridad real con Cloudflare Access").
// ============================================================================

window.AUTH_CONFIG = {
    // TODO: pegá tu Client ID de Google acá:
    CLIENT_ID: "PEGA_TU_CLIENT_ID_ACA.apps.googleusercontent.com",

    // Correos autorizados (en minúsculas):
    ALLOWED_EMAILS: [
        "agusbenassi@gmail.com"
    ]
};
