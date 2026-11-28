import { useState } from "react";
import { t } from "../i18n";
import { connectShop, removeShop, type Shop } from "../lib/api";
import { errorText } from "../lib/errors";

interface Props {
  shops: Shop[];
  onShopsChange: (shops: Shop[]) => void;
}

export function SettingsPage({ shops, onShopsChange }: Props) {
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  async function onConnect(e: React.FormEvent) {
    e.preventDefault();
    if (!token.trim()) return;
    setBusy(true);
    setError(null);
    setSuccess(false);
    try {
      onShopsChange(await connectShop(token.trim()));
      setToken("");
      setSuccess(true);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  async function onRemove(id: number) {
    setError(null);
    try {
      await removeShop(id);
      onShopsChange(shops.filter((s) => s.id !== id));
    } catch (err) {
      setError(errorText(err));
    } finally {
      setConfirmId(null);
    }
  }

  return (
    <section>
      <h2>{t.settingsTitle}</h2>

      <h3>{t.shopsTitle}</h3>
      {shops.length === 0 && <p className="empty">{t.noShops}</p>}
      <ul className="list">
        {shops.map((s) => (
          <li key={s.id} className="card">
            <div>
              <div className="title">{s.name}</div>
              <div className="hint">ID {s.uzumShopId}</div>
              {s.tokenStatus !== "OK" && <div className="bad">{t.tokenBad}</div>}
            </div>
            {confirmId === s.id ? (
              <div className="row">
                <span className="hint">{t.removeConfirm}</span>
                <button className="danger" onClick={() => onRemove(s.id)}>{t.yes}</button>
                <button onClick={() => setConfirmId(null)}>{t.no}</button>
              </div>
            ) : (
              <button onClick={() => setConfirmId(s.id)}>{t.remove}</button>
            )}
          </li>
        ))}
      </ul>

      <h3>{t.connectTitle}</h3>
      <form onSubmit={onConnect} className="form">
        <label htmlFor="token">{t.tokenLabel}</label>
        <input
          id="token"
          type="password"
          autoComplete="off"
          value={token}
          placeholder={t.tokenPlaceholder}
          onChange={(e) => setToken(e.target.value)}
        />
        <p className="hint">{t.tokenHelp}</p>
        <button className="primary" type="submit" disabled={busy || !token.trim()}>
          {busy ? t.connecting : t.connect}
        </button>
      </form>
      {error && <p className="bad" role="alert">{error}</p>}
      {success && <p className="ok">{t.connected}</p>}
    </section>
  );
}
