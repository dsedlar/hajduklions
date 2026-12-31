import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SponsorALionCallout() {
  const scholarship = siteConfig.sponsorships.sponsorALion;

  return (
    <aside className="mt-8 rounded-sm border border-crimson/60 bg-ink p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
      <div className="max-w-2xl">
        <p className="text-xs font-bold tracking-[0.16em] text-crimson">
          {scholarship.homepage.eyebrow}
        </p>
        <h3 className="font-display mt-2 text-2xl tracking-wide text-paper sm:text-3xl">
          {scholarship.homepage.heading}
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
          {scholarship.homepage.body}
        </p>
      </div>
      <Link
        href={scholarship.href}
        className="mt-5 inline-flex shrink-0 items-center justify-center rounded-sm bg-crimson px-5 py-3 text-sm font-bold text-paper transition hover:bg-[#a50d26] sm:mt-0"
      >
        {scholarship.homepage.cta}
      </Link>
    </aside>
  );
}
