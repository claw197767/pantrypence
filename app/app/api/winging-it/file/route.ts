import { type NextRequest } from "next/server";
import {
  WINGING_IT_COOKIE_NAME,
  WINGING_IT_OBJECT,
  downloadWingingItObject,
  pdfDownloadResponse,
  verifyWingingItSession,
} from "@/lib/winging-it";

// Serves the full "We Are All Winging It" PDF. The purchase is re-verified
// with Stripe on every request — the cookie only carries the Checkout
// Session ID.
export async function GET(request: NextRequest) {
  const sessionId = request.cookies.get(WINGING_IT_COOKIE_NAME)?.value;

  if (!sessionId || !(await verifyWingingItSession(sessionId))) {
    return new Response("We could not verify your purchase.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const pdf = await downloadWingingItObject(WINGING_IT_OBJECT);
  if (!pdf) {
    return new Response(
      "The download is temporarily unavailable. Please try again shortly, or contact admin@pantrypence.co.uk.",
      { status: 502, headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  return pdfDownloadResponse(pdf, "We-Are-All-Winging-It.pdf");
}
