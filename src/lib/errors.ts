import { t } from "../i18n";
import { ApiError } from "./api";

/** Turns a backend error into a message the seller understands. */
export function errorText(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.status === 401) return t.errAuth;
    if (e.code === "invalid_token") return t.errInvalidToken;
    if (e.code === "no_shops") return t.errNoShops;
    if (e.code === "uzum_unavailable") return t.errUzum;
    return t.errUnknown;
  }
  return t.serverDown;
}
