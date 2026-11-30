"use client";

import { useState, type FormEvent } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done" }
  | { kind: "error"; message: string };

export default function ExtractForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;
    setStatus({ kind: "sending" });

    try {
      const response = await fetch("/api/playbook/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setStatus({
          kind: "error",
          message:
            data?.error ?? "Something went wrong. Please try again shortly.",
        });
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Catering-Manager-Playbook-Free-Extract.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setStatus({ kind: "done" });
    } catch {
      setStatus({
        kind: "error",
        message: "Something went wrong. Please try again shortly.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7" noValidate={false}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="extract-email" className="sr-only">
          Email address
        </label>
        <input
          id="extract-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full flex-1 rounded-full border border-white/15 bg-black/25 px-6 py-4 text-[#f4f1ea] placeholder:text-[#858991] focus:border-[#d6b36a] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="whitespace-nowrap rounded-full bg-[#d6b36a] px-8 py-4 font-bold text-[#171717] transition hover:bg-[#e4c989] disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === "sending" ? "Sending…" : "Send me the free extract"}
        </button>
      </div>
      {status.kind === "done" && (
        <p role="status" className="mt-4 text-sm text-[#e2c681]">
          Your free extract is downloading now. Enjoy — and if you would like
          the numbers behind it audited every month, PantryPence can help.
        </p>
      )}
      {status.kind === "error" && (
        <p role="alert" className="mt-4 text-sm text-[#f0b4a6]">
          {status.message}
        </p>
      )}
    </form>
  );
}
