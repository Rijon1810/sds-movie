"use client";

import { Search } from "lucide-react";

interface Props {
  query: string;
  loading: boolean;
  isAuthenticated: boolean;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SearchBar({
  query,
  loading,
  isAuthenticated,
  onChange,
  onSubmit,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-10 animate-fade-in-up"
      role="search"
    >
      <div className="relative max-w-2xl">
        <label htmlFor="movie-search" className="sr-only">
          Search for movies
        </label>
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id="movie-search"
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by title, genre…"
          className="w-full pl-12 pr-32 py-4 bg-gray-900 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-200 text-sm"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={!query.trim() || loading}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-all duration-200"
        >
          Search
        </button>
      </div>

      {!isAuthenticated && (
        <p className="mt-3 text-xs text-gray-500">
          <a
            href="/login"
            className="text-red-400 hover:text-red-300 underline underline-offset-2"
          >
            Log in
          </a>{" "}
          to save movies to your watchlist.
        </p>
      )}
    </form>
  );
}
