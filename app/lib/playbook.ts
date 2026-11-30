import Stripe from "stripe";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Shared server-side helpers for the Playbook sales/download feature.
//
// A purchase is proven by a Stripe Checkout Session created by the Playbook
// Payment Link. The session ID is stored in a cookie at verification time and
// re-checked against Stripe on every file download, so a forged or expired
// cookie value never grants access on its own.

export const PLAYBOOK_PAYMENT_LINK_ID = "plink_1UhSFkI9qPzUQfEDa2GmzMa0";
export const PLAYBOOK_COOKIE_NAME = "pp_playbook_session";
export const PLAYBOOK_BUCKET = "playbook";
export const PLAYBOOK_OBJECT = "catering-manager-playbook.pdf";
export const PLAYBOOK_EXTRACT_OBJECT = "playbook-extract.pdf";
export const PLAYBOOK_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 90; // 90 days

// Service-role Supabase client, mirroring app/api/stripe/webhook and
// app/api/admin/members. Bypasses RLS; only ever used server-side.
export function createPlaybookAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) return null;
  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

// Returns true only when Stripe confirms the session was paid through the
// Playbook Payment Link. Any error (missing key, unknown session, network)
// is treated as "not verified" — details are never surfaced to the client.
export async function verifyPlaybookSession(sessionId: string): Promise<boolean> {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey || !sessionId) return false;

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const paymentLinkId =
      typeof session.payment_link === "string"
        ? session.payment_link
        : session.payment_link?.id ?? null;
    return (
      session.payment_status === "paid" &&
      paymentLinkId === PLAYBOOK_PAYMENT_LINK_ID
    );
  } catch {
    return false;
  }
}

// Downloads an object from the private "playbook" bucket. Returns the file
// bytes, or null when storage is unconfigured or the fetch fails.
export async function downloadPlaybookObject(
  objectName: string,
): Promise<ArrayBuffer | null> {
  const supabase = createPlaybookAdminClient();
  if (!supabase) return null;

  const { data, error } = await supabase.storage
    .from(PLAYBOOK_BUCKET)
    .download(objectName);
  if (error || !data) return null;
  return data.arrayBuffer();
}

export function pdfDownloadResponse(
  body: ArrayBuffer,
  filename: string,
): Response {
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": String(body.byteLength),
      "Cache-Control": "private, no-store",
    },
  });
}
