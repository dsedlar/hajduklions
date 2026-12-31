import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  getScholarshipWebhookUrl,
  validateScholarshipApplication,
  type ScholarshipApplicationInput,
} from "@/lib/scholarship-application";

export async function POST(request: Request) {
  let body: Partial<ScholarshipApplicationInput>;

  try {
    body = (await request.json()) as Partial<ScholarshipApplicationInput>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Send the application as JSON." },
      { status: 400 },
    );
  }

  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({
      ok: true,
      delivered: false,
      message: "Application received.",
    });
  }

  const input: ScholarshipApplicationInput = {
    playerName: String(body.playerName ?? ""),
    division: String(body.division ?? ""),
    parentName: String(body.parentName ?? ""),
    parentEmail: String(body.parentEmail ?? ""),
    parentPhone: String(body.parentPhone ?? ""),
    householdSize: String(body.householdSize ?? ""),
    incomeRange: String(body.incomeRange ?? ""),
    whyJoin: String(body.whyJoin ?? ""),
    priorExperience: String(body.priorExperience ?? ""),
    financialNeed: String(body.financialNeed ?? ""),
  };

  const result = validateScholarshipApplication(input);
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

  const webhookUrl = getScholarshipWebhookUrl();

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
              `The application could not be delivered. Please email ${siteConfig.emails.coach} and we will follow up privately.`,
          },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            `The application could not be delivered. Please email ${siteConfig.emails.coach} and we will follow up privately.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Application received.",
    });
  }

  return NextResponse.json({
    ok: true,
    delivered: false,
    message:
      "Application received. A webhook is not configured yet, so this confirmation is local until an inbox is connected.",
  });
}
