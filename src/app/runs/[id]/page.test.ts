import type { ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CASES } from "@/cases/cases";
import { quoteTitle } from "@/lib/share";

const { load, store } = vi.hoisted(() => {
  const load = vi.fn();
  return { load, store: vi.fn((): { load: typeof load } | null => ({ load })) };
});

// connection() only works inside a request, and the store would call the database.
vi.mock("next/server", () => ({ connection: async () => {} }));
vi.mock("@/lib/server/run-store", () => ({ runStoreFromEnv: store }));

import RunPage, { generateMetadata } from "./page";

const ID = "JlJzUe-sEA4";
const props = { params: Promise.resolve({ id: ID }) } as Parameters<typeof RunPage>[0];
const noParent = Promise.resolve({}) as ResolvingMetadata;

// One of the bundled cases stands in for a saved run.
const { events } = CASES[0];
const saved = { createdAt: "2026-10-12T13:59:23.522Z", events };
const quote = events.find((e) => e.type === "started")!.quote;

// What Next reads off a thrown error to answer 404.
const NOT_FOUND = { digest: "NEXT_HTTP_ERROR_FALLBACK;404" };
const UNLISTED = { robots: { index: false, follow: false } };

const html = async () => renderToStaticMarkup(await RunPage(props));

beforeEach(() => {
  load.mockReset();
  store.mockClear();
});

describe("saved run page, when the run can't be loaded", () => {
  // The text the store throws when the database's gateway answers for it.
  const failure = new Error("loading a run failed with 526: <!DOCTYPE html><title>db.example.supabase.co</title>");

  it("throws the store's own error, so Next logs it, answers 500 and shows error.tsx", async () => {
    load.mockRejectedValue(failure);
    await expect(RunPage(props)).rejects.toBe(failure);
    expect(load).toHaveBeenCalledWith(ID);
  });

  it("doesn't pass the failure off as a missing run", async () => {
    load.mockRejectedValue(failure);
    await expect(RunPage(props)).rejects.not.toMatchObject(NOT_FOUND);
  });

  it("fails the same way when the database can't be reached or takes too long", async () => {
    for (const error of [new TypeError("fetch failed"), new DOMException("The operation timed out.", "TimeoutError")]) {
      load.mockRejectedValue(error);
      await expect(RunPage(props)).rejects.toBe(error);
      await expect(generateMetadata(props, noParent)).resolves.toEqual(UNLISTED);
    }
  });

  it("keeps the link preview generic and out of search instead of throwing", async () => {
    load.mockRejectedValue(failure);
    await expect(generateMetadata(props, noParent)).resolves.toEqual(UNLISTED);
  });

  it("lets Next's own signals through the metadata", async () => {
    const signal = await Promise.resolve()
      .then(() => notFound())
      .catch((error: unknown) => error);
    load.mockRejectedValue(signal);
    await expect(generateMetadata(props, noParent)).rejects.toBe(signal);
  });
});

describe("saved run page, when there is no such run", () => {
  it("answers 404 for an id the database doesn't have", async () => {
    load.mockResolvedValue(null);
    await expect(RunPage(props)).rejects.toMatchObject(NOT_FOUND);
    await expect(generateMetadata(props, noParent)).resolves.toEqual(UNLISTED);
  });

  it("answers 404 when runs aren't saved at all", async () => {
    store.mockReturnValueOnce(null);
    await expect(RunPage(props)).rejects.toMatchObject(NOT_FOUND);
    expect(load).not.toHaveBeenCalled();
  });

  it("answers 404 for a saved run whose events no longer parse", async () => {
    load.mockResolvedValue({ createdAt: saved.createdAt, events: [{ type: "no-such-event" }] });
    await expect(RunPage(props)).rejects.toMatchObject(NOT_FOUND);
  });
});

describe("saved run page, when the run loads", () => {
  it("shows the day it ran, what was left out of the search, and the run", async () => {
    load.mockResolvedValue(saved);
    const page = await html();
    expect(page).toContain("A saved run, made on 12 October 2026.");
    expect(page).toContain("Left out of the search, so the trail had to be found elsewhere: quoteinvestigator.com, wikiquote.org, wikipedia.org.");
    expect(page).toContain(quote);
    expect(page).not.toContain("The run broke on the server");
    expect(page).not.toContain("won&#x27;t open right now");
  });

  it("says so when the run was saved before it finished", async () => {
    load.mockResolvedValue({ ...saved, events: events.filter((e) => e.type !== "done") });
    expect(await html()).toContain("The run broke on the server before it finished. What it found until then is below.");
  });

  it("names the quote in the link preview and stays out of search", async () => {
    load.mockResolvedValue(saved);
    const meta = await generateMetadata(props, noParent);
    expect(meta.title).toBe(quoteTitle(quote));
    expect(meta.robots).toEqual(UNLISTED.robots);
    expect(meta.openGraph).toMatchObject({ title: quoteTitle(quote) });
  });
});
