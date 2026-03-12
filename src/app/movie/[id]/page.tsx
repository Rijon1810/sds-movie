"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { Movie } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { useWatchlist } from "@/hooks/useWatchlist";
import { fetchMovieById } from "@/actions/movieActions";
import MovieBackdrop from "@/components/movie/MovieBackdrop";
import MoviePoster from "@/components/movie/MoviePoster";
import MovieMeta from "@/components/movie/MovieMeta";
import MovieGenres from "@/components/movie/MovieGenres";
import RatingBar from "@/components/movie/RatingBar";
import MovieActions from "@/components/movie/MovieActions";
import MovieStats from "@/components/movie/MovieStats";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const {
    watchlist,
    fetchWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useWatchlist();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    if (user) fetchWatchlist();
  }, [user, fetchWatchlist]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await fetchMovieById(id);
        setMovie(data);
      } catch {
        setError("Movie not found or failed to load.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleWatchlistToggle = async () => {
    if (!user || !movie) return;
    setToggling(true);
    if (isInWatchlist(movie.id)) {
      await removeFromWatchlist(movie.id);
    } else {
      await addToWatchlist({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average,
      });
    }
    setToggling(false);
  };

  if (loading) {
    return (
      <div
        className="flex items-center justify-center min-h-[calc(100vh-4rem)]"
        role="status"
      >
        <Loader2
          size={40}
          className="text-red-500 animate-spin"
          aria-hidden="true"
        />
        <span className="ml-3 text-gray-400">Loading movie…</span>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <AlertCircle
          size={48}
          className="mx-auto text-red-500 mb-4"
          aria-hidden="true"
        />
        <h1 className="text-2xl font-bold text-white mb-3">Movie Not Found</h1>
        <p className="text-gray-400 mb-8">{error}</p>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Search
        </Link>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(movie.id);
  const rating = movie.vote_average?.toFixed(1) ?? "N/A";
  const ratingPercent = Math.round((movie.vote_average / 10) * 100);
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <article className="min-h-[calc(100vh-4rem)]">
      <MovieBackdrop backdropPath={movie.backdrop_path} />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors group"
          aria-label="Go back"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-0.5 transition-transform"
            aria-hidden="true"
          />
          Back
        </button>

        <div className="flex flex-col sm:flex-row gap-8 animate-fade-in-up">
          <MoviePoster posterPath={movie.poster_path} title={movie.title} />

          <div className="flex-1 min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-2">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="text-gray-500 italic text-sm mb-4">
                &ldquo;{movie.tagline}&rdquo;
              </p>
            )}

            <MovieMeta
              rating={rating}
              ratingPercent={ratingPercent}
              releaseDate={movie.release_date}
              runtime={movie.runtime}
            />

            <MovieGenres genres={movie.genres ?? []} />

            <RatingBar ratingPercent={ratingPercent} />

            {movie.overview && (
              <div className="mb-8">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Plot
                </h2>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {movie.overview}
                </p>
              </div>
            )}

            <MovieActions
              user={user}
              movieTitle={movie.title}
              inWatchlist={inWatchlist}
              toggling={toggling}
              onToggle={handleWatchlistToggle}
            />
          </div>
        </div>

        {movie.vote_count && (
          <MovieStats
            rating={rating}
            voteCount={movie.vote_count}
            year={year}
            runtime={movie.runtime}
          />
        )}
      </div>
    </article>
  );
}
