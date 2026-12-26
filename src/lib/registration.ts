import {
  siteConfig,
  type AgeGroup,
  type GraduationYear,
  type Position,
} from "@/config/site";

export type RegistrationInput = {
  playerName: string;
  ageGroup: string;
  graduationYear: string;
  school: string;
  position: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  notes: string;
  company?: string;
};

export type RegistrationPayload = {
  playerName: string;
  ageGroup: AgeGroup;
  graduationYear: GraduationYear;
  school: string;
  position: Position;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  notes: string;
};

export type FieldErrors = Partial<Record<keyof RegistrationInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function validateRegistration(input: RegistrationInput): {
  ok: true;
  data: RegistrationPayload;
} | {
  ok: false;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};

  const playerName = input.playerName.trim();
  const school = input.school.trim();
  const parentName = input.parentName.trim();
  const parentEmail = input.parentEmail.trim().toLowerCase();
  const parentPhone = input.parentPhone.trim();
  const notes = input.notes.trim();
  const graduationYear = Number(input.graduationYear);

  if (playerName.length < 2) {
    errors.playerName = "Enter the player's full name.";
  }

  if (!siteConfig.ageGroups.includes(input.ageGroup as AgeGroup)) {
    errors.ageGroup = "Select U14 Boys or U17 Boys.";
  }

  if (
    !siteConfig.graduationYears.includes(graduationYear as GraduationYear)
  ) {
    errors.graduationYear = "Select a graduation year.";
  }

  if (school.length < 2) {
    errors.school = "Enter the player's current school.";
  }

  const positionValues = siteConfig.positions.map((item) => item.value);
  if (!positionValues.includes(input.position as Position)) {
    errors.position = "Select a primary position.";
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

  if (notes.length > 1000) {
    errors.notes = "Keep notes under 1,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      playerName,
      ageGroup: input.ageGroup as AgeGroup,
      graduationYear: graduationYear as GraduationYear,
      school,
      position: input.position as Position,
      parentName,
      parentEmail,
      parentPhone,
      notes,
    },
  };
}

export function getRegistrationWebhookUrl(): string {
  return (
    process.env.REGISTRATION_WEBHOOK_URL?.trim() ||
    siteConfig.registrationWebhookUrl.trim()
  );
}
