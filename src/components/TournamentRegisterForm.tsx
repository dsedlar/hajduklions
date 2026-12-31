"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { EmailLink } from "@/components/EmailLink";
import { siteConfig } from "@/config/site";
import {
  validateTournamentRegistration,
  type TournamentFieldErrors,
  type TournamentRegistrationInput,
} from "@/lib/tournament-registration";

const emptyForm: TournamentRegistrationInput = {
  clubName: "",
  teamName: "",
  divisions: [],
  coachName: "",
  coachEmail: "",
  coachPhone: "",
  teamCount: "1",
  notes: "",
  company: "",
};

export function TournamentRegisterForm() {
  const [form, setForm] = useState<TournamentRegistrationInput>(emptyForm);
  const [errors, setErrors] = useState<TournamentFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function update<K extends keyof TournamentRegistrationInput>(
    key: K,
    value: TournamentRegistrationInput[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function toggleDivision(division: string) {
    const next = form.divisions.includes(division)
      ? form.divisions.filter((item) => item !== division)
      : [...form.divisions, division];
    update("divisions", next);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const local = validateTournamentRegistration(form);
    if (!local.ok) {
      setErrors(local.errors);
      setStatus("error");
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/tournament-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: TournamentFieldErrors;
      };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Registration failed. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(data.message ?? "Team registration received.");
    } catch {
      setStatus("error");
      setMessage(
        `Network error. Please try again or email ${siteConfig.emails.tournaments}.`,
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-white/10 bg-panel p-6 sm:p-8">
        <p className="text-sm font-bold tracking-[0.18em] text-crimson">
          CONFIRMED
        </p>
        <h2 className="font-display mt-2 text-4xl tracking-wide text-paper">
          TEAM ENTRY RECEIVED
        </h2>
        <p className="mt-4 text-white/80">
          Thanks, {form.coachName || "coach"}. We received the{" "}
          {siteConfig.lynchburgSpringClassic.name} registration for {form.teamName || "your team"}{" "}
          ({form.clubName || "your club"}).
        </p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-white/80">
          <li>
            Watch {form.coachEmail || "your email"} for next steps from{" "}
            {siteConfig.staffLabel}.
          </li>
          <li>
            {siteConfig.lynchburgSpringClassic.dates} at {siteConfig.gym.name}.{" "}
            {siteConfig.lynchburgSpringClassic.venueStatus}.
          </li>
          <li>
            {siteConfig.lynchburgSpringClassic.entryFee.registrationNote}.
          </li>
          <li>
            Questions? Email{" "}
            <EmailLink
              email={siteConfig.emails.tournaments}
              subject="Lynchburg Spring Classic team entry inquiry"
              className="text-paper underline-offset-4 hover:underline"
            />
            .
          </li>
        </ol>
        <Link
          href="/lynchburg-spring-classic"
          className="mt-8 inline-flex items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper"
        >
          Back to Lynchburg Spring Classic
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-sm border border-white/10 bg-panel p-5 sm:p-8"
      noValidate
    >
      <div className="grid gap-5">
        <Field label="Club / Organization Name" error={errors.clubName} required>
          <input
            className={inputClass(errors.clubName)}
            value={form.clubName}
            onChange={(event) => update("clubName", event.target.value)}
            required
          />
        </Field>

        <Field label="Team Name" error={errors.teamName} required>
          <input
            className={inputClass(errors.teamName)}
            value={form.teamName}
            onChange={(event) => update("teamName", event.target.value)}
            required
          />
        </Field>

        <fieldset>
          <legend className="mb-2 block text-sm font-bold tracking-wide text-paper">
            Age Division(s) <span className="text-crimson">*</span>
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {siteConfig.lynchburgSpringClassic.divisions.map((division) => {
              const checked = form.divisions.includes(division);
              return (
                <label
                  key={division}
                  className={`flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-3 text-sm font-semibold ${
                    checked
                      ? "border-crimson bg-crimson/15 text-paper"
                      : "border-white/15 bg-ink text-white/85"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="accent-crimson"
                    checked={checked}
                    onChange={() => toggleDivision(division)}
                  />
                  {division}
                </label>
              );
            })}
          </div>
          {errors.divisions ? (
            <span className="mt-1.5 block text-sm text-crimson">
              {errors.divisions}
            </span>
          ) : null}
        </fieldset>

        <Field label="Head Coach Name" error={errors.coachName} required>
          <input
            className={inputClass(errors.coachName)}
            value={form.coachName}
            onChange={(event) => update("coachName", event.target.value)}
            autoComplete="name"
            required
          />
        </Field>

        <Field label="Coach Email" error={errors.coachEmail} required>
          <input
            type="email"
            className={inputClass(errors.coachEmail)}
            value={form.coachEmail}
            onChange={(event) => update("coachEmail", event.target.value)}
            autoComplete="email"
            required
          />
        </Field>

        <Field label="Coach Phone" error={errors.coachPhone} required>
          <input
            type="tel"
            className={inputClass(errors.coachPhone)}
            value={form.coachPhone}
            onChange={(event) => update("coachPhone", event.target.value)}
            autoComplete="tel"
            required
          />
        </Field>

        <Field
          label="Number of Teams Entering"
          error={errors.teamCount}
          required
        >
          <input
            type="number"
            min={1}
            max={20}
            className={inputClass(errors.teamCount)}
            value={form.teamCount}
            onChange={(event) => update("teamCount", event.target.value)}
            required
          />
        </Field>

        <Field label="Notes / Scheduling Requests" error={errors.notes}>
          <textarea
            className={`${inputClass(errors.notes)} min-h-28`}
            value={form.notes}
            onChange={(event) => update("notes", event.target.value)}
            placeholder="Optional: extra teams, scheduling needs, or anything Coach Sedlar should know."
          />
        </Field>

        <div className="hidden" aria-hidden="true">
          <label>
            Company
            <input
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={(event) => update("company", event.target.value)}
            />
          </label>
        </div>
      </div>

      {message ? (
        <p className="mt-5 text-sm font-semibold text-crimson" role="alert">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center rounded-sm bg-crimson px-6 py-3.5 text-base font-bold text-paper disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? "Submitting..." : "Submit Team Registration"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold tracking-wide text-paper">
        {label}
        {required ? <span className="text-crimson"> *</span> : null}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-sm text-crimson">{error}</span> : null}
    </label>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-sm border bg-ink px-3 py-3 text-base text-paper outline-none transition ${
    error ? "border-crimson" : "border-white/15 focus:border-crimson"
  }`;
}
