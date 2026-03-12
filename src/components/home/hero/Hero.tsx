import { Movie } from '@/types';
import HeroBg from '@/components/home/hero/HeroBg';
import HeroHeadline from '@/components/home/hero/HeroHeadline';
import HeroCTA from '@/components/home/hero/HeroCTA';

interface Props {
  movies: Movie[];
}

export default function Hero({ movies }: Props) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroBg movies={movies} />

      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 animate-fade-in-up">
        <HeroHeadline />
        <HeroCTA />
      </div>

      <div
        className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-gray-950 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
