import { siteConfig } from "@/config/site";

export function PhilosophyBlurb({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <article
      className={`rounded-sm border border-crimson/40 bg-panel ${
        compact ? "p-5" : "p-6 sm:p-8"
      }`}
    >
      <p className="text-sm font-bold tracking-[0.18em] text-crimson">
        {siteConfig.philosophy.eyebrow}
      </p>
      <h2
        className={`font-display mt-2 tracking-wide text-paper ${
          compact ? "text-3xl" : "text-4xl sm:text-5xl"
        }`}
      >
        {siteConfig.philosophy.heading}
      </h2>
      <p className={`mt-4 text-white/80 ${compact ? "text-sm leading-6" : "max-w-3xl text-base leading-7"}`}>
        {siteConfig.philosophy.summary}
      </p>
      <p className={`mt-4 text-white/75 ${compact ? "text-sm leading-6" : "max-w-3xl text-base leading-7"}`}>
        {siteConfig.philosophy.method}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {siteConfig.philosophy.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-sm border border-white/15 bg-ink px-3 py-1.5 text-xs font-semibold tracking-wide text-paper sm:text-sm"
          >
            {skill}
          </li>
        ))}
      </ul>
      <p className={`mt-5 text-white/70 ${compact ? "text-sm leading-6" : "max-w-3xl text-sm leading-6 sm:text-base"}`}>
        {siteConfig.philosophy.credit}
      </p>
    </article>
  );
}
