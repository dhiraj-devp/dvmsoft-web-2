import { prisma } from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/svg+xml", "image/x-icon", "image/vnd.microsoft.icon"]);
const MAX = 2 * 1024 * 1024;

export async function saveUpload(file: File, kind = "image") {
  if (!ALLOWED.has(file.type)) {
    throw new Error("Use a PNG, JPG, WEBP, SVG, or ICO file.");
  }
  if (file.size > MAX) {
    throw new Error("Keep the file under 2 MB.");
  }

  const ext = extension(file);
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const filename = `${id}${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, filename), buffer);
  const url = `/uploads/${filename}`;

  return prisma.mediaAsset.create({
    data: {
      filename: file.name || filename,
      url,
      mime: file.type,
      size: file.size,
      kind,
    },
  });
}

function extension(file: File) {
  if (file.type === "image/png") return ".png";
  if (file.type === "image/jpeg") return ".jpg";
  if (file.type === "image/webp") return ".webp";
  if (file.type === "image/svg+xml") return ".svg";
  return ".ico";
}
