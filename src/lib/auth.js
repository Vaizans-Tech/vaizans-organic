import { cookies } from "next/headers";

const ADMIN_EMAIL = "vaizansgroup@gmail.com";

/**
 * Check if user is authenticated
 * @returns {Promise<boolean>}
 */
export async function isAuthenticated() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token");

    if (!token) {
      return false;
    }

    // Decode token to check if it's valid
    try {
      const decoded = Buffer.from(token.value, "base64").toString("utf-8");
      const [email] = decoded.split(":");

      // Verify it's the admin email
      return email === ADMIN_EMAIL;
    } catch {
      return false;
    }
  } catch (error) {
    console.error("Auth check error:", error);
    return false;
  }
}

/**
 * Get current user email
 * @returns {Promise<string|null>}
 */
export async function getCurrentUser() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token");

    if (!token) {
      return null;
    }

    const decoded = Buffer.from(token.value, "base64").toString("utf-8");
    const [email] = decoded.split(":");

    if (email === ADMIN_EMAIL) {
      return email;
    }

    return null;
  } catch (error) {
    console.error("Get user error:", error);
    return null;
  }
}

