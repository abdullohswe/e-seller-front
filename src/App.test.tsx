import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { App } from "./App";

type Handler = (url: string, init?: RequestInit) => Response;

function mockFetch(handler: Handler) {
  const fn = vi.fn((url: string, init?: RequestInit) => Promise.resolve(handler(url, init)));
  globalThis.fetch = fn as unknown as typeof fetch;
  return fn;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const shop = { id: 1, uzumShopId: 1001, name: "My Shop", lowThreshold: 5, tokenStatus: "OK", reviewsConnected: false };
const me = (shops: unknown[]) => ({ telegramId: 42, firstName: "Ali", language: "uz", plan: "FREE", shops });

afterEach(cleanup);

describe("App", () => {
  it("asks to connect a shop when there are none", async () => {
    mockFetch(() => json(me([])));
    render(<App />);
    expect(await screen.findByText(/Do'kon ulanmagan/)).toBeTruthy();
    fireEvent.click(screen.getByText("Do'konni ulash"));
    expect(screen.getByRole("heading", { name: "Sozlamalar" })).toBeTruthy();
  });

  it("connects a shop with a token", async () => {
    const fetchMock = mockFetch((url) => (url.endsWith("/shops/connect") ? json([shop]) : json(me([]))));
    render(<App />);
    fireEvent.click(await screen.findByText("Sozlamalar"));
    fireEvent.change(screen.getByLabelText("Uzum API tokeni"), { target: { value: " abc " } });
    fireEvent.click(screen.getByText("Ulash"));

    expect(await screen.findByText("My Shop")).toBeTruthy();
    expect(screen.getByText("Do'kon ulandi")).toBeTruthy();
    const [, init] = fetchMock.mock.calls.find(([u]) => String(u).endsWith("/shops/connect"))!;
    expect(init?.method).toBe("POST");
    expect(init?.body).toBe(JSON.stringify({ apiToken: "abc" }));
  });

  it("shows a clear message for a wrong token", async () => {
    mockFetch((url) => (url.endsWith("/shops/connect") ? json({ error: "invalid_token" }, 400) : json(me([]))));
    render(<App />);
    fireEvent.click(await screen.findByText("Sozlamalar"));
    fireEvent.change(screen.getByLabelText("Uzum API tokeni"), { target: { value: "bad" } });
    fireEvent.click(screen.getByText("Ulash"));
    expect((await screen.findByRole("alert")).textContent).toMatch(/Token noto'g'ri/);
  });

  it("removes a shop after confirming", async () => {
    mockFetch((_url, init) => (init?.method === "DELETE" ? new Response(null, { status: 204 }) : json(me([shop]))));
    render(<App />);
    fireEvent.click(await screen.findByText("Sozlamalar"));
    fireEvent.click(screen.getByText("O'chirish"));
    fireEvent.click(screen.getByText("Ha"));
    await waitFor(() => expect(screen.queryByText("My Shop")).toBeNull());
  });

  it("shows login error when the backend says 401", async () => {
    mockFetch(() => json({ error: "unauthorized" }, 401));
    render(<App />);
    expect(await screen.findByText(/Kirish muddati tugadi/)).toBeTruthy();
  });
});
