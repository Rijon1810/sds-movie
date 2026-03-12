import Link from "next/link";
import { Bookmark, Search } from "lucide-react";

export default function WatchlistEmpty() {
  return (
    <div className="text-center py-20 animate-fade-in-up">
      <div className="w-24 h-24 rounded-full bg-gray-900 flex items-center justify-center mx-auto mb-6 border border-white/5">
        <Bookmark size={36} className="text-gray-700" aria-hidden="true" />
      </div>
      <h2 className="text-xl font-semibold text-gray-400 mb-2">
        Your watchlist is empty
      </h2>
      <p className="text-sm text-gray-600 mb-8">
        Start exploring and save movies you want to watch later.
      </p>
      <Link
        href="/search"
        className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors"
      >
        <Search size={16} aria-hidden="true" />
        Discover Movies
      </Link>
    </div>
  );
}
