import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import ExtractForm from "./extract-form";

export const metadata: Metadata = {
  title: "The Catering Manager Playbook",
  description:
    "A 26-page practical playbook for contract catering managers: profitability and GP%, labour costs, food safety and compliance, people management, client relationships, and ready-to-use templates. £19.99, instant PDF download.",
};

const PLAYBOOK_PAYMENT_LINK = "https://buy.stripe.com/28E00jcIX6T9eGR2mF5wI05";

const coverage = [
  [
    "💷",
    "Profitability & GP%",
    "Know your food cost, protect your gross profit, and spot the leaks before month-end does.",
  ],
  [
    "👥",
    "Labour costs",
    "Rota smarter, understand labour as a percentage of turnover, and control your biggest cost.",
  ],
  [
    "🧼",
    "Food safety & compliance",
    "Keep your site safe, compliant and audit-ready with routines that actually stick.",
  ],
  [
    "🌟",
    "People management",
    "Train, motivate and retain your team — briefings, standards and difficult conversations included.",
  ],
  [
    "🤝",
    "Client relationships",
    "Build trust with your client, handle feedback well, and protect the contract at renewal time.",
  ],
  [
    "📋",
    "Templates & checklists",
    "Ready-to-use paperwork you can lift straight into your site's daily routine.",
  ],
];

export default function PlaybookPage(props: PageProps<"/playbook">) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center shimmer-surface bg-[#0a1f14] px-6 py-16 text-[#f4f1ea]">
          <p role="status" className="text-sm text-[#b3b5bb]">
            Loading the Playbook…
          </p>
        </main>
      }
    >
      <PlaybookContent {...props} />
    </Suspense>
  );
}

async function PlaybookContent(props: PageProps<"/playbook">) {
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
          <Link href="/playbook" className="hidden text-[#e2c681] transition hover:text-[#d6b36a] sm:block">Playbook</Link>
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
            THE CATERING MANAGER PLAYBOOK
          </span>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Run a tighter,
            <span className="block text-[#d6b36a]">more profitable site.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#b3b5bb]">
            A practical, no-jargon playbook for contract catering managers,
            written by Chris Law from real experience running sites. Twenty-six
            A4 pages blending people management, food safety and financial
            control — with templates and checklists you can use on your very
            next shift.
          </p>
          <ul className="mt-8 space-y-3 text-[#e7e4dc]">
            <li>✓ 26 pages, A4 PDF — read it anywhere, print what you need</li>
            <li>✓ Instant download straight after payment</li>
            <li>✓ Yours to keep — no subscription, no expiry</li>
          </ul>
          <p className="mt-9 text-sm text-[#858991]">
            Already bought it?{" "}
            <Link href="/playbook/download" className="font-semibold text-[#e2c681] hover:underline">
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
            <li>✓ Profitability, GP% and food cost</li>
            <li>✓ Labour costs and smarter rotas</li>
            <li>✓ Food safety &amp; compliance routines</li>
            <li>✓ People management that retains staff</li>
            <li>✓ Client relationships &amp; renewals</li>
            <li>✓ Templates &amp; checklists throughout</li>
          </ul>
          <a
            href={PLAYBOOK_PAYMENT_LINK}
            className="mt-8 inline-flex w-full justify-center rounded-full bg-[#d6b36a] px-8 py-4 font-bold text-[#171717] transition hover:bg-[#e4c989]"
          >
            Buy the Playbook — £19.99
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">What it covers</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              The whole job, in one playbook.
            </h2>
            <p className="mt-5 leading-7 text-[#aeb1b8]">
              Every section covers a key management area, followed by the
              templates, checklists or examples to put it into practice
              straight away.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {coverage.map(([icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-white/[0.07] bg-[#123322] p-7 transition hover:border-[#d6b36a]/35">
                <div className="text-3xl" aria-hidden="true">{icon}</div>
                <h3 className="mt-5 text-lg font-semibold text-[#f4f1ea]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#aeb1b8]">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#d6b36a]/20 bg-[#d6b36a]/[0.08] p-7">
              <h3 className="font-semibold text-[#e9d39f]">Daily Manager Reflection Sheet</h3>
              <p className="mt-2 text-sm leading-7 text-[#b3b5bb]">
                A five-minute end-of-shift review: what went well, what needs
                attention, and tomorrow&apos;s key focus — so nothing drifts.
              </p>
            </div>
            <div className="rounded-2xl border border-[#d6b36a]/20 bg-[#d6b36a]/[0.08] p-7">
              <h3 className="font-semibold text-[#e9d39f]">Manager Self-Evaluation Sheet</h3>
              <p className="mt-2 text-sm leading-7 text-[#b3b5bb]">
                Score yourself across financial awareness, food safety, team
                motivation, customer experience and leadership — and set your
                next step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">Who it&apos;s for</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            New managers and seasoned hands alike.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#aeb1b8]">
            Stepping into catering management for the first time, or refining
            your leadership style after years on site? The Playbook helps you
            build consistency, confidence and results — balancing quality
            service with commercial performance, keeping your site compliant
            and audit-ready, and delivering client relationships that last.
          </p>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-[#0d281a] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b36a]">Try it free</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Read the money chapters first — free.
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-[#aeb1b8]">
            Get a free extract covering the financial drivers that decide
            whether a site makes money: food cost, waste, labour and GP.
            Enter your email and it downloads straight away.
          </p>
          <ExtractForm />
        </div>
      </section>

      <footer className="bg-[#06130c] px-6 py-8 text-center text-sm text-[#858991]">
        <p>© 2026 PantryPence. All rights reserved.</p>
        <p className="mt-3">
          Questions about the Playbook?{" "}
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
