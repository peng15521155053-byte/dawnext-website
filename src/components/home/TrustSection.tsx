import { homeContent } from "@/content/home";
import { AnimatedSection } from "./AnimatedSection";
import { HomeIcon } from "./icon-map";
import { SectionHeading } from "./SectionHeading";

export function TrustSection() {
  return (
    <AnimatedSection className="bg-white section-pad-sm">
      <div className="page-shell">
        <SectionHeading
          eyebrow="核心支撑"
          title="从课程研发到项目交付，提供完整支撑"
          description="不只提供课程内容，也协助合作机构完成师资、教学、运营和课后陪跑。"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {homeContent.trust.map((item) => (
            <article
              key={item.title}
              className="rounded-card border border-line bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-card sm:p-7"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-brand-blue">
                <HomeIcon name={item.icon} className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
