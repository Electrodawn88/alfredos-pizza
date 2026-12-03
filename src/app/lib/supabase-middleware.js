import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
 
// Rutas accesibles sin sesión. El resto queda protegido por el middleware.
const PUBLIC_PATHS = ['/login', '/auth']
 
function isPublicPath(pathname) {
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )
}
 
export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({
    request,
  })
 
  // Se crea un cliente nuevo en cada petición para evitar compartir estado entre usuarios
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
         
          supabaseResponse = NextResponse.next({
            request,
          })
 
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
 
          if (headers) {
            Object.entries(headers).forEach(([key, value]) =>
              supabaseResponse.headers.set(key, value)
            )
          }
        },
      },
    }
  )
 
  // IMPORTANTE: No colocar código pesado entre createServerClient y la lectura del usuario/claims
  const { data: { user } } = await supabase.auth.getUser()
 
  // Protección de rutas: todo requiere sesión salvo PUBLIC_PATHS
  const { pathname } = request.nextUrl
 
  if (!user && !isPublicPath(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    // Evita bucles de redirección si el usuario ya viene del login
    url.search = ''
    return NextResponse.redirect(url)
  }
 
  // Un usuario autenticado no necesita ver el formulario de login
  if (user && pathname === '/login') {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    url.search = ''
    return NextResponse.redirect(url)
  }
 
  // IMPORTANTE: Retornar siempre supabaseResponse para mantener las cookies sincronizadas
  return supabaseResponse
}