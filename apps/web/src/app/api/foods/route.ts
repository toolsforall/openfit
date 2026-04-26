import { NextRequest, NextResponse } from "next/server";
import { searchFoods } from "@/lib/openfit-store";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  return NextResponse.json({ items: searchFoods(query) });
}
