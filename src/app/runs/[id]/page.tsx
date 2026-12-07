import type { Metadata, ResolvingMetadata } from "next";
import { notFound, unstable_rethrow } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { z } from "zod";

import { runEventSchema } from "@/agent/events";
import { CaseReplay } from "@/components/case-replay";
import { SiteFooter } from "@/components/site-footer";
import { env } from "@/lib/server/env";
import { runStoreFromEnv } from "@/lib/server/run-store";
import { runShareMetadata } from "@/lib/share";

// A saved run, opened from its public link. Unlike the example cases there is no
// known answer to show next to it.

const eventsSchema = z.array(runEventSchema);

// Metadata and the page both need the run; this loads it once per request.
const loadRun = cache(async (id: string) => {
  await connection();
  const saved = await runStoreFromEnv(env)?.load(id);
  if (!saved) return null;
  const events = eventsSchema.safeParse(saved.events);
  return events.success ? { createdAt: saved.createdAt, events: events.data } : null;
});

export async function generateMetadata({ params }: PageProps<"/runs/[id]">, parent: ResolvingMetadata): Promise<Metadata> {
  // A load that fails is the page's to report: it throws the same error, which
  // Next logs and error.tsx turns into a message. The preview only falls back
  // to the generic card, as for a run that isn't there.
  const run = await loadRun((await params).id).catch((error: unknown) => {
    unstable_rethrow(error);
    return null;
  });
  const started = run?.events.find((e) => e.type === "started");
  return runShareMetadata(started?.quote ?? null, await parent);
}

export default async function RunPage({ params }: PageProps<"/runs/[id]">) {
  const run = await loadRun((await params).id);
  if (!run) notFound();
  const started = run.events.find((e) => e.type === "started");
  const left = started?.excludeDomains ?? [];
  // A run that stops or hits its limit still ends with done, so one without it
  // broke on the server and was saved as far as it got.
  const broke = !run.events.some((e) => e.type === "done");
  const ranOn = new Date(run.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-14">
      <p className="text-sm text-muted">
        A saved run, made on {ranOn}.
        {left.length > 0 && ` Left out of the search, so the trail had to be found elsewhere: ${left.join(", ")}.`}
      </p>
      {broke && (
        <p role="status" className="rounded-sm border border-bad/40 bg-bad/10 px-4 py-3 text-sm">
          The run broke on the server before it finished. What it found until then is below.
        </p>
      )}

      <CaseReplay events={run.events} />

      <SiteFooter />
    </main>
  );
}
