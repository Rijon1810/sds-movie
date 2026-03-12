import { Genre } from '@/types';

interface Props {
  genres: Genre[];
}

export default function MovieGenres({ genres }: Props) {
  if (!genres.length) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6" aria-label="Genres">
      {genres.map((g) => (
        <span
          key={g.id}
          className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
        >
          {g.name}
        </span>
      ))}
    </div>
  );
}
