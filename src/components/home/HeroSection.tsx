import { Sparkles } from "lucide-react";
import { homeContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AbstractAiVisual } from "./AbstractAiVisual";

export function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-white pt-20 lg:h-[clamp(760px,86vh,900px)]">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#ffffff_0%,#f7fbff_64%,#eef6ff_100%)]" />
      <div className="absolute left-1/2 top-20 -z-10 h-64 w-[min(42rem,86vw)] -translate-x-1/2 rounded-full bg-brand-blue/8 blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,#ffffff_82%)]" />
      <div className="page-shell grid min-h-[680px] min-w-0 items-center gap-6 py-8 md:grid-cols-[0.94fr_1.06fr] lg:h-full lg:gap-14">
        <div className="min-w-0">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-brand-blue shadow-[0_10px_30px_rgba(10,102,255,0.08)]">
            <Sparkles className="h-4 w-4" aria-hidden />
            {hero.eyebrow}
          </div>
          <h1 className="max-w-[720px] text-[2rem] font-semibold leading-[1.12] tracking-normal text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-readable text-xl font-medium leading-8 text-brand-blue sm:text-2xl">
            {hero.highlight}
          </p>
          <p className="mt-5 max-w-readable text-base leading-8 text-muted sm:text-lg">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#contact">{hero.primaryCta}</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
          <div className="mt-8 hidden max-w-[640px] grid-cols-2 gap-3 text-sm text-muted sm:grid lg:grid-cols-4">
            {hero.audiences.map((item) => (
              <div key={item} className="rounded-2xl border border-line bg-white/82 px-4 py-3 shadow-[0_10px_32px_rgba(15,23,42,0.05)]">
                <span className="block text-xs text-muted">服务对象</span>
                <span className="mt-1 block font-semibold text-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0">
          <AbstractAiVisual />
        </div>
      </div>
    </section>
  );
}
