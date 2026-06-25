import { CheckCircle2 } from "lucide-react";
import { homeContent } from "@/content/home";
import { AnimatedSection } from "./AnimatedSection";
import { HomeIcon } from "./icon-map";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection() {
  return (
    <AnimatedSection id="services" className="bg-soft section-pad">
      <div className="page-shell">
        <SectionHeading
          eyebrow="三大核心服务"
          title="从认知到应用，让 AI 教育服务进入真实场景"
          description="服务内容围绕课程、应用与方案三条主线展开，既关注技术能力，也关注学习对象和交付质量。"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {homeContent.services.map((service, index) => (
            <article
              key={service.title}
              className="group relative min-w-0 overflow-hidden rounded-panel border border-white bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-hover sm:p-8"
            >
              <div className="absolute right-0 top-0 h-40 w-40 translate-x-10 -translate-y-12 rounded-full bg-brand-blue/8 blur-2xl transition group-hover:bg-brand-cyan/12" />
              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 text-brand-blue">
                    <HomeIcon name={service.icon} className="h-7 w-7" />
                  </div>
                  <span className="text-sm font-semibold text-brand-blue/40">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-ink">{service.title}</h3>
                <p className="mt-4 text-base leading-8 text-muted">{service.description}</p>
                <ul className="mt-8 grid gap-3">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-sm font-medium text-ink">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
