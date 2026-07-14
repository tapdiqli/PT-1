import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "gold" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-emerald-brand text-white hover:bg-emerald-dark shadow-[0_10px_30px_-12px_rgba(15,143,116,0.8)] hover:-translate-y-0.5",
  gold: "bg-gold text-ink hover:brightness-105 shadow-gold hover:-translate-y-0.5",
  outline: "border border-emerald-brand/40 text-emerald-dark hover:bg-emerald-brand/5",
  ghost: "text-white/80 hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
}

export function ButtonLink({ variant = "primary", size = "md", className = "", ...props }: ButtonLinkProps) {
  return <Link className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}
