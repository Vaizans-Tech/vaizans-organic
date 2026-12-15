// Signed admin session tokens. Uses Web Crypto so it works both in the
// middleware and in API routes. Token format: base64url(payload).base64url(hmac)

const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

function getSecret() {
  // AUTH_SECRET is preferred; fall back to the admin password so existing
  // setups keep working. Changing either one logs the admin out.
  return process.env.AUTH_SECRET || process.env.ADMIN_PASSWORD || "";
}

function toBase64Url(bytes) {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

async function hmac(data) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return toBase64Url(new Uint8Array(sig));
}

// Constant-time string comparison
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createSessionToken(email) {
  const payload = toBase64Url(
    new TextEncoder().encode(
      JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE })
    )
  );
  return `${payload}.${await hmac(payload)}`;
}

// Returns the admin email if the token is valid, otherwise null
export async function verifySessionToken(token) {
  try {
    if (!token || !getSecret() || !process.env.ADMIN_EMAIL) return null;
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    if (!safeEqual(signature, await hmac(payload))) return null;

    const { email, exp } = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
    if (!exp || exp < Math.floor(Date.now() / 1000)) return null;
    if (email !== process.env.ADMIN_EMAIL) return null;
    return email;
  } catch {
    return null;
  }
}

export { SESSION_MAX_AGE };
