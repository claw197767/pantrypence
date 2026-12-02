import { NextResponse, type NextRequest } from "next/server";
import {
  WINGING_IT_COOKIE_MAX_AGE_SECONDS,
  WINGING_IT_COOKIE_NAME,
  verifyWingingItSession,
} from "@/lib/winging-it";

// The "We Are All Winging It" Stripe Payment Link redirects here after
// payment with ?session_id={CHECKOUT_SESSION_ID}. We verify the session with
// Stripe and, only when it is paid and belongs to the book's payment link,
// remember it in an httpOnly cookie and send the buyer to the download page.
export async function GET(request: NextRequest) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;
  const sessionId = request.nextUrl.searchParams.get("session_id");

  if (!sessionId || !(await verifyWingingItSession(sessionId))) {
    return NextResponse.redirect(new URL("/winging-it?error=unverified", baseUrl), 303);
  }

  const response = NextResponse.redirect(new URL("/winging-it/download", baseUrl), 303);
  response.cookies.set(WINGING_IT_COOKIE_NAME, sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: WINGING_IT_COOKIE_MAX_AGE_SECONDS,
  });
  return response;
}
