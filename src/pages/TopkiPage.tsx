import ApiState from "../components/ApiState";
import Page from "../components/Page";
import { useSite } from "../context/SiteProvider";
import { pending } from "../i18n/pending";
import { API_BASE } from "../lib/api";
import { useApi } from "../lib/useApi";

interface Category {
  id: string;
  name: { polish: string; english: string };
  top: { position: number; name: string; text: string }[];
}

/** Topki serwera (GET /api/topki): top 10 kazdej kategorii. */
export default function TopkiPage() {
  const { locale } = useSite();
  const t = pending(locale).topki;
  const { data, state, reload } = useApi<{ categories: Category[] }>(API_BASE ? "/api/topki" : null);
  const key = locale === "pl" ? "polish" : "english";
  const cats = (data?.categories ?? []).filter((c) => c.top.length > 0);

  return (
    <Page title={t.seoTitle} description={t.seoDesc} path="/topki" wide>
      <h2>{t.title}</h2>
      <p className="lede">{t.intro}</p>
      {state === "ok" && data ? (
        cats.length === 0 ? (
          <p className="lede">{t.empty}</p>
        ) : (
          cats.map((c) => (
            <section key={c.id} aria-labelledby={`top-${c.id}`} style={{ marginBottom: "2rem" }}>
              <h4 id={`top-${c.id}`}>{c.name[key] || c.id}</h4>
              <div className="table-wrap">
                <table className="rank-table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">{t.player}</th>
                      <th scope="col">{t.result}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.top.map((r) => (
                      <tr key={r.position}>
                        <td>{r.position}</td>
                        <td>{r.name}</td>
                        <td>{r.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))
        )
      ) : (
        <ApiState state={state} onRetry={reload} />
      )}
    </Page>
  );
}
