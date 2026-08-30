import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const PRIVATE_ROBOTS = "noindex, nofollow, noarchive, nosnippet";

export function proxy(request: NextRequest) {
  const profileIndex = request.url.indexOf("/profiles/");

  if (profileIndex >= 0) {
    const pathOnly = request.url.slice(profileIndex).split(/[?#]/, 1)[0];
    try {
      decodeURIComponent(pathOnly);
    } catch {
      return new NextResponse("Bad Request", {
        status: 400,
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
          "X-Robots-Tag": PRIVATE_ROBOTS,
          "Content-Type": "text/plain; charset=utf-8",
        },
      });
    }
  }

  const { pathname } = request.nextUrl;
  const unknownProfileWithTrailingSlash = pathname.startsWith("/profiles/")
    && pathname !== "/profiles/riverside-works-demonstration/";
  if (pathname !== "/" && pathname.endsWith("/") && !unknownProfileWithTrailingSlash) {
    const destination = new URL(`${request.nextUrl.origin}${pathname.slice(0, -1)}${request.nextUrl.search}`);
    return NextResponse.redirect(destination, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
