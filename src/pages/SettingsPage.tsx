import { useEffect, useState } from "react";
import { t } from "../i18n";
import { api } from "../lib/api";
import { isInsideTelegram } from "../lib/telegram";

export function SettingsPage() {
  const [serverOk, setServerOk] = useState<boolean | null>(null);

  useEffect(() => {
    api<{ status: string }>("/health")
      .then((r) => setServerOk(r.status === "ok"))
      .catch(() => setServerOk(false));
  }, []);

  return (
    <section>
      <h2>{t.settingsTitle}</h2>
      {serverOk !== null && <p className={serverOk ? "ok" : "bad"}>{serverOk ? t.serverOk : t.serverDown}</p>}
      {!isInsideTelegram() && <p className="hint">{t.openInTelegram}</p>}
    </section>
  );
}
