import { useEffect, useState } from "react";
import { t } from "./i18n";
import { getMe, type Shop } from "./lib/api";
import { errorText } from "./lib/errors";
import { isInsideTelegram } from "./lib/telegram";
import { StockPage } from "./pages/StockPage";
import { InboxPage } from "./pages/InboxPage";
import { SettingsPage } from "./pages/SettingsPage";

type Tab = "stock" | "inbox" | "settings";

export function App() {
  const [tab, setTab] = useState<Tab>("stock");
  const [shops, setShops] = useState<Shop[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getMe()
      .then((me) => setShops(me.shops))
      .catch((e) => setError(errorText(e)));
  }, []);

  if (error) {
    return (
      <main>
        <p className="bad">{error}</p>
        {!isInsideTelegram() && <p className="hint">{t.openInTelegram}</p>}
      </main>
    );
  }
  if (shops === null) return <main><p className="hint">{t.loading}</p></main>;

  return (
    <div className="app">
      <main>
        {tab === "stock" && <StockPage shops={shops} onConnect={() => setTab("settings")} />}
        {tab === "inbox" && <InboxPage />}
        {tab === "settings" && <SettingsPage shops={shops} onShopsChange={setShops} />}
      </main>
      <nav className="tabs">
        <button aria-pressed={tab === "stock"} onClick={() => setTab("stock")}>{t.tabStock}</button>
        <button aria-pressed={tab === "inbox"} onClick={() => setTab("inbox")}>{t.tabInbox}</button>
        <button aria-pressed={tab === "settings"} onClick={() => setTab("settings")}>{t.tabSettings}</button>
      </nav>
    </div>
  );
}
