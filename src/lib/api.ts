import { getInitData } from "./telegram";

const BASE = import.meta.env.VITE_API_URL ?? "";

/** Error from the backend. `code` is the backend's error name, like "invalid_token". */
export class ApiError extends Error {
  constructor(public status: number, public code: string) {
    super(`API ${status} ${code}`);
  }
}

/** Calls the backend. Sends Telegram initData so the server can check the user. */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-Telegram-Init-Data": getInitData(),
      ...init.headers,
    },
  });
  if (!res.ok) {
    let code = "unknown";
    try {
      code = (await res.json()).error ?? code;
    } catch {
      /* no JSON body */
    }
    throw new ApiError(res.status, code);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export interface Shop {
  id: number;
  uzumShopId: number;
  name: string;
  lowThreshold: number;
  tokenStatus: string;
  reviewsConnected: boolean;
}

export interface Me {
  telegramId: number;
  firstName: string | null;
  language: string;
  plan: string;
  shops: Shop[];
}

export const getMe = () => api<Me>("/me");

export const connectShop = (apiToken: string) =>
  api<Shop[]>("/shops/connect", { method: "POST", body: JSON.stringify({ apiToken }) });

export const removeShop = (id: number) => api<void>(`/shops/${id}`, { method: "DELETE" });
