import Link from 'next/link';
import { Search, ChevronRight } from 'lucide-react';

export default function HeroCTA() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <Link
        href="/search"
        className="flex items-center justify-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-all duration-200 shadow-2xl shadow-red-900/50 hover:shadow-red-900/70 text-base w-full sm:w-auto group"
      >
        <Search size={18} aria-hidden="true" />
        Search Movies
        <ChevronRight
          size={18}
          className="group-hover:translate-x-0.5 transition-transform"
          aria-hidden="true"
        />
      </Link>

      <Link
        href="/signup"
        className="flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg border border-white/20 hover:border-white/40 backdrop-blur-sm transition-all duration-200 text-base w-full sm:w-auto"
      >
        Get Started Free
      </Link>
    </div>
  );
}
