import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  getTournamentRegistrationWebhookUrl,
  validateTournamentRegistration,
  type TournamentRegistrationInput,
} from "@/lib/tournament-registration";

export async function POST(request: Request) {
  let body: Partial<TournamentRegistrationInput>;

  try {
    body = (await request.json()) as Partial<TournamentRegistrationInput>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Send the registration as JSON." },
      { status: 400 },
    );
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({
      ok: true,
      delivered: false,
      message: "Team registration received.",
    });
  }

  const input: TournamentRegistrationInput = {
    clubName: String(body.clubName ?? ""),
    teamName: String(body.teamName ?? ""),
    divisions: Array.isArray(body.divisions)
      ? body.divisions.map((division) => String(division))
      : [],
    coachName: String(body.coachName ?? ""),
    coachEmail: String(body.coachEmail ?? ""),
    coachPhone: String(body.coachPhone ?? ""),
    teamCount: String(body.teamCount ?? ""),
    notes: String(body.notes ?? ""),
  };

  const result = validateTournamentRegistration(input);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors: result.errors,
      },
      { status: 400 },
    );
  }

  const payload = {
    ...result.data,
    event: siteConfig.lynchburgSpringClassic.name,
    source: siteConfig.name,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = getTournamentRegistrationWebhookUrl();

  if (webhookUrl) {
    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              `Team registration could not be delivered. Please email ${siteConfig.emails.tournaments} and we will confirm your entry.`,
          },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            `Team registration could not be delivered. Please email ${siteConfig.emails.tournaments} and we will confirm your entry.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Team registration received.",
    });
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    message:
      "Team registration received. A webhook is not configured yet, so this confirmation is local until Formspree, Resend, or another inbox is connected.",
  });
}
