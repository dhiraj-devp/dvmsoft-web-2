import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    company?: string;
    message?: string;
    intent?: string;
  };
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "That email does not look complete." }, { status: 400 });
  }

  await prisma.lead.create({
    data: {
      name,
      email,
      company: String(body.company ?? "").trim(),
      message,
      intent: String(body.intent ?? "").trim(),
    },
  });

  return NextResponse.json({ ok: true });
}
