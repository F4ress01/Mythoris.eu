import { useSite } from "../context/SiteProvider";
import { HOME } from "../i18n/home";

/** Przykladowy opis przedmiotu w stylu gry - pokazuje system identyfikacji (kazda sztuka ma inne statystyki). */
export default function HeroCard() {
  const { locale } = useSite();
  const c = HOME[locale].card;
  const total = Math.round(c.stats.reduce((s, x) => s + x.pct, 0) / c.stats.length);

  return (
    <figure className="item-card" aria-label={c.caption}>
      <figcaption className="item-caption">{c.caption}</figcaption>
      <div className="item-tip">
        <p className="item-name">{c.name}</p>
        <p className="item-type">
          <span>{c.rarity}</span> {c.type}
        </p>
        <ul className="item-stats">
          {c.stats.map((s) => (
            <li key={s.label}>
              <span className="st-label">{s.label}</span>
              <span className="st-value">{s.value}</span>
              <span className="st-pct" data-tier={s.pct >= 85 ? "hi" : s.pct >= 60 ? "mid" : "lo"}>
                {s.pct}%
              </span>
              <span className="st-bar" aria-hidden="true">
                <i style={{ width: `${s.pct}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <p className="item-req">{c.req}</p>
        <p className="item-quality">
          {c.quality}: <b>{total}%</b>
        </p>
      </div>
      <p className="item-foot">{c.foot}</p>
    </figure>
  );
}
