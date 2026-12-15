import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/session";

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth-token")?.value;
  const isAdmin = (await verifySessionToken(token)) !== null;

  // Protect dashboard routes
  if (pathname.startsWith("/dashboard") && !isAdmin) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Already logged in: skip the login page
  if (pathname === "/login" && isAdmin) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
