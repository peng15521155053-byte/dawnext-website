"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { homeContent } from "@/content/home";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/86 backdrop-blur-md">
      <div className="page-shell flex h-20 items-center justify-between">
        <Link href="#" className="flex items-center gap-3" aria-label="旦天科技首页">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-violet text-sm font-semibold text-white shadow-[0_12px_30px_rgba(10,102,255,0.22)]">
            DT
          </span>
          <span className="text-base font-semibold text-ink">{homeContent.brand}</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted lg:flex">
          {homeContent.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-brand-blue">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#contact" variant="secondary" className="min-h-10 px-5">
            获取合作方案
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "关闭导航" : "打开导航"}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="absolute left-5 right-5 top-24 rounded-panel border border-line bg-white p-4 shadow-card lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <nav className="grid gap-2">
              {homeContent.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-muted transition hover:bg-blue-50 hover:text-brand-blue"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                className="mt-2 rounded-full bg-brand-blue px-4 py-3 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                获取合作方案
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
