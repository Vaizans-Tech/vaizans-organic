import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createSessionToken, SESSION_MAX_AGE } from "@/lib/session";

// Credentials come from environment variables (.env.local)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate credentials
    if (ADMIN_EMAIL && ADMIN_PASSWORD && email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Signed session token, checked by middleware and API routes
      const sessionToken = await createSessionToken(email);

      // Set cookie
      const cookieStore = await cookies();
      cookieStore.set("auth-token", sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: SESSION_MAX_AGE,
        path: "/",
      });

      return NextResponse.json({
        success: true,
        message: "Login successful",
      });
    } else {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed" },
      { status: 500 }
    );
  }
}

