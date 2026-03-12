import HeroHeadline from '@/components/home/hero/HeroHeadline';
import HeroCTA from '@/components/home/hero/HeroCTA';

export default function Hero() {
  return (
    <section className="py-24 px-4 border-b border-white/5">
      <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
        <HeroHeadline />
        <HeroCTA />
      </div>
    </section>
  );
}
