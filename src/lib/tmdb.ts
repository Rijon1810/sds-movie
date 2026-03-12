import { Movie, SearchResponse } from '@/types';

const TMDB_BASE = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
export const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';

function apiKey() {
  const key = process.env.TMDB_API_KEY;
  if (!key) throw new Error('TMDB_API_KEY is not set in .env.local');
  return key;
}

export async function searchMovies(query: string): Promise<SearchResponse> {
  const url = `${TMDB_BASE}/search/movie?api_key=${apiKey()}&query=${encodeURIComponent(query)}&language=en-US&page=1`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`TMDB search failed: ${res.status}`);
  return res.json();
}

export async function getPopularMovies(): Promise<SearchResponse> {
  const url = `${TMDB_BASE}/movie/popular?api_key=${apiKey()}&language=en-US&page=1`;
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`TMDB popular failed: ${res.status}`);
  return res.json();
}

export async function getMovieById(id: number): Promise<Movie | null> {
  const url = `${TMDB_BASE}/movie/${id}?api_key=${apiKey()}&language=en-US`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`TMDB detail failed: ${res.status}`);
  return res.json();
}
