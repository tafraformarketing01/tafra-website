import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return NextResponse.next();

  // Arabic is the default; honour a previous manual choice stored in a cookie.
  const cookie = req.cookies.get("NEXT_LOCALE")?.value ?? "";
  const locale = isLocale(cookie) ? cookie : defaultLocale;
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API, Next internals and any file with an extension (images, sitemap.xml, robots.txt …)
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
