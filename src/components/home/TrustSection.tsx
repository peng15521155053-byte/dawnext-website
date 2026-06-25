import { homeContent } from "@/content/home";
import { AnimatedSection } from "./AnimatedSection";
import { HomeIcon } from "./icon-map";

export function TrustSection() {
  return (
    <AnimatedSection className="bg-white section-pad-sm">
      <div className="page-shell">
        <div className="mb-8 flex flex-col gap-4 rounded-panel border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-sm font-semibold text-brand-blue">品牌能力与信任信息</p>
            <p className="mt-2 max-w-readable text-sm leading-7 text-muted">
              先呈现可承接的能力方向，真实资质与案例将在资料核验后补充。
            </p>
          </div>
          <p className="rounded-2xl bg-[#fff8ea] px-4 py-2 text-xs font-semibold leading-5 text-brand-gold sm:max-w-[520px] sm:rounded-full">
            {homeContent.proofNote}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {homeContent.trust.map((item) => {
            const isCredential = item.icon === "badge";
            return (
              <article
                key={item.title}
                className="rounded-card border border-line bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-card"
              >
                <div
                  className={
                    isCredential
                      ? "mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff8ea] text-brand-gold"
                      : "mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-brand-blue"
                  }
                >
                  <HomeIcon name={item.icon} className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
