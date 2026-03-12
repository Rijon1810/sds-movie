interface Props {
  ratingPercent: number;
}

export default function RatingBar({ ratingPercent }: Props) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
        <span>Audience Score</span>
        <span>{ratingPercent}%</span>
      </div>
      <div
        className="h-1.5 bg-gray-800 rounded-full overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-red-600 to-yellow-500 rounded-full transition-all duration-700"
          style={{ width: `${ratingPercent}%` }}
        />
      </div>
    </div>
  );
}
