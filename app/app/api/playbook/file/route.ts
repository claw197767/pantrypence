import { type NextRequest } from "next/server";
import {
  PLAYBOOK_COOKIE_NAME,
  PLAYBOOK_OBJECT,
  downloadPlaybookObject,
  pdfDownloadResponse,
  verifyPlaybookSession,
} from "@/lib/playbook";

// Serves the full Playbook PDF. The purchase is re-verified with Stripe on
// every request — the cookie only carries the Checkout Session ID.
export async function GET(request: NextRequest) {
  const sessionId = request.cookies.get(PLAYBOOK_COOKIE_NAME)?.value;

  if (!sessionId || !(await verifyPlaybookSession(sessionId))) {
    return new Response("We could not verify your purchase.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const pdf = await downloadPlaybookObject(PLAYBOOK_OBJECT);
  if (!pdf) {
    return new Response(
      "The download is temporarily unavailable. Please try again shortly, or contact admin@pantrypence.co.uk.",
      { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  return pdfDownloadResponse(pdf, "The-Catering-Manager-Playbook.pdf");
}
