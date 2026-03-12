import Image from "next/image";
import { TMDB_BACKDROP_BASE } from "@/lib/tmdb";

interface Props {
  backdropPath: string | null;
}

export default function MovieBackdrop({ backdropPath }: Props) {
  if (!backdropPath) return null;

  return (
    <div
      className="relative h-[40vh] sm:h-[50vh] overflow-hidden"
      aria-hidden="true"
    >
      <Image
        src={`${TMDB_BACKDROP_BASE}${backdropPath}`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        unoptimized
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-gray-950/10" />
    </div>
  );
}
