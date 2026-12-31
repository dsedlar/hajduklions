import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  getRegistrationWebhookUrl,
  validateRegistration,
  type RegistrationInput,
} from "@/lib/registration";

export async function POST(request: Request) {
  let body: Partial<RegistrationInput>;

  try {
    body = (await request.json()) as Partial<RegistrationInput>;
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
      message: "Registration received.",
    });
  }

  const input: RegistrationInput = {
    playerName: String(body.playerName ?? ""),
    ageGroup: String(body.ageGroup ?? ""),
    graduationYear: String(body.graduationYear ?? ""),
    school: String(body.school ?? ""),
    position: String(body.position ?? ""),
    parentName: String(body.parentName ?? ""),
    parentEmail: String(body.parentEmail ?? ""),
    parentPhone: String(body.parentPhone ?? ""),
    notes: String(body.notes ?? ""),
  };

  const result = validateRegistration(input);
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
    source: siteConfig.name,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = getRegistrationWebhookUrl();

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
              `Registration could not be delivered. Please email ${siteConfig.emails.tryouts} and we will confirm your spot.`,
          },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            `Registration could not be delivered. Please email ${siteConfig.emails.tryouts} and we will confirm your spot.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Registration received.",
    });
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    message:
      "Registration received. A webhook is not configured yet, so this confirmation is local until Formspree, Resend, or another inbox is connected.",
  });
}
