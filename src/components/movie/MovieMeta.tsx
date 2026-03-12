import { Star, Calendar, Clock } from "lucide-react";

interface Props {
  rating: string;
  ratingPercent: number;
  releaseDate: string;
  runtime?: number;
}

export default function MovieMeta({
  rating,
  ratingPercent,
  releaseDate,
  runtime,
}: Props) {
  return (
    <div
      className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6"
      aria-label="Movie details"
    >
      <div
        className="flex items-center gap-1.5"
        aria-label={`Rating: ${rating} out of 10 (${ratingPercent}%)`}
      >
        <Star
          size={16}
          className="text-yellow-400"
          fill="currentColor"
          aria-hidden="true"
        />
        <span className="text-white font-semibold">{rating}</span>
        <span className="text-gray-600">/ 10</span>
      </div>

      <div className="flex items-center gap-1.5">
        <Calendar size={14} aria-hidden="true" />
        <span>{releaseDate}</span>
      </div>

      {runtime && (
        <div className="flex items-center gap-1.5">
          <Clock size={14} aria-hidden="true" />
          <span>{runtime} min</span>
        </div>
      )}
    </div>
  );
}
