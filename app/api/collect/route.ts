import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { path?: string; referrer?: string };
  const path = String(body.path ?? "").slice(0, 200);
  if (!path || path.startsWith("/admin") || path.startsWith("/api")) {
    return NextResponse.json({ ok: true });
  }
  await prisma.pageView.create({
    data: {
      path,
      referrer: String(body.referrer ?? "").slice(0, 300),
    },
  });
  return NextResponse.json({ ok: true });
}
