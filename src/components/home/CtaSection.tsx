import { homeContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AnimatedSection } from "./AnimatedSection";

export function CtaSection() {
  const { cta } = homeContent;

  return (
    <AnimatedSection id="contact" className="bg-white section-pad">
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-hero border border-white bg-[linear-gradient(135deg,#eef6ff_0%,#ffffff_48%,#effcff_100%)] p-8 shadow-card sm:p-12 lg:p-16">
          <div className="absolute right-0 top-0 h-72 w-72 translate-x-16 -translate-y-20 rounded-full bg-brand-blue/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 -translate-x-16 translate-y-20 rounded-full bg-brand-cyan/10 blur-3xl" />
          <div className="relative max-w-[780px]">
            <p className="mb-4 text-sm font-semibold text-brand-blue">{cta.eyebrow}</p>
            <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
              {cta.title}
            </h2>
            <p className="mt-5 max-w-readable text-base leading-8 text-muted sm:text-lg">
              {cta.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#footer">{cta.primaryCta}</ButtonLink>
              <ButtonLink href="#process" variant="secondary">
                {cta.secondaryCta}
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-3 rounded-panel border border-white bg-white/86 p-4 shadow-[0_14px_42px_rgba(15,23,42,0.05)] sm:grid-cols-[1fr_1fr_1fr_auto]">
              {cta.fields.map((field) => (
                <div
                  key={field}
                  className="min-h-12 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-muted"
                >
                  {field}
                </div>
              ))}
              <div className="flex min-h-12 items-center justify-center rounded-full bg-brand-blue px-5 text-sm font-semibold text-white">
                提交需求
              </div>
            </div>
            <p className="mt-3 text-xs leading-6 text-muted">
              表单为初版视觉占位，真实联系方式与提交方式待补充后接入。
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
