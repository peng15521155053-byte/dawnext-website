import { FileCheck2 } from "lucide-react";
import { homeContent } from "@/content/home";
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeading } from "./SectionHeading";

export function CasesSection() {
  if (homeContent.cases.length === 0) {
    return null;
  }

  return (
    <AnimatedSection id="cases" className="bg-soft section-pad">
      <div className="page-shell">
        <SectionHeading
          eyebrow="案例展示"
          title="案例区只展示真实、可授权、可核验的资料"
          description="当前先保留案例展示结构，不填充虚构合作单位、成果数据、认证信息或讲师经历。"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {homeContent.cases.map((item) => (
            <article
              key={item.title}
              className="min-w-0 rounded-panel border border-dashed border-blue-200 bg-white p-7 shadow-[0_14px_42px_rgba(15,23,42,0.05)]"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-brand-blue">
                <FileCheck2 className="h-7 w-7" aria-hidden />
              </div>
              <p className="mb-3 inline-flex rounded-full bg-[#fff8ea] px-3 py-1 text-xs font-semibold text-brand-gold">
                {item.label}
              </p>
              <h3 className="text-2xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
