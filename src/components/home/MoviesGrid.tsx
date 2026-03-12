import { Movie } from "@/types";
import MovieCard from "@/components/home/MovieCard";

interface Props {
  movies: Movie[];
}

export default function MoviesGrid({ movies }: Props) {
  if (!movies.length) {
    return (
      <p className="text-gray-500 text-sm py-10 text-center">
        Could not load movies. Check your API key in{" "}
        <code className="text-gray-400">.env.local</code>.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 stagger-children">
      {movies.slice(0, 10).map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
