interface Props {
  rating: string;
  voteCount: number;
  year: string | number;
  runtime?: number;
}

export default function MovieStats({
  rating,
  voteCount,
  year,
  runtime,
}: Props) {
  const stats = [
    { label: "Rating", value: `${rating}/10` },
    { label: "Votes", value: voteCount.toLocaleString() },
    { label: "Year", value: String(year) },
    { label: "Runtime", value: runtime ? `${runtime} min` : "N/A" },
  ];

  return (
    <div className="mt-12 p-6 bg-gray-900 rounded-2xl border border-white/5">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Statistics
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {stats.map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
