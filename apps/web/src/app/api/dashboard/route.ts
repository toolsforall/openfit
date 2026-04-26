import { NextResponse } from "next/server";
import { buildDashboardSnapshot, getFoodLogEntries, getUserProfile } from "@/lib/openfit-store";

export async function GET() {
  const [entries, profile] = await Promise.all([getFoodLogEntries(), getUserProfile()]);
  return NextResponse.json(buildDashboardSnapshot(entries, profile));
}
