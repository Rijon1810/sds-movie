import { NextRequest, NextResponse } from "next/server";
import { searchMovies, getPopularMovies } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query") ?? "";

  try {
    const data = query.trim()
      ? await searchMovies(query.trim())
      : await getPopularMovies();
    return NextResponse.json(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch movies";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
