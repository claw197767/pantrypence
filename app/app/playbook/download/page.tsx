import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { PLAYBOOK_COOKIE_NAME } from "@/lib/playbook";

export const metadata: Metadata = {
  title: "Your Playbook download",
  description: "Download The Catering Manager Playbook by Chris Law.",
};

export default function PlaybookDownloadPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center shimmer-surface bg-[#0a1f14] px-6 py-16 text-[#f4f1ea]">
          <p role="status" className="text-sm text-[#b3b5bb]">
            Checking your purchase…
          </p>
        </main>
      }
    >
      <DownloadContent />
    </Suspense>
  );
}

async function DownloadContent() {
  const cookieStore = await cookies();
  const hasPurchase = Boolean(cookieStore.get(PLAYBOOK_COOKIE_NAME)?.value);

  return (
    <main className="min-h-screen shimmer-surface bg-[#0a1f14] px-6 py-16 text-[#f4f1ea]">
      <div className="mx-auto max-w-3xl text-center">
        <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-wide">
          <Image src="/logo-mark.svg" alt="PantryPence logo" width={48} height={48} className="h-8 w-8" />
          <span>Pantry<span className="text-[#d6b36a]">Pence</span></span>
        </Link>

        {hasPurchase ? (
          <>
            <p className="mt-14 text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">
              Thank you
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Your Playbook is ready.
            </h1>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#aeb1b8]">
              The Catering Manager Playbook by Chris Law — all 26 pages,
              including the templates and checklists. Download it now and keep
              it somewhere handy; this page stays available on this device for
              90 days.
            </p>
            <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-[#d6b36a]/30 bg-[#12311f] p-8 shadow-xl">
              <p className="text-lg font-semibold">The Catering Manager Playbook</p>
              <p className="mt-2 text-sm text-[#aeb1b8]">PDF · A4 · 26 pages</p>
              <a
                href="/api/playbook/file"
                className="mt-7 inline-flex rounded-full bg-[#d6b36a] px-8 py-4 font-bold text-[#171717] transition hover:bg-[#e4c989]"
              >
                Download the Playbook (PDF)
              </a>
              <p className="mt-5 text-sm text-[#858991]">
                Having trouble? Contact{" "}
                <a href="mailto:admin@pantrypence.co.uk" className="font-semibold text-[#e2c681] hover:underline">
                  admin@pantrypence.co.uk
                </a>{" "}
                and we&apos;ll help.
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="mt-14 text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">
              Download
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              We can&apos;t find your purchase.
            </h1>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#aeb1b8]">
              This page unlocks on the device and browser you used to buy the
              Playbook, straight after payment. If you bought it on another
              device, open your download there — or if you completed payment
              and still can&apos;t get in, contact{" "}
              <a href="mailto:admin@pantrypence.co.uk" className="font-semibold text-[#e2c681] hover:underline">
                admin@pantrypence.co.uk
              </a>{" "}
              and we&apos;ll sort it out.
            </p>
            <Link
              href="/playbook"
              className="mt-9 inline-flex rounded-full bg-[#d6b36a] px-8 py-4 font-bold text-[#171717] transition hover:bg-[#e4c989]"
            >
              Back to the Playbook page
            </Link>
          </>
        )}

        <p className="mt-10">
          <Link href="/" className="text-sm font-semibold text-[#b3b5bb] transition hover:text-[#e2c681]">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
