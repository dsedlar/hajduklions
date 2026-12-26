import {
  siteConfig,
  type ScholarshipDivision,
  type ScholarshipIncomeRange,
} from "@/config/site";

export type ScholarshipApplicationInput = {
  playerName: string;
  division: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  householdSize: string;
  incomeRange: string;
  whyJoin: string;
  priorExperience: string;
  financialNeed: string;
  company?: string;
};

export type ScholarshipApplicationPayload = {
  playerName: string;
  division: ScholarshipDivision;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  householdSize: number;
  incomeRange: ScholarshipIncomeRange | "";
  whyJoin: string;
  priorExperience: string;
  financialNeed: string;
};

export type ScholarshipFieldErrors = Partial<
  Record<keyof ScholarshipApplicationInput, string>
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateScholarshipApplication(
  input: ScholarshipApplicationInput,
):
  | { ok: true; data: ScholarshipApplicationPayload }
  | { ok: false; errors: ScholarshipFieldErrors } {
  const errors: ScholarshipFieldErrors = {};

  const playerName = input.playerName.trim();
  const parentName = input.parentName.trim();
  const parentEmail = input.parentEmail.trim().toLowerCase();
  const parentPhone = input.parentPhone.trim();
  const whyJoin = input.whyJoin.trim();
  const priorExperience = input.priorExperience.trim();
  const financialNeed = input.financialNeed.trim();
  const householdSize = Number(input.householdSize);
  const incomeRange = input.incomeRange.trim();

  if (playerName.length < 2) {
    errors.playerName = "Enter the player's full name.";
  }

  if (!siteConfig.scholarship.divisions.includes(input.division as ScholarshipDivision)) {
    errors.division = "Select U14 or U17.";
  }

  if (parentName.length < 2) {
    errors.parentName = "Enter the parent or guardian's full name.";
  }

  if (!EMAIL_PATTERN.test(parentEmail)) {
    errors.parentEmail = "Enter a valid parent email.";
  }

  const phoneDigits = digitsOnly(parentPhone);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.parentPhone = "Enter a valid parent phone number.";
  }

  if (!Number.isInteger(householdSize) || householdSize < 1 || householdSize > 20) {
    errors.householdSize = "Enter a household size between 1 and 20.";
  }

  if (
    incomeRange &&
    !siteConfig.scholarship.incomeRanges.includes(
      incomeRange as ScholarshipIncomeRange,
    )
  ) {
    errors.incomeRange = "Select an income range, or leave this blank.";
  }

  if (whyJoin.length < 8) {
    errors.whyJoin = "Share a short note on why your player wants to join.";
  } else if (whyJoin.length > 1000) {
    errors.whyJoin = "Keep this note under 1,000 characters.";
  }

  if (priorExperience.length > 1000) {
    errors.priorExperience = "Keep this note under 1,000 characters.";
  }

  if (financialNeed.length < 8) {
    errors.financialNeed = "Share a short note on the support requested.";
  } else if (financialNeed.length > 1000) {
    errors.financialNeed = "Keep this note under 1,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      playerName,
      division: input.division as ScholarshipDivision,
      parentName,
      parentEmail,
      parentPhone,
      householdSize,
      incomeRange: (incomeRange as ScholarshipIncomeRange) || "",
      whyJoin,
      priorExperience,
      financialNeed,
    },
  };
}

export function getScholarshipWebhookUrl(): string {
  return (
    process.env.SCHOLARSHIP_WEBHOOK_URL?.trim() ||
    process.env.REGISTRATION_WEBHOOK_URL?.trim() ||
    siteConfig.scholarship.webhookUrl.trim() ||
    siteConfig.registrationWebhookUrl.trim()
  );
}
