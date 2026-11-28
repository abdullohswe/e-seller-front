import { useState } from "react";
import { t } from "./i18n";
import { StockPage } from "./pages/StockPage";
import { InboxPage } from "./pages/InboxPage";
import { SettingsPage } from "./pages/SettingsPage";

type Tab = "stock" | "inbox" | "settings";

export function App() {
  const [tab, setTab] = useState<Tab>("stock");

  return (
    <div className="app">
      <main>
        {tab === "stock" && <StockPage />}
        {tab === "inbox" && <InboxPage />}
        {tab === "settings" && <SettingsPage />}
      </main>
      <nav className="tabs">
        <button aria-pressed={tab === "stock"} onClick={() => setTab("stock")}>{t.tabStock}</button>
        <button aria-pressed={tab === "inbox"} onClick={() => setTab("inbox")}>{t.tabInbox}</button>
        <button aria-pressed={tab === "settings"} onClick={() => setTab("settings")}>{t.tabSettings}</button>
      </nav>
    </div>
  );
}
