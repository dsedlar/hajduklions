import Link from "next/link";
import type { ReactNode } from "react";

type CtaLink = {
  href: string;
  label: string;
};

function isExternalHref(href: string) {
  return href.startsWith("mailto:") || href.startsWith("http");
}

function CtaAnchor({
  href,
  label,
  variant,
}: CtaLink & { variant: "primary" | "secondary" }) {
  const className =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-sm bg-paper px-6 py-3.5 text-base font-bold tracking-wide text-crimson transition hover:bg-[#f2f2f2]"
      : "inline-flex items-center justify-center rounded-sm border border-paper px-6 py-3.5 text-base font-bold tracking-wide text-paper transition hover:bg-paper/10";

  if (isExternalHref(href)) {
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function CrimsonCtaBand({
  eyebrow,
  heading,
  body,
  primary,
  secondary,
}: {
  eyebrow: string;
  heading: string;
  body: ReactNode;
  primary: CtaLink;
  secondary?: CtaLink;
}) {
  return (
    <section className="crimson-surface border-y border-crimson bg-crimson">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.18em] text-paper">
            {eyebrow}
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-7 text-paper sm:text-lg">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <CtaAnchor {...primary} variant="primary" />
          {secondary ? <CtaAnchor {...secondary} variant="secondary" /> : null}
        </div>
      </div>
    </section>
  );
}
