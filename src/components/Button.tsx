import Link from "next/link";
import type { ReactNode } from "react";

export default function Button({
  href,
  children,
  variant = "solid",
  "aria-label": ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  "aria-label"?: string;
}) {
  const base =
    "inline-block rounded-sm px-8 py-3 text-sm font-semibold tracking-wide uppercase transition";
  const styles =
    variant === "solid"
      ? "bg-orange text-white hover:bg-coral"
      : "border-2 border-white text-white hover:bg-white hover:text-teal-dark";

  return (
    <Link href={href} aria-label={ariaLabel} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
