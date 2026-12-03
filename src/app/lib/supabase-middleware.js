import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

const PUBLIC_PATHS = ["/", "/contact", "/login", "/register", "/auth"];
const EXACT_PUBLIC_PATHS = ["/product"];

function isPublicPath(pathname) {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (EXACT_PUBLIC_PATHS.includes(normalized)) return true;

  return PUBLIC_PATHS.some((path) =>
    path === "/"
      ? normalized === "/"
      : normalized === path || normalized.startsWith(`${path}/`)
  );
}

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANTE: No ejecutar código pesado entre createServerClient y getUser.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  const redirectTo = (pathnameTo) => {
    const url = request.nextUrl.clone();
    url.pathname = pathnameTo;
    url.search = "";
    const response = NextResponse.redirect(url);
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });
    return response;
  };

  if (!user && !isPublicPath(pathname)) {
    return redirectTo("/login");
  }

  if (user && (pathname === "/login" || pathname === "/register")) {
    return redirectTo("/");
  }

  return supabaseResponse;
}
