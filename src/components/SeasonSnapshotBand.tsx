import { siteConfig } from "@/config/site";

const snapshotItems = [
  {
    label: "TEAMS",
    value: "U14 & U17 Boys",
    detail: siteConfig.rosterSize,
  },
  {
    label: "PRIMARY TRYOUTS",
    value: siteConfig.tryouts.primary.date,
    detail: `Makeup: ${siteConfig.tryouts.makeup.date}`,
  },
  {
    label: "TRYOUT FEE",
    value: siteConfig.tryoutFee.amount,
    detail: siteConfig.tryoutFee.note,
  },
  {
    label: "SEASON TUITION",
    value: siteConfig.seasonTuition.amount,
    detail: siteConfig.seasonTuition.scholarshipNote,
  },
] as const;

export function SeasonSnapshotBand() {
  return (
    <section
      aria-label="Spring 2027 season snapshot"
      className="crimson-surface border-b border-crimson bg-crimson"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px bg-white/20 lg:grid-cols-4">
        {snapshotItems.map((item) => (
          <article key={item.label} className="bg-crimson px-4 py-5 sm:px-6 sm:py-8">
            <p className="text-xs font-bold tracking-[0.16em] text-paper">
              {item.label}
            </p>
            <p className="font-display mt-2 text-xl tracking-wide text-paper sm:text-2xl lg:text-3xl">
              {item.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-paper">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
