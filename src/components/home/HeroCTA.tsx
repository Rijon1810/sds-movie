import Link from "next/link";
import { Search, Bookmark } from "lucide-react";

export default function HeroCTA() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <Link
        href="/search"
        className="flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-red-900/30 hover:shadow-red-900/50 hover:-translate-y-0.5 text-base"
      >
        <Search size={18} aria-hidden="true" />
        Search Movies
      </Link>
      <Link
        href="/signup"
        className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5 text-base"
      >
        <Bookmark size={18} aria-hidden="true" />
        Create Watchlist
      </Link>
    </div>
  );
}
