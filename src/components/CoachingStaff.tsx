import { CoachBioCard } from "@/components/CoachBioCard";
import { EmailLink } from "@/components/EmailLink";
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
        <p className="mt-3 max-w-2xl text-white/75">
          Coaching and staff inquiries:{" "}
          <EmailLink
            email={siteConfig.emails.coach}
            subject="Hajduk Lions coaching staff inquiry"
            className="font-semibold text-paper underline-offset-4 hover:underline"
          />
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {about.staff.map((coach) => (
            <CoachBioCard
              key={`${coach.name}-${coach.role}`}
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
