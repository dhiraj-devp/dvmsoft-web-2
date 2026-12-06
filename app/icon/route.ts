import { getContent } from "@/lib/cms";
import { readFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";

const fallback = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#070708"/>
  <circle cx="16" cy="16" r="3.5" fill="#9EBEFF"/>
</svg>`;

export const dynamic = "force-dynamic";

export async function GET() {
  const { site } = await getContent();
  if (site.faviconUrl) {
    try {
      const file = await readFile(path.join(process.cwd(), "public", site.faviconUrl.replace(/^\//, "")));
      const ext = path.extname(site.faviconUrl).toLowerCase();
      const type =
        ext === ".png"
          ? "image/png"
          : ext === ".jpg" || ext === ".jpeg"
            ? "image/jpeg"
            : ext === ".webp"
              ? "image/webp"
              : ext === ".ico"
                ? "image/x-icon"
                : "image/svg+xml";
      return new NextResponse(file, {
        headers: { "Content-Type": type, "Cache-Control": "no-store" },
      });
    } catch {
      // fall through
    }
  }
  return new NextResponse(fallback, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store" },
  });
}
