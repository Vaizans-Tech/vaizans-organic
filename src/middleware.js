import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/session";

// Behind Nginx the app listens on 127.0.0.1:3002, so request.url says
// localhost. Build redirects from the domain the browser actually asked for.
function redirectTo(path, request) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "http";
  const base = host ? `${proto}://${host}` : request.url;
  return NextResponse.redirect(new URL(path, base));
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth-token")?.value;
  const isAdmin = (await verifySessionToken(token)) !== null;

  // Protect dashboard routes
  if (pathname.startsWith("/dashboard") && !isAdmin) {
    return redirectTo("/login", request);
  }

  // Already logged in: skip the login page
  if (pathname === "/login" && isAdmin) {
    return redirectTo("/dashboard", request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
