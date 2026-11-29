import { useSite } from "../context/SiteProvider";
import { HOME } from "../i18n/home";
import Reveal from "./Reveal";

export default function Features() {
  const { locale } = useSite();
  const f = HOME[locale].features;

  return (
    <section id="funkcje" className="features">
      <Reveal className="wrap">
        <div className="section-head">
          <p className="kicker">{f.kicker}</p>
          <h2>{f.title}</h2>
          <p className="lede">{f.lede}</p>
        </div>
        <ul className="feature-grid">
          {f.items.map((it) => (
            <li key={it.title} className={`feature tone-${it.tone}`}>
              <span className="f-icon" aria-hidden="true">{it.icon}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
