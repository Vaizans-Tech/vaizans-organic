import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/session";

/**
 * Get the logged-in admin's email, or null
 * @returns {Promise<string|null>}
 */
export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token");
    return await verifySessionToken(token?.value);
  } catch (error) {
    console.error("Get user error:", error);
    return null;
  }
}

/**
 * Check if user is authenticated
 * @returns {Promise<boolean>}
 */
export async function isAuthenticated() {
  return (await getCurrentUser()) !== null;
}

/**
 * For API routes: returns a 401 response when the caller is not the admin,
 * or null when the request may continue.
 *   const denied = await requireAdmin(); if (denied) return denied;
 */
export async function requireAdmin() {
  if (await isAuthenticated()) return null;
  return NextResponse.json(
    { success: false, error: "Unauthorized" },
    { status: 401 }
  );
}
