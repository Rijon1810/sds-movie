"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Calendar, Trash2 } from "lucide-react";
import { TMDB_IMAGE_BASE } from "@/lib/tmdb";
import { WatchlistItem } from "@/types";

interface Props {
  item: WatchlistItem;
  onRemove: (id: number) => void;
}

export default function WatchlistCard({ item, onRemove }: Props) {
  const posterUrl = item.poster_path
    ? `${TMDB_IMAGE_BASE}${item.poster_path}`
    : "/placeholder-movie.svg";
  const year = item.release_date
    ? new Date(item.release_date).getFullYear()
    : "N/A";
  const rating = item.vote_average?.toFixed(1) ?? "N/A";

  return (
    <article className="flex gap-4 bg-gray-900 rounded-xl p-4 border border-white/5 hover:border-white/15 transition-all duration-300 group">
      <Link
        href={`/movie/${item.id}`}
        aria-label={`View details for ${item.title}`}
        className="flex-shrink-0"
      >
        <div className="relative w-16 h-24 rounded-lg overflow-hidden bg-gray-800">
          <Image
            src={posterUrl}
            alt={`${item.title} poster`}
            fill
            sizes="64px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
        </div>
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <Link href={`/movie/${item.id}`}>
            <h2 className="font-semibold text-white leading-tight hover:text-red-400 transition-colors line-clamp-2 text-sm">
              {item.title}
            </h2>
          </Link>
          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={10} aria-hidden="true" />
              {year}
            </span>
            <span
              className="flex items-center gap-1 text-yellow-400"
              aria-label={`Rating: ${rating}`}
            >
              <Star size={10} fill="currentColor" aria-hidden="true" />
              {rating}
            </span>
          </div>
          {item.addedAt && (
            <p className="text-xs text-gray-700 mt-1">
              Added {new Date(item.addedAt).toLocaleDateString()}
            </p>
          )}
        </div>

        <div className="flex gap-2 mt-3">
          <Link
            href={`/movie/${item.id}`}
            className="flex-1 text-center text-xs py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5 transition-all"
            aria-label={`View details for ${item.title}`}
          >
            Details
          </Link>
          <button
            onClick={() => onRemove(item.id)}
            className="flex items-center gap-1 text-xs py-1.5 px-3 rounded-lg bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-900/30 transition-all"
            aria-label={`Remove ${item.title} from watchlist`}
          >
            <Trash2 size={12} aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
