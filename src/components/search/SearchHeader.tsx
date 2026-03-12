interface Props {
  query: string;
  hasSearched: boolean;
  totalResults: number;
}

export default function SearchHeader({
  query,
  hasSearched,
  totalResults,
}: Props) {
  return (
    <div className="mb-10 animate-fade-in-up">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
        {hasSearched && query ? `Results for "${query}"` : "Popular Movies"}
      </h1>
      {totalResults > 0 && (
        <p className="text-gray-500 text-sm">
          {totalResults} {totalResults === 1 ? "movie" : "movies"} found
        </p>
      )}
    </div>
  );
}
