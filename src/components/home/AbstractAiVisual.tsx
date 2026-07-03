"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Blocks,
  ClipboardList,
  Presentation,
  RefreshCw,
  UsersRound
} from "lucide-react";

const stages = [
  {
    icon: ClipboardList,
    title: "合作需求",
    detail: "对象与招生目标"
  },
  {
    icon: Blocks,
    title: "课程模块组合",
    detail: "主题、课时、任务"
  },
  {
    icon: UsersRound,
    title: "师资团队匹配",
    detail: "讲师与助教配置"
  },
  {
    icon: Presentation,
    title: "教学与工作坊交付",
    detail: "课堂流程与练习"
  },
  {
    icon: RefreshCw,
    title: "学习成果与复训升级",
    detail: "复盘、陪跑、迭代"
  }
];

const deliverables = ["课程大纲", "讲师手册", "课堂任务", "课后陪跑"];

export function AbstractAiVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-hero border border-white/80 bg-white shadow-card sm:h-[400px] lg:h-[520px]">
      <div className="absolute inset-0 bg-[linear-gradient(145deg,#ffffff_0%,#f7fbff_58%,#eef6ff_100%)]" />
      <div className="absolute inset-0 subtle-grid opacity-70" />

      <div className="relative grid h-full min-w-0 content-start gap-3 p-4 sm:p-6 lg:grid-cols-[1fr_1.05fr] lg:content-center lg:gap-6 lg:p-8">
        <div className="hidden min-w-0 flex-col justify-between gap-3 lg:flex">
          <div className="rounded-[1.5rem] border border-line bg-white/92 p-4 shadow-[0_12px_34px_rgba(15,23,42,0.05)] lg:p-5">
            <p className="text-xs font-semibold text-brand-blue">AI 课程项目引擎</p>
            <h2 className="mt-2 text-lg font-semibold leading-tight text-ink sm:text-xl lg:text-2xl">
              从热点选题到课程交付闭环
            </h2>
            <p className="mt-2 hidden text-sm leading-6 text-muted lg:block">
              把机构需求拆解为可组合的课程模块、师资角色与教学任务。
            </p>
          </div>

          <motion.div
            className="hidden rounded-[1.75rem] border border-white bg-white p-4 shadow-float lg:block lg:p-5"
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-ink">课程产品包</span>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                可复制交付
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {deliverables.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid min-w-0 content-center gap-1.5 sm:gap-2 lg:gap-3">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const isLast = index === stages.length - 1;

            return (
              <div key={stage.title} className="min-w-0">
                <div className="grid min-w-0 grid-cols-[2.25rem_1fr] items-center gap-3 rounded-2xl border border-line bg-white/94 px-3 py-1.5 shadow-[0_10px_28px_rgba(15,23,42,0.045)] sm:py-2 lg:grid-cols-[2.75rem_1fr] lg:px-4 lg:py-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(10,102,255,0.12),rgba(25,199,212,0.12))] text-brand-blue lg:h-11 lg:w-11 lg:rounded-2xl">
                    <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="whitespace-nowrap text-sm font-semibold text-ink lg:text-base">
                      {stage.title}
                    </p>
                    <p className="hidden text-xs leading-5 text-muted lg:block">{stage.detail}</p>
                  </div>
                </div>
                {!isLast ? (
                  <div className="flex h-2.5 items-center justify-center text-brand-blue/42 sm:h-3 lg:h-4">
                    <ArrowDown className="h-3 w-3" aria-hidden />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
