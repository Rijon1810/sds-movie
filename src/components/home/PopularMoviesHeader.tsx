import Link from "next/link";

export default function PopularMoviesHeader() {
  return (
    <div className="flex items-center justify-between mb-6 pt-10">
      <h2
        id="popular-heading"
        className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3"
      >
        Popular Right Now
      </h2>
      <Link
        href="/search"
        className="text-sm text-red-400 hover:text-red-300 transition-colors underline underline-offset-2"
      >
        View all →
      </Link>
    </div>
  );
}
