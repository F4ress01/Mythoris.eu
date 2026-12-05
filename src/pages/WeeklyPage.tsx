import ApiState from "../components/ApiState";
import Page from "../components/Page";
import { useSite } from "../context/SiteProvider";
import { API_BASE } from "../lib/api";
import { useApi } from "../lib/useApi";

interface Category {
  id: string;
  name: Record<string, string>;
  top: { position: number; name: string; score: number }[];
}

interface Weekly {
  current: { week: string; endsAt: number; categories: Category[] } | null;
  last: { week: string; categories: Category[] } | null;
}

/** Ranking tygodniowy (GET /api/weekly): trwajacy tydzien i ostatni zakonczony. */
export default function WeeklyPage() {
  const { ui, locale } = useSite();
  const w = ui.weekly;
  const { data, state, reload } = useApi<Weekly>(API_BASE ? "/api/weekly" : null);
  const key = locale === "pl" ? "polish" : "english";

  const left = data?.current ? Math.max(0, Math.floor((data.current.endsAt - Date.now()) / 1000)) : 0;

  const block = (cats: Category[], prefix: string) =>
    cats
      .filter((c) => c.top.length > 0)
      .map((c) => (
        <section key={`${prefix}-${c.id}`} aria-labelledby={`${prefix}-${c.id}`} style={{ marginBottom: "2rem" }}>
          <h4 id={`${prefix}-${c.id}`}>{c.name[key] || c.id}</h4>
          <div className="table-wrap">
            <table className="rank-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">{w.player}</th>
                  <th scope="col">{w.score}</th>
                </tr>
              </thead>
              <tbody>
                {c.top.map((r) => (
                  <tr key={r.position}>
                    <td>{r.position}</td>
                    <td>{r.name}</td>
                    <td>{r.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ));

  const currentRows = data?.current ? block(data.current.categories, "cur") : [];
  const lastRows = data?.last ? block(data.last.categories, "last") : [];

  return (
    <Page title={w.seoTitle} description={w.seoDesc} path="/ranking-tygodniowy" wide>
      <h2>{w.title}</h2>
      <p className="lede">{w.intro}</p>
      {state === "ok" && data ? (
        <>
          <h3>
            {w.current}
            {data.current && data.current.endsAt > 0 ? ` - ${w.endsIn} ${Math.floor(left / 86400)}${w.days} ${Math.floor((left % 86400) / 3600)}${w.hours}` : ""}
          </h3>
          {currentRows.length > 0 ? currentRows : <p className="lede">{w.empty}</p>}
          {lastRows.length > 0 && (
            <>
              <h3>{w.last}</h3>
              {lastRows}
            </>
          )}
        </>
      ) : (
        <ApiState state={state} onRetry={reload} />
      )}
    </Page>
  );
}
