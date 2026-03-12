import { NextRequest, NextResponse } from "next/server";
import { getMovieById } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  if (!id || isNaN(Number(id))) {
    return NextResponse.json(
      { error: "Valid movie ID required" },
      { status: 400 },
    );
  }

  try {
    const movie = await getMovieById(Number(id));
    if (!movie) {
      return NextResponse.json({ error: "Movie not found" }, { status: 404 });
    }
    return NextResponse.json(movie);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to fetch movie";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
