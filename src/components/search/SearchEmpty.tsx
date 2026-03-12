import { Film } from "lucide-react";

export default function SearchEmpty() {
  return (
    <div className="text-center py-20 animate-fade-in-up">
      <Film
        size={48}
        className="mx-auto text-gray-700 mb-4"
        aria-hidden="true"
      />
      <h2 className="text-xl font-semibold text-gray-400 mb-2">
        No movies found
      </h2>
      <p className="text-sm text-gray-600">Try a different search term.</p>
    </div>
  );
}
