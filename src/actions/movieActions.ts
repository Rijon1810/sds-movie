import { Movie, SearchResponse } from "@/types";

export async function fetchPopularMovies(): Promise<SearchResponse> {
  const res = await fetch("/api/movies/search");
  if (!res.ok) throw new Error("Failed to load popular movies");
  return res.json();
}

export async function searchMovies(query: string): Promise<SearchResponse> {
  const res = await fetch(
    `/api/movies/search?query=${encodeURIComponent(query)}`,
  );
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}

export async function fetchMovieById(id: string): Promise<Movie> {
  const res = await fetch(`/api/movies/detail?id=${id}`);
  if (!res.ok) throw new Error("Movie not found");
  return res.json();
}
