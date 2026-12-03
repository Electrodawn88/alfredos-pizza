import { updateSession } from './app/lib/supabase-middleware'

// Punto de entrada del middleware: Next solo detecta `middleware.js` en la raíz
// del proyecto o dentro de `src/`, nunca en subcarpetas.
export async function proxy(request) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    // Excluye internals de Next, el favicon y cualquier archivo estático
    // (incluye el service worker en /service-worker.js)
    '/((?!_next|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|mjs|map|json|txt|xml|webmanifest|woff|woff2|ttf)$).*)',
  ],
}
