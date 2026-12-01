import ApiState from "../components/ApiState";
import Page from "../components/Page";
import { useSite } from "../context/SiteProvider";
import { API_BASE } from "../lib/api";
import { useApi } from "../lib/useApi";

interface Dungeon {
  id: string;
  name: Record<string, string>;
  raid: boolean;
  top: { position: number; name: string; timeMs: number; clears: number }[];
}

const clock = (ms: number) => {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};

/** Najlepsze czasy dungeonow i rajdow (GET /api/dungeons). */
export default function DungeonsPage() {
  const { ui, locale } = useSite();
  const d = ui.dungeons;
  const { data, state, reload } = useApi<{ dungeons: Dungeon[] }>(API_BASE ? "/api/dungeons" : null);
  const key = locale === "pl" ? "polish" : "english";

  return (
    <Page title={d.seoTitle} description={d.seoDesc} path="/dungeony" wide>
      <h2>{d.title}</h2>
      <p className="lede">{d.intro}</p>
      {state === "ok" && data ? (
        data.dungeons.filter((x) => x.top.length > 0).length === 0 ? (
          <p className="lede">{d.empty}</p>
        ) : (
          data.dungeons.filter((x) => x.top.length > 0).map((x) => (
            <section key={x.id} aria-labelledby={`dg-${x.id}`} style={{ marginBottom: "2rem" }}>
              <h3 id={`dg-${x.id}`}>{x.name[key] || x.id} ({x.raid ? d.raid : d.dungeon})</h3>
              <div className="table-wrap">
                <table className="rank-table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">{d.player}</th>
                      <th scope="col">{d.time}</th>
                      <th scope="col">{d.clears}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {x.top.map((r) => (
                      <tr key={r.position}>
                        <td>{r.position}</td>
                        <td>{r.name}</td>
                        <td>{clock(r.timeMs)}</td>
                        <td>{r.clears}</td>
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
