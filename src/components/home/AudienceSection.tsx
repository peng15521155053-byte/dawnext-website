"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { homeContent } from "@/content/home";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";
import { HomeIcon } from "./icon-map";
import { SectionHeading } from "./SectionHeading";

export function AudienceSection() {
  type AudienceId = (typeof homeContent.audiences)[number]["id"];
  const [activeId, setActiveId] = useState<AudienceId>(homeContent.audiences[0].id);
  const shouldReduceMotion = useReducedMotion();
  const active = useMemo(
    () => homeContent.audiences.find((item) => item.id === activeId) ?? homeContent.audiences[0],
    [activeId]
  );

  return (
    <AnimatedSection id="audiences" className="bg-white section-pad">
      <div className="page-shell">
        <SectionHeading
          eyebrow="四类人群解决方案"
          title="不同对象，不同路径，同一个清晰目标"
          description="首页只保留真实可承接的服务方向，具体方案在沟通后根据对象、目标和资源条件细化。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {homeContent.audiences.map((item) => {
              const selected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={cn(
                    "min-w-0 rounded-card border p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2",
                    selected
                      ? "border-brand-blue bg-blue-50 text-brand-blue shadow-[0_16px_42px_rgba(10,102,255,0.12)]"
                      : "border-line bg-white text-muted hover:border-brand-blue/40 hover:bg-blue-50/50"
                  )}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-blue shadow-[0_10px_28px_rgba(10,102,255,0.08)]">
                      <HomeIcon name={item.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-base font-semibold">{item.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 rounded-hero border border-line bg-[linear-gradient(145deg,#ffffff_0%,#f7fbff_100%)] p-7 shadow-card sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-brand-blue">
                  <HomeIcon name={active.icon} className="h-4 w-4" />
                  {active.label}方案
                </div>
                <h3 className="max-w-readable text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-5 max-w-readable text-base leading-8 text-muted">
                  {active.description}
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {active.points.map((point) => (
                    <div
                      key={point}
                      className="rounded-3xl border border-white bg-white p-5 shadow-[0_12px_38px_rgba(15,23,42,0.05)]"
                    >
                      <CheckCircle2 className="mb-4 h-5 w-5 text-brand-blue" aria-hidden />
                      <p className="text-sm font-semibold leading-6 text-ink">{point}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
