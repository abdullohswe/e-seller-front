// Thin wrapper over the official Telegram WebApp object.
// Outside Telegram (normal browser in dev) it returns safe defaults.

interface TelegramWebApp {
  initData: string;
  initDataUnsafe: { user?: { id: number; first_name?: string; language_code?: string } };
  colorScheme: "light" | "dark";
  ready(): void;
  expand(): void;
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

export function getWebApp(): TelegramWebApp | undefined {
  const wa = window.Telegram?.WebApp;
  return wa && wa.initData !== undefined ? wa : undefined;
}

export function initTelegram() {
  const wa = getWebApp();
  wa?.ready();
  wa?.expand();
}

/** Signed data the backend checks to know who the user is (step 2). */
export function getInitData(): string {
  return getWebApp()?.initData ?? "";
}

export function getUserLanguage(): string | undefined {
  return getWebApp()?.initDataUnsafe.user?.language_code ?? navigator.language;
}

export function isInsideTelegram(): boolean {
  return Boolean(getWebApp()?.initData);
}
