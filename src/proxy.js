import { updateSession } from "./app/lib/supabase-middleware";

export async function proxy(request) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next|favicon\\.ico|.*\\.(?:html|svg|png|jpg|jpeg|gif|webp|ico|css|js|mjs|map|json|txt|xml|webmanifest|woff|woff2|ttf)$).*)",
  ],
};
