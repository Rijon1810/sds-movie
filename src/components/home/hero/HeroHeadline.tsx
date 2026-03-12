export default function HeroHeadline() {
  return (
    <>
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
        Unlimited Movies,
        <br />
        <span className="text-red-500">Your Watchlist</span>
      </h1>

      <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
        Discover trending films, explore detailed info, and build your personal
        watchlist &mdash; all in one beautiful place.
      </p>
    </>
  );
}
