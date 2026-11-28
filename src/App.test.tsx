import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "./App";

describe("App", () => {
  it("switches tabs", () => {
    globalThis.fetch = (() => Promise.resolve(new Response('{"status":"ok"}'))) as typeof fetch;
    render(<App />);
    expect(screen.getByText(/Do'kon ulanmagan/)).toBeTruthy();
    fireEvent.click(screen.getByText("Sozlamalar"));
    expect(screen.getByRole("heading", { name: "Sozlamalar" })).toBeTruthy();
  });
});
