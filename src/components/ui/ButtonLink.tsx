import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2",
        variant === "primary" &&
          "bg-brand-blue text-white shadow-[0_16px_36px_rgba(10,102,255,0.24)] hover:bg-brand-blueDark",
        variant === "secondary" &&
          "border border-line bg-white text-ink hover:border-brand-blue hover:text-brand-blue",
        variant === "ghost" && "text-brand-blue hover:bg-blue-50",
        className
      )}
    >
      <span className="whitespace-nowrap">{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
