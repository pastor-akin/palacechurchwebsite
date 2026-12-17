import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Serves the West Warren site at westwarren.palace.church.
//
// The West Warren pages live in src/app/west-warren. When someone visits
// westwarren.palace.church/anything, we quietly show /west-warren/anything
// while the address bar keeps saying westwarren.palace.church.
// Every other address (the Stoughton site) is left alone.

const WEST_WARREN_HOSTS = ["westwarren.palace.church"];

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (!WEST_WARREN_HOSTS.includes(host)) return NextResponse.next();

  const url = request.nextUrl.clone();
  const path = url.pathname;

  // westwarren.palace.church/west-warren/... → tidy it to westwarren.palace.church/...
  if (path === "/west-warren" || path.startsWith("/west-warren/")) {
    url.pathname = path.slice("/west-warren".length) || "/";
    return NextResponse.redirect(url);
  }

  url.pathname = path === "/" ? "/west-warren" : `/west-warren${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals and files in /public (images, videos, icons).
  matcher: ["/((?!_next/|api/|images/|videos/|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
