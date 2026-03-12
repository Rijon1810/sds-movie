"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Plus, Check, Calendar } from "lucide-react";
import { Movie } from "@/types";
import { TMDB_IMAGE_BASE } from "@/lib/tmdb";
import clsx from "clsx";

interface MovieCardProps {
  movie: Movie;
  inWatchlist?: boolean;
  onWatchlistToggle?: (movie: Movie) => void;
  isAuthRequired?: boolean;
}

export default function MovieCard({
  movie,
  inWatchlist = false,
  onWatchlistToggle,
  isAuthRequired = false,
}: MovieCardProps) {
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
    : "/placeholder-movie.svg";

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  return (
    <article className="group relative bg-gray-900 rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50">
      {/* Poster */}
      <div className="relative aspect-[2/3] bg-gray-800 overflow-hidden">
        <Image
          src={posterUrl}
          alt={`${movie.title} movie poster`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rating badge */}
        <div
          className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-yellow-400"
          aria-label={`Rating: ${rating} out of 10`}
        >
          <Star size={10} fill="currentColor" aria-hidden="true" />
          {rating}
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-semibold text-white text-sm leading-tight line-clamp-2 mb-1">
          {movie.title}
        </h3>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <Calendar size={11} aria-hidden="true" />
          <span>{year}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            href={`/movie/${movie.id}`}
            className="flex-1 text-center text-xs font-medium py-2 px-3 rounded-lg bg-red-600 hover:bg-red-500 text-white transition-colors duration-200"
            aria-label={`View details for ${movie.title}`}
          >
            Details
          </Link>
          {onWatchlistToggle && (
            <button
              onClick={() => onWatchlistToggle(movie)}
              disabled={isAuthRequired}
              className={clsx(
                "flex items-center gap-1 text-xs font-medium py-2 px-3 rounded-lg transition-all duration-200",
                inWatchlist
                  ? "bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-red-600/20 hover:text-red-400 hover:border-red-600/40"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white",
                isAuthRequired && "opacity-50 cursor-not-allowed",
              )}
              aria-label={
                inWatchlist
                  ? `Remove ${movie.title} from watchlist`
                  : `Add ${movie.title} to watchlist`
              }
              title={isAuthRequired ? "Log in to add to watchlist" : undefined}
            >
              {inWatchlist ? (
                <Check size={12} aria-hidden="true" />
              ) : (
                <Plus size={12} aria-hidden="true" />
              )}
              {inWatchlist ? "Saved" : "Save"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
