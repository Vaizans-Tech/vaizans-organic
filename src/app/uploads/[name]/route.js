import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR, MIME_BY_EXT, SAFE_NAME } from "@/lib/uploads";

// Serves uploaded images. On the server Nginx serves /uploads/ straight from
// disk, so this mainly runs in development or if that Nginx rule is missing.
export async function GET(_request, { params }) {
  const { name } = await params;
  if (!SAFE_NAME.test(name)) return new Response("Not found", { status: 404 });

  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(data, {
      headers: {
        "Content-Type": MIME_BY_EXT[name.split(".").pop()],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
