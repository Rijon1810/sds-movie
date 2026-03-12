import Image from "next/image";
import { Movie } from "@/types";
import { TMDB_IMAGE_BASE } from "@/lib/tmdb";

interface Props {
  movies: Movie[];
}

function PosterRow({
  movies,
  className,
}: {
  movies: Movie[];
  className?: string;
}) {
  const doubled = [...movies, ...movies];
  return (
    <div className={`flex gap-3 flex-shrink-0 ${className ?? ""}`}>
      {doubled.map((movie, i) => (
        <div
          key={`${movie.id}-${i}`}
          className="relative w-[160px] sm:w-[180px] flex-shrink-0 aspect-[2/3] rounded-lg overflow-hidden"
        >
          <Image
            src={
              movie.poster_path
                ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
                : "/placeholder-movie.svg"
            }
            alt=""
            fill
            sizes="180px"
            className="object-cover"
            unoptimized
          />
        </div>
      ))}
    </div>
  );
}

export default function HeroBg({ movies }: Props) {
  if (!movies.length) return null;

  const row1 = movies.slice(0, 10);
  const row2 = [...movies.slice(5, 10), ...movies.slice(0, 5)];
  const row3 = movies.slice(2, 10);

  return (
    <div
      className="absolute inset-0 overflow-hidden opacity-50"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3 h-full py-6">
        <PosterRow movies={row1} className="hero-scroll-1" />
        <PosterRow movies={row2} className="hero-scroll-2" />
        <PosterRow movies={row3} className="hero-scroll-3" />
      </div>

      <div className="absolute inset-0 bg-gray-950/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-gray-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-gray-950/80" />
    </div>
  );
}
