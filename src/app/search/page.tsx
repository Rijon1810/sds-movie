"use client";

import { useState, useEffect, useCallback } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import MovieCard from "@/components/home/MovieCard";
import SearchHeader from "@/components/search/SearchHeader";
import SearchBar from "@/components/search/SearchBar";
import SearchEmpty from "@/components/search/SearchEmpty";
import { Movie } from "@/types";
import { useAuth } from "@/context/AuthContext";
import { useWatchlist } from "@/hooks/useWatchlist";
import { fetchPopularMovies, searchMovies } from "@/actions/movieActions";

export default function SearchPage() {
  const { user } = useAuth();
  const {
    watchlist,
    fetchWatchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useWatchlist();
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalResults, setTotalResults] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (user) fetchWatchlist();
  }, [user, fetchWatchlist]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const data = await fetchPopularMovies();
        setMovies(data.results ?? []);
        setTotalResults(data.total_results ?? 0);
      } catch {
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSearch = useCallback(async (searchQuery: string) => {
    setLoading(true);
    setError("");
    setHasSearched(true);
    try {
      const data = await searchMovies(searchQuery);
      setMovies(data.results ?? []);
      setTotalResults(data.total_results ?? 0);
    } catch {
      setError("Something went wrong. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) handleSearch(query.trim());
  };

  const handleWatchlistToggle = async (movie: Movie) => {
    if (!user) return;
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
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-10 max-w-7xl mx-auto">
      <SearchHeader
        query={query}
        hasSearched={hasSearched}
        totalResults={totalResults}
      />

      <SearchBar
        query={query}
        loading={loading}
        isAuthenticated={!!user}
        onChange={setQuery}
        onSubmit={handleSubmit}
      />

      {loading && (
        <div
          className="flex items-center justify-center py-20"
          role="status"
          aria-label="Loading movies"
        >
          <Loader2
            size={32}
            className="text-red-500 animate-spin"
            aria-hidden="true"
          />
          <span className="ml-3 text-gray-400">Loading movies…</span>
        </div>
      )}

      {error && !loading && (
        <div
          className="flex items-center gap-3 p-4 bg-red-900/20 border border-red-900/40 rounded-xl text-red-400 mb-8"
          role="alert"
        >
          <AlertCircle size={18} aria-hidden="true" />
          {error}
        </div>
      )}

      {!loading && !error && movies.length === 0 && hasSearched && (
        <SearchEmpty />
      )}

      {!loading && movies.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 stagger-children">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              inWatchlist={isInWatchlist(movie.id)}
              onWatchlistToggle={handleWatchlistToggle}
              isAuthRequired={!user}
            />
          ))}
        </div>
      )}

      {user && watchlist.length > 0 && (
        <p className="mt-8 text-center text-sm text-gray-600">
          You have {watchlist.length}{" "}
          {watchlist.length === 1 ? "movie" : "movies"} saved.{" "}
          <Link
            href="/watchlist"
            className="text-red-400 hover:text-red-300 underline underline-offset-2"
          >
            View watchlist →
          </Link>
        </p>
      )}
    </div>
  );
}
