import { Movie } from "@/types";
import PopularMoviesHeader from "@/components/home/PopularMoviesHeader";
import MoviesGrid from "@/components/home/MoviesGrid";

interface PopularMoviesProps {
  movies: Movie[];
}

export default function PopularMovies({ movies }: PopularMoviesProps) {
  return (
    <section
      className="px-4 pb-20 max-w-7xl mx-auto"
      aria-labelledby="popular-heading"
    >
      <PopularMoviesHeader />
      <MoviesGrid movies={movies} />
    </section>
  );
}
