import Image from "next/image";
import { TMDB_IMAGE_BASE } from "@/lib/tmdb";

interface Props {
  posterPath: string | null;
  title: string;
}

export default function MoviePoster({ posterPath, title }: Props) {
  const src = posterPath
    ? `${TMDB_IMAGE_BASE}${posterPath}`
    : "/placeholder-movie.svg";

  return (
    <div className="flex-shrink-0 w-48 sm:w-56 mx-auto sm:mx-0">
      <div className="relative aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-white/10">
        <Image
          src={src}
          alt={`${title} poster`}
          fill
          priority
          sizes="(max-width: 640px) 192px, 224px"
          className="object-cover"
          unoptimized
        />
      </div>
    </div>
  );
}
