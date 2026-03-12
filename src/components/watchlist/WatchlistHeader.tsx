import Link from "next/link";
import { Bookmark, Search } from "lucide-react";

interface Props {
  count: number;
  loading: boolean;
}

export default function WatchlistHeader({ count, loading }: Props) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 animate-fade-in-up">
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-1 flex items-center gap-3">
          <Bookmark size={28} className="text-red-500" aria-hidden="true" />
          My Watchlist
        </h1>
        <p className="text-gray-500 text-sm">
          {loading
            ? "Loading…"
            : `${count} ${count === 1 ? "movie" : "movies"} saved`}
        </p>
      </div>

      <Link
        href="/search"
        className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded-xl transition-all"
      >
        <Search size={16} aria-hidden="true" />
        Browse Movies
      </Link>
    </div>
  );
}
