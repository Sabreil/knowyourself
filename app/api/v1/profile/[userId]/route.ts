import { NextResponse } from "next/server";
import { getProfile } from "@/lib/profile";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;
  const profile = await getProfile(userId);

  if (!profile) {
    return NextResponse.json(
      { error: "Profile not found", userId },
      { status: 404 }
    );
  }

  return NextResponse.json(profile);
}
