import { homeContent } from "@/content/home";
import { AnimatedSection } from "./AnimatedSection";
import { HomeIcon } from "./icon-map";
import { SectionHeading } from "./SectionHeading";

export function DisciplinesSection() {
  return (
    <AnimatedSection id="disciplines" className="bg-soft section-pad">
      <div className="page-shell">
        <SectionHeading
          eyebrow="六大专业方向"
          title="围绕 AI 教育与应用落地，建立可持续能力版图"
          description="方向设置强调基础理解、真实应用、教育场景和负责任使用，后续可根据真实课程体系继续扩展。"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeContent.disciplines.map((item) => (
            <article
              key={item.title}
              className="min-w-0 rounded-card border border-white bg-white p-6 shadow-[0_14px_42px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(10,102,255,0.1),rgba(25,199,212,0.12))] text-brand-blue">
                <HomeIcon name={item.icon} className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
