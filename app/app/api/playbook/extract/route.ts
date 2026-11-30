import { NextResponse, type NextRequest } from "next/server";
import {
  PLAYBOOK_EXTRACT_OBJECT,
  createPlaybookAdminClient,
  downloadPlaybookObject,
  pdfDownloadResponse,
} from "@/lib/playbook";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Records a lead email, then returns the free extract PDF as a download.
// The download is the point of the form, so a failed lead insert is logged
// server-side but never blocks the visitor from getting the extract.
export async function POST(request: NextRequest) {
  let email: unknown;
  try {
    const body = (await request.json()) as { email?: unknown };
    email = body?.email;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !EMAIL_PATTERN.test(email.trim())
  ) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  const normalisedEmail = email.trim().toLowerCase();

  const supabase = createPlaybookAdminClient();
  if (supabase) {
    const { error } = await supabase
      .from("pp_playbook_leads")
      .insert({ email: normalisedEmail });
    if (error) {
      console.error("Playbook lead insert failed", { message: error.message });
    }
  } else {
    console.error("Playbook lead insert skipped: Supabase is not configured.");
  }

  const pdf = await downloadPlaybookObject(PLAYBOOK_EXTRACT_OBJECT);
  if (!pdf) {
    return NextResponse.json(
      {
        error:
          "The free extract is temporarily unavailable. Please try again shortly.",
      },
      { status: 502 },
    );
  }

  return pdfDownloadResponse(pdf, "Catering-Manager-Playbook-Free-Extract.pdf");
}
