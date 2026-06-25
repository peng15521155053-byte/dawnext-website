"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpenCheck, GraduationCap, Network } from "lucide-react";

export function AbstractAiVisual() {
  const shouldReduceMotion = useReducedMotion();
  const floatAnimation = shouldReduceMotion
    ? undefined
    : {
        y: [0, -12, 0],
        rotate: [0, 1.5, 0]
      };

  return (
    <div className="relative h-[180px] w-full overflow-hidden rounded-hero border border-white/80 bg-white shadow-card sm:h-[300px] lg:h-[520px]">
      <div className="absolute inset-0 soft-panel" />
      <div className="absolute inset-0 subtle-grid opacity-80" />
      <div className="absolute inset-x-8 bottom-6 h-20 rounded-pill bg-gradient-to-r from-brand-blue/10 via-brand-cyan/10 to-brand-violet/10 blur-xl" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-28 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] border border-white bg-white shadow-float sm:h-44 sm:w-60 sm:rounded-[2rem] lg:h-60 lg:w-80"
        animate={floatAnimation}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-4 rounded-[1.5rem] bg-gradient-to-br from-brand-blue/12 via-white to-brand-cyan/16" />
        <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-violet text-base font-semibold text-white shadow-[0_16px_42px_rgba(10,102,255,0.28)] sm:h-20 sm:w-20 sm:text-2xl lg:h-24 lg:w-24">
          AI
        </div>
        <div className="absolute left-5 top-6 h-2 w-24 rounded-full bg-brand-blue/18 sm:w-32" />
        <div className="absolute bottom-6 right-5 h-2 w-20 rounded-full bg-brand-cyan/20 sm:w-28" />
      </motion.div>
      <motion.div
        className="absolute left-[10%] top-[18%] flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-cyan/70 to-white text-brand-blue shadow-[0_16px_36px_rgba(25,199,212,0.22)] sm:h-20 sm:w-20"
        animate={shouldReduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <BookOpenCheck className="h-5 w-5 sm:h-8 sm:w-8" aria-hidden />
      </motion.div>
      <motion.div
        className="absolute bottom-[17%] right-[10%] flex h-14 w-14 items-center justify-center rounded-full border border-brand-violet/20 bg-white text-brand-violet shadow-[0_18px_42px_rgba(109,93,251,0.16)] sm:h-24 sm:w-24"
        animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Network className="h-5 w-5 sm:h-8 sm:w-8" aria-hidden />
      </motion.div>
      <div className="absolute right-[24%] top-[14%] hidden h-12 w-12 items-center justify-center rounded-2xl border border-brand-blue/10 bg-white text-brand-blue shadow-[0_14px_36px_rgba(10,102,255,0.12)] sm:flex">
        <GraduationCap className="h-6 w-6" aria-hidden />
      </div>
      <div className="absolute bottom-[18%] left-1/2 h-20 w-[72%] -translate-x-1/2 rounded-[50%] border border-brand-blue/10" />
      <div className="absolute bottom-[24%] left-1/2 h-12 w-[54%] -translate-x-1/2 rounded-[50%] border border-brand-cyan/12" />
      <div className="absolute right-8 top-8 hidden rounded-full border border-white bg-white px-4 py-2 text-xs font-medium text-brand-blue shadow-card sm:block">
        教学场景
      </div>
      <div className="absolute bottom-10 left-8 hidden rounded-full border border-white bg-white px-4 py-2 text-xs font-medium text-brand-blue shadow-card sm:block">
        能力成长
      </div>
    </div>
  );
}
