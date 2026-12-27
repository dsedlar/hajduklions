import { CoachBioCard } from "@/components/CoachBioCard";
import { siteConfig } from "@/config/site";

export function CoachingStaff() {
  const { about } = siteConfig;

  return (
    <section id="about" className="scroll-mt-28 border-b border-white/10 bg-panel">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-bold tracking-[0.18em] text-crimson">
          ABOUT US
        </p>
        <h2 className="font-display mt-2 text-4xl tracking-wide text-paper sm:text-5xl">
          PROGRAM LEADERSHIP
        </h2>
        <p className="mt-4 max-w-2xl text-white/75">{about.intro}</p>

        <div className="mt-10">
          <CoachBioCard
            name={about.director.name}
            role={about.director.role}
            summary={about.director.summary}
            bio={about.director.bio}
            featured
          />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {about.coaches.map((coach, index) => (
            <CoachBioCard
              key={`${coach.name}-${coach.role}-${index}`}
              name={coach.name}
              role={coach.role}
              summary={"summary" in coach ? coach.summary : undefined}
              bio={coach.bio}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
