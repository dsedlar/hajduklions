import type { ReactNode } from "react";

export function PolicySection({
  eyebrow,
  title,
  children,
  variant = "panel",
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  variant?: "panel" | "crimson" | "ink";
}) {
  const surfaceClass =
    variant === "crimson"
      ? "crimson-surface rounded-sm bg-crimson p-6 text-paper"
      : variant === "ink"
        ? "rounded-sm border border-white/10 bg-ink p-6"
        : "rounded-sm border border-white/10 bg-panel p-6";

  const eyebrowClass =
    variant === "crimson"
      ? "text-xs font-bold tracking-[0.16em] text-paper"
      : "text-xs font-bold tracking-[0.16em] text-crimson";

  const titleClass =
    variant === "crimson"
      ? "font-display mt-2 text-2xl tracking-wide text-paper sm:text-3xl"
      : "font-display mt-2 text-2xl tracking-wide text-paper sm:text-3xl";

  const bodyClass =
    variant === "crimson"
      ? "mt-4 space-y-3 text-sm leading-6 text-paper sm:text-base"
      : "mt-4 space-y-3 text-sm leading-6 text-white/80 sm:text-base";

  return (
    <article className={surfaceClass}>
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className={titleClass}>{title}</h2>
      <div className={bodyClass}>{children}</div>
    </article>
  );
}
