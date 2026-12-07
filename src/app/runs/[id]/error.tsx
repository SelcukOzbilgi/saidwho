"use client";

import Link from "next/link";

import { FOCUS_RING } from "@/components/focus-ring";
import { SiteFooter } from "@/components/site-footer";

const BUTTON = `inline-block rounded-sm px-5 py-2.5 font-medium transition-colors ${FOCUS_RING}`;

// Shown when a saved run can't be loaded, which happens when the database
// doesn't answer for a moment. The page throws before anything is sent, so the
// response keeps its 500 and a link preview or a crawler doesn't take the
// failure for the run. What went wrong stays in the server log: nothing from
// the error is shown here, and in production it arrives without its text.
export default function RunLoadError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">Saved run</p>
        <h1 className="mt-2 font-serif text-5xl font-semibold tracking-tight">
          This run won&apos;t open right now<span className="text-accent">.</span>
        </h1>
        <p className="mt-3 text-lg leading-8 text-muted">
          The saved run couldn&apos;t be loaded. Try again in a minute. The finished cases on the home page still open.
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            // Asks the server for the run again and puts the page back if it answers.
            onClick={() => retry()}
            className={`${BUTTON} bg-foreground text-background hover:bg-accent hover:text-on-accent`}
          >
            Try again
          </button>
          <Link href="/#cases" className={`${BUTTON} border border-line hover:border-foreground/40 hover:bg-foreground/5`}>
            Open a finished case
          </Link>
        </p>
      </header>

      <SiteFooter />
    </main>
  );
}
