"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, Loader2, Play } from "lucide-react";
import { User } from "@/types";

interface Props {
  user: User | null;
  movieTitle: string;
  inWatchlist: boolean;
  toggling: boolean;
  onToggle: () => void;
}

export default function MovieActions({
  user,
  movieTitle,
  inWatchlist,
  toggling,
  onToggle,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {user ? (
        <button
          onClick={onToggle}
          disabled={toggling}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
            inWatchlist
              ? "bg-green-600/20 text-green-400 border border-green-600/40 hover:bg-red-600/20 hover:text-red-400 hover:border-red-600/40"
              : "bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-900/30"
          } disabled:opacity-60 disabled:cursor-not-allowed`}
          aria-label={
            inWatchlist
              ? `Remove ${movieTitle} from watchlist`
              : `Add ${movieTitle} to watchlist`
          }
        >
          {toggling ? (
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          ) : inWatchlist ? (
            <BookmarkCheck size={16} aria-hidden="true" />
          ) : (
            <Bookmark size={16} aria-hidden="true" />
          )}
          {inWatchlist ? "Saved to Watchlist" : "Add to Watchlist"}
        </button>
      ) : (
        <Link
          href="/login"
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm bg-red-600 hover:bg-red-500 text-white transition-all"
        >
          <Bookmark size={16} aria-hidden="true" />
          Log in to Save
        </Link>
      )}

      <Link
        href="/search"
        className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 hover:border-white/20 transition-all"
      >
        <Play size={16} aria-hidden="true" />
        More Movies
      </Link>
    </div>
  );
}
