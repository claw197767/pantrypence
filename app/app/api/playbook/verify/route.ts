import { NextResponse, type NextRequest } from "next/server";
import {
  PLAYBOOK_COOKIE_MAX_AGE_SECONDS,
  PLAYBOOK_COOKIE_NAME,
  verifyPlaybookSession,
} from "@/lib/playbook";

// The Playbook Stripe Payment Link redirects here after payment with
// ?session_id={CHECKOUT_SESSION_ID}. We verify the session with Stripe and,
// only when it is paid and belongs to the Playbook payment link, remember it
// in an httpOnly cookie and send the buyer to the download page.
export async function GET(request: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  const sessionId = request.nextUrl.searchParams.get("session_id");

  if (!sessionId || !(await verifyPlaybookSession(sessionId))) {
    return NextResponse.redirect(new URL("/playbook?error=unverified", baseUrl), 303);
  }

  const response = NextResponse.redirect(new URL("/playbook/download", baseUrl), 303);
  response.cookies.set(PLAYBOOK_COOKIE_NAME, sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: PLAYBOOK_COOKIE_MAX_AGE_SECONDS,
  });
  return response;
}
