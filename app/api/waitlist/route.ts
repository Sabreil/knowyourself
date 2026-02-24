import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type WaitlistEntry = {
  name: string;
  email: string;
  created_at: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: string; email?: string } | null;

  const name = body?.name?.trim() ?? "";
  const email = body?.email?.trim().toLowerCase() ?? "";

  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
  }

  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "waitlist.json");

  await fs.mkdir(dataDir, { recursive: true });

  let entries: WaitlistEntry[] = [];

  try {
    const existing = await fs.readFile(filePath, "utf-8");
    entries = JSON.parse(existing) as WaitlistEntry[];
  } catch {
    entries = [];
  }

  const alreadyExists = entries.some((entry) => entry.email === email);
  if (alreadyExists) {
    return NextResponse.json({ success: true, message: "You are already on the waitlist." });
  }

  entries.push({ name, email, created_at: new Date().toISOString() });
  await fs.writeFile(filePath, JSON.stringify(entries, null, 2), "utf-8");

  return NextResponse.json({ success: true, message: "Thanks, you are on the waitlist." });
}
