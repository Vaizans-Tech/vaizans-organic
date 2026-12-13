import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const ADMIN_EMAIL = "vaizansgroup@gmail.com";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect dashboard routes
  if (pathname.startsWith("/dashboard")) {
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get("auth-token");

      if (!token) {
        // Redirect to login if not authenticated
        return NextResponse.redirect(new URL("/login", request.url));
      }

      // Verify token
      try {
        const decoded = Buffer.from(token.value, "base64").toString("utf-8");
        const [email] = decoded.split(":");

        if (email !== ADMIN_EMAIL) {
          return NextResponse.redirect(new URL("/login", request.url));
        }
      } catch {
        return NextResponse.redirect(new URL("/login", request.url));
      }
    } catch (error) {
      console.error("Middleware auth error:", error);
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Redirect from login if already authenticated
  if (pathname === "/login") {
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get("auth-token");

      if (token) {
        try {
          const decoded = Buffer.from(token.value, "base64").toString("utf-8");
          const [email] = decoded.split(":");

          if (email === ADMIN_EMAIL) {
            // Already logged in, redirect to dashboard
            return NextResponse.redirect(new URL("/dashboard", request.url));
          }
        } catch {
          // Invalid token, allow login
        }
      }
    } catch (error) {
      // Allow login on error
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};

