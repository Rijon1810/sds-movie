import { getPopularMovies } from "@/lib/tmdb";
import Hero from "@/components/home/hero/Hero";
import PopularMovies from "@/components/home/PopularMovies";

export default async function HomePage() {
  let movies: Awaited<ReturnType<typeof getPopularMovies>>["results"] = [];
  try {
    const data = await getPopularMovies();
    movies = data.results ?? [];
  } catch {
    movies = [];
  }

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <Hero movies={movies} />
      <PopularMovies movies={movies} />
    </div>
  );
}
