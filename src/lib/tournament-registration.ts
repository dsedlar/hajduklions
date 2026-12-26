import { siteConfig, type ClassicDivision } from "@/config/site";

export type TournamentRegistrationInput = {
  clubName: string;
  teamName: string;
  divisions: string[];
  coachName: string;
  coachEmail: string;
  coachPhone: string;
  teamCount: string;
  notes: string;
  company?: string;
};

export type TournamentRegistrationPayload = {
  clubName: string;
  teamName: string;
  divisions: ClassicDivision[];
  coachName: string;
  coachEmail: string;
  coachPhone: string;
  teamCount: number;
  notes: string;
};

export type TournamentFieldErrors = Partial<
  Record<keyof TournamentRegistrationInput, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateTournamentRegistration(
  input: TournamentRegistrationInput,
):
  | { ok: true; data: TournamentRegistrationPayload }
  | { ok: false; errors: TournamentFieldErrors } {
  const errors: TournamentFieldErrors = {};

  const clubName = input.clubName.trim();
  const teamName = input.teamName.trim();
  const coachName = input.coachName.trim();
  const coachEmail = input.coachEmail.trim().toLowerCase();
  const coachPhone = input.coachPhone.trim();
  const notes = input.notes.trim();
  const teamCount = Number(input.teamCount);
  const divisions = input.divisions.filter((division) =>
    siteConfig.lynchburgSpringClassic.divisions.includes(division as ClassicDivision),
  ) as ClassicDivision[];

  if (clubName.length < 2) {
    errors.clubName = "Enter the club or organization name.";
  }

  if (teamName.length < 2) {
    errors.teamName = "Enter the team name.";
  }

  if (divisions.length === 0) {
    errors.divisions = "Select at least one age division.";
  }

  if (coachName.length < 2) {
    errors.coachName = "Enter the head coach name.";
  }

  if (!EMAIL_PATTERN.test(coachEmail)) {
    errors.coachEmail = "Enter a valid coach email.";
  }

  const phoneDigits = digitsOnly(coachPhone);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.coachPhone = "Enter a valid coach phone number.";
  }

  if (!Number.isInteger(teamCount) || teamCount < 1 || teamCount > 20) {
    errors.teamCount = "Enter the number of teams, from 1 to 20.";
  }

  if (notes.length > 1000) {
    errors.notes = "Keep notes under 1,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      clubName,
      teamName,
      divisions,
      coachName,
      coachEmail,
      coachPhone,
      teamCount,
      notes,
    },
  };
}

export function getTournamentRegistrationWebhookUrl(): string {
  return (
    process.env.TOURNAMENT_REGISTRATION_WEBHOOK_URL?.trim() ||
    process.env.REGISTRATION_WEBHOOK_URL?.trim() ||
    siteConfig.lynchburgSpringClassic.registrationWebhookUrl.trim() ||
    siteConfig.registrationWebhookUrl.trim()
  );
}
