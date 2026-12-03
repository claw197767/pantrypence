import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "We Are All Winging It — Chris Law",
  description:
    "We Are All Winging It: The Realities of Being a Manager in Contract Catering. Twelve chapters of true stories and hard-won lessons from 30+ years running catering sites — the mobilisation of 133 sites, the 10pm phone call, feeding 3,500 people in a pandemic, and the wedding with no kitchen. £19.99, instant PDF download.",
};

const WINGING_IT_PAYMENT_LINK = "https://buy.stripe.com/14A3cvaAP3GX9mxd1j5wI07";

const chapters = [
  [
    "📋",
    "Nobody Tells You This at the Interview",
    "The job nobody describes honestly: the whole business — people, livelihoods, safety, profit and loss — sitting with you from day one.",
  ],
  [
    "🧭",
    "Mobilisation Madness",
    "133 sites, one paper map and four weeks to learn TUPE the hard way — including the roll-out day when three site managers walked away.",
  ],
  [
    "📞",
    "The 10pm Phone Call",
    "It's not the 6am call that hits. It's the one at 9:55pm — no night chef, no agency, nobody on call. So you drive in and cook.",
  ],
  [
    "🦠",
    "Feeding 3,500 People in a Pandemic",
    "An extra thousand people starting next week, a team of 32 where 42 stood, and the head chef fainting just before service.",
  ],
  [
    "💍",
    "When It Goes Wrong",
    "A wedding for 100, a venue kitchen completely out of service — and eight gastros of hot food wrapped in thirty rolls of tin foil.",
  ],
  [
    "❤️",
    "Why We Stay",
    "After the missed birthdays and the 10pm calls: a letter to a younger self about the moments you know you're in the place meant for you.",
  ],
];

export default function WingingItPage(props: PageProps<"/winging-it">) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center shimmer-surface bg-[#0a1f14] px-6 py-16 text-[#f4f1ea]">
          <p role="status" className="text-sm text-[#b3b5bb]">
            Loading the book…
          </p>
        </main>
      }
    >
      <WingingItContent {...props} />
    </Suspense>
  );
}

async function WingingItContent(props: PageProps<"/winging-it">) {
  const { error } = await props.searchParams;
  const unverified = error === "unverified";

  return (
    <main className="min-h-screen shimmer-surface bg-[#0a1f14] text-[#f4f1ea]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-semibold tracking-wide">
          <Image src="/logo-mark.svg" alt="PantryPence logo" width={48} height={48} className="h-8 w-8" />
          <span>Pantry<span className="text-[#d6b36a]">Pence</span></span>
        </Link>
        <div className="flex shrink-0 items-center gap-3 text-sm font-semibold text-[#c2c3c6] sm:gap-5">
          <Link href="/pricing" className="hidden transition hover:text-[#d6b36a] sm:block">Pricing</Link>
          <Link href="/playbook" className="hidden transition hover:text-[#d6b36a] sm:block">Playbook</Link>
          <Link href="/winging-it" className="hidden text-[#e2c681] transition hover:text-[#d6b36a] sm:block">Winging It</Link>
          <a href="/login?next=%2Fmembers" className="hidden whitespace-nowrap rounded-full border border-white/20 px-5 py-3 transition hover:border-[#d6b36a] hover:text-[#e2c681] sm:inline-flex">Log in</a>
          <a href="/login?next=%2Fapi%2Fcheckout" className="whitespace-nowrap rounded-full bg-[#d6b36a] px-4 py-2.5 text-[13px] font-bold text-[#171717] transition hover:bg-[#e4c989] sm:px-5 sm:py-3 sm:text-sm">
            Get started
          </a>
        </div>
      </nav>

      {unverified && (
        <div className="border-b border-[#f0b4a6]/30 bg-[#f0b4a6]/10 px-6 py-4">
          <p role="alert" className="mx-auto max-w-3xl text-center text-sm text-[#f6cfc6]">
            We couldn&apos;t verify that payment. If you completed checkout and
            were charged, please contact{" "}
            <a href="mailto:admin@pantrypence.co.uk" className="font-semibold text-[#e2c681] hover:underline">
              admin@pantrypence.co.uk
            </a>{" "}
            and we&apos;ll sort your download out.
          </p>
        </div>
      )}

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-24">
        <div>
          <span className="mb-6 inline-flex rounded-full border border-[#d6b36a]/30 bg-[#d6b36a]/10 px-4 py-2 text-center text-xs font-bold tracking-[0.18em] text-[#e2c681]">
            THE REALITIES OF BEING A MANAGER IN CONTRACT CATERING
          </span>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            We Are All
            <span className="block text-[#d6b36a]">Winging It.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#b3b5bb]">
            Nobody tells you this at the interview — so this book does. Twelve
            chapters of true stories from more than thirty years managing in
            contract catering, by Chris Law: the turnarounds, the audits, the
            clients, the calls at 10pm, and the people nobody sees. Every
            chapter pairs the story with the reality behind it, and a plain
            checklist for anyone starting out.
          </p>
          <ul className="mt-8 space-y-3 text-[#e7e4dc]">
            <li>✓ 12 chapters, PDF — read it anywhere, on any device</li>
            <li>✓ Instant download straight after payment</li>
            <li>✓ Yours to keep — no subscription, no expiry</li>
          </ul>
          <p className="mt-9 text-sm text-[#858991]">
            Already bought it?{" "}
            <Link href="/winging-it/download" className="font-semibold text-[#e2c681] hover:underline">
              Go to your download →
            </Link>
          </p>
        </div>

        <div className="rounded-3xl border border-[#d6b36a]/30 bg-[#12311f] p-8 shadow-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">One-off purchase</p>
          <p className="mt-4 text-5xl font-semibold">
            £19.99
            <span className="text-xl font-normal text-[#aeb1b8]"> · PDF download</span>
          </p>
          <ul className="mt-7 space-y-3 text-[#e7e4dc]">
            <li>✓ The interview nobody gives you</li>
            <li>✓ Mobilising 133 sites in three months</li>
            <li>✓ The money: 5% GP to a 35% target</li>
            <li>✓ Feeding 3,500 people in a pandemic</li>
            <li>✓ The wedding with no kitchen</li>
            <li>✓ What it costs you — and why we stay</li>
          </ul>
          <a
            href={WINGING_IT_PAYMENT_LINK}
            className="mt-8 inline-flex w-full justify-center rounded-full bg-[#d6b36a] px-8 py-4 font-bold text-[#171717] transition hover:bg-[#e4c989]"
          >
            Buy the book — £19.99
          </a>
          <p className="mt-4 text-center text-sm text-[#858991]">
            Secure checkout via Stripe. Your download unlocks as soon as
            payment completes.
          </p>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#0d281a] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">Inside the book</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              The stories behind the service.
            </h2>
            <p className="mt-5 leading-7 text-[#aeb1b8]">
              Every chapter is a real story first — told the way it happened —
              then the reality it teaches, and the checklist to take onto your
              own site. A few of the twelve:
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {chapters.map(([icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-white/[0.07] bg-[#123322] p-7 transition hover:border-[#d6b36a]/35">
                <div className="text-3xl" aria-hidden="true">{icon}</div>
                <h3 className="mt-5 text-lg font-semibold text-[#f4f1ea]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#aeb1b8]">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#d6b36a]/20 bg-[#d6b36a]/[0.08] p-7">
            <p className="text-lg italic leading-8 text-[#e9d39f]">
              “We solve problems you don&apos;t know you have, in ways you
              would never imagine.”
            </p>
            <p className="mt-3 text-sm text-[#b3b5bb]">
              — from Chapter 10, When It Goes Wrong
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">Who it&apos;s for</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Anyone who runs a site — or is about to.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#aeb1b8]">
            Thinking about stepping up into catering management? Already in
            the job and wondering if it&apos;s only your site that&apos;s like
            this? It isn&apos;t. This is the honest version — the cost, the
            chaos and, in the end, the reason we stay: those moments you stop,
            look around your team, and know you&apos;re exactly where you were
            meant to be.
          </p>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#aeb1b8]">
            From the author of The Catering Manager Playbook.
          </p>
        </div>
      </section>

      <footer className="bg-[#06130c] px-6 py-8 text-center text-sm text-[#858991]">
        <p>© 2026 PantryPence. All rights reserved.</p>
        <p className="mt-3">
          Questions about the book?{" "}
          <a href="mailto:admin@pantrypence.co.uk" className="transition hover:text-[#e2c681]">
            admin@pantrypence.co.uk
          </a>
        </p>
        <Link href="/" className="mt-3 inline-block transition hover:text-[#e2c681]">
          ← Back to home
        </Link>
      </footer>
    </main>
  );
}
