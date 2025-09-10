import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const locales = ["ro", "en", "de"] as const;
const defaultLocale = "ro";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // ignoră fișierele statice și căile care au deja locală
  if (
    PUBLIC_FILE.test(pathname) ||
    locales.some((l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`)
  ) {
    return;
  }

  // dacă e root "/" → trimite către defaultLocale
  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = `/${defaultLocale}`;
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ["/((?!api|_next|static|fonts|images|favicon.ico).*)"],
};
