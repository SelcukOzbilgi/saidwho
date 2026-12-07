// @vitest-environment happy-dom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import RunLoadError from "./error";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLElement | null = null;

// In development Next hands the boundary the server's own error text.
const error = new Error("loading a run failed with 526: <!DOCTYPE html><title>db.example.supabase.co</title>");

async function mount(retry: () => void = () => {}) {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  await act(async () => root!.render(createElement(RunLoadError, { error, retry })));
}

const button = (text: string) => [...container!.querySelectorAll("button")].find((b) => b.textContent === text);

afterEach(async () => {
  await act(async () => root?.unmount());
  root = null;
  document.body.replaceChildren();
});

describe("saved run error page", () => {
  it("says the run couldn't be loaded and to try again shortly", async () => {
    await mount();
    expect(container!.querySelectorAll("h1")).toHaveLength(1);
    expect(container!.querySelector("h1")!.textContent).toBe("This run won't open right now.");
    expect(container!.textContent).toContain("The saved run couldn't be loaded. Try again in a minute.");
  });

  it("shows nothing from the error itself", async () => {
    await mount();
    const text = container!.innerHTML;
    for (const leak of ["526", "supabase", "DOCTYPE", "loading a run failed", "digest", "Error:"]) expect(text).not.toContain(leak);
  });

  it("offers a way back to the finished cases and the home page", async () => {
    await mount();
    const links = [...container!.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(links).toContain("/#cases");
    expect(links).toContain("/");
  });

  it("asks for the run again when Try again is pressed", async () => {
    const retry = vi.fn();
    await mount(retry);
    await act(async () => button("Try again")!.click());
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
