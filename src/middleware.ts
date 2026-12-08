import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

/**
 * Every page lives under a locale. The new site is English only for now, so
 * every visitor, Bosnian included, lands on /en, and /bs links still work by
 * forwarding there. When the Bosnian translation is back, restore `negotiate`
 * (in git history) and drop the /bs forward.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) return;

  const url = request.nextUrl.clone();
  const other = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  const rest = other ? pathname.slice(other.length + 1) : pathname;
  url.pathname = `/${defaultLocale}${rest === "/" ? "" : rest}`;
  // Temporary (307): /bs comes back once the new site is translated.
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, Next internals and anything with a file extension.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
