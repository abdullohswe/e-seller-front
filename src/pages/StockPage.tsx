import { t } from "../i18n";
import type { Shop } from "../lib/api";

export function StockPage({ shops, onConnect }: { shops: Shop[]; onConnect: () => void }) {
  if (shops.length === 0) {
    return (
      <section>
        <p className="empty">{t.stockEmpty}</p>
        <button className="primary" onClick={onConnect}>{t.goToSettings}</button>
      </section>
    );
  }
  return <p className="empty">{t.stockSoon}</p>;
}
