import { homeContent } from "@/content/home";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";

export function ProcessSection() {
  return (
    <AnimatedSection id="process" className="bg-white section-pad">
      <div className="page-shell">
        <SectionHeading
          eyebrow="合作流程"
          title="用清晰流程降低 AI 教育项目的不确定性"
          description="每一步都围绕真实需求展开，先定义问题，再设计方案，最后通过交付和复盘持续优化。"
        />
        <div className="relative mt-16">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-line md:block xl:left-1/2" />
          <div className="grid gap-5">
            {homeContent.process.map((item, index) => (
              <article
                key={item.step}
                className="relative grid min-w-0 gap-4 rounded-card border border-line bg-white p-6 shadow-[0_12px_38px_rgba(15,23,42,0.05)] md:ml-20 xl:ml-0 xl:grid-cols-2 xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none"
              >
                <div
                  className={
                    index % 2 === 0
                      ? "hidden xl:block"
                      : "hidden rounded-card border border-line bg-white p-8 shadow-[0_12px_38px_rgba(15,23,42,0.05)] xl:block"
                  }
                >
                  {index % 2 === 1 ? <ProcessCard item={item} /> : null}
                </div>
                <div
                  className={
                    index % 2 === 0
                      ? "rounded-card border-line bg-white xl:border xl:p-8 xl:shadow-[0_12px_38px_rgba(15,23,42,0.05)]"
                      : "xl:hidden"
                  }
                >
                  <ProcessCard item={item} />
                </div>
                <span className="absolute -left-[3.25rem] top-7 hidden h-5 w-5 rounded-full border-4 border-white bg-brand-blue shadow-[0_0_0_1px_rgba(10,102,255,0.25)] md:block xl:left-1/2 xl:-translate-x-1/2" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function ProcessCard({
  item
}: {
  item: (typeof homeContent.process)[number];
}) {
  return (
    <>
      <div className="mb-5 text-sm font-semibold text-brand-blue">{item.step}</div>
      <h3 className="text-2xl font-semibold text-ink">{item.title}</h3>
      <p className="mt-3 text-base leading-8 text-muted">{item.description}</p>
    </>
  );
}
