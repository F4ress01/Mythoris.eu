import { useEffect } from "react";
import ApiState from "./ApiState";
import { useSite } from "../context/SiteProvider";
import { useApi } from "../lib/useApi";

interface Status {
  available: boolean;
  updatedAt?: string;
  stale?: boolean;
  online?: number;
  max?: number;
  tps?: number[];
  uptimeSeconds?: number;
  memoryUsedMb?: number;
  memoryMaxMb?: number;
  pluginVersion?: string;
  serverVersion?: string;
  java?: string;
  backups?: number | null;
  languages?: number;
  players?: { name: string; level: number; class: string | null; pingMs: number; world: string }[];
  economy?: {
    in: number;
    out: number;
    net: number;
    count: number;
    topSources: { source: string; in: number; out: number; count: number }[];
    large: { time: string; name: string; delta: string; after: string; source: string }[];
  } | null;
  logs?: { time: string | null; level: string; message: string }[];
}

const TEXT = {
  pl: {
    title: "Stan serwera",
    intro: "Migawka z pluginu, odświeżana co minutę (dane tylko dla administratorów).",
    none: "Brak danych - plugin jeszcze nie zapisał migawki (wymaga Mongo i włączonego site.admin-status).",
    stale: "Dane są nieaktualne - serwer może być wyłączony.",
    updated: "Aktualizacja",
    online: "Gracze online",
    tps: "TPS (1/5/15 min)",
    uptime: "Uptime",
    memory: "Pamięć",
    backups: "Kopie zapasowe",
    versions: "Wersje",
    players: "Gracze online",
    noPlayers: "Nikt nie jest teraz online.",
    nick: "Nick",
    level: "Poziom",
    cls: "Klasa",
    ping: "Ping",
    world: "Świat",
    economy: "Ekonomia dziś",
    in: "Wpływy",
    out: "Wydatki",
    net: "Saldo",
    ops: "operacji",
    source: "Źródło",
    count: "Liczba",
    large: "Ostatnie duże transakcje",
    time: "Czas",
    change: "Zmiana",
    after: "Saldo po",
    logs: "Ostatnie ostrzeżenia pluginu",
    noLogs: "Brak ostrzeżeń.",
  },
  en: {
    title: "Server status",
    intro: "Snapshot from the plugin, refreshed every minute (administrators only).",
    none: "No data - the plugin has not written a snapshot yet (needs Mongo and site.admin-status enabled).",
    stale: "Data is outdated - the server may be offline.",
    updated: "Updated",
    online: "Players online",
    tps: "TPS (1/5/15 min)",
    uptime: "Uptime",
    memory: "Memory",
    backups: "Backups",
    versions: "Versions",
    players: "Players online",
    noPlayers: "Nobody is online right now.",
    nick: "Name",
    level: "Level",
    cls: "Class",
    ping: "Ping",
    world: "World",
    economy: "Economy today",
    in: "Income",
    out: "Spending",
    net: "Net",
    ops: "operations",
    source: "Source",
    count: "Count",
    large: "Recent large transactions",
    time: "Time",
    change: "Change",
    after: "Balance after",
    logs: "Recent plugin warnings",
    noLogs: "No warnings.",
  },
};

function uptime(s: number): string {
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return `${d > 0 ? `${d}d ` : ""}${d > 0 || h > 0 ? `${h}h ` : ""}${m}m`;
}

/** Panel admina: stan serwera z migawki pluginu (GET /api/admin/status), odswiezany co 30 s. */
export default function ServerAdmin() {
  const { locale } = useSite();
  const t = locale === "pl" ? TEXT.pl : TEXT.en;
  const { data, state, reload } = useApi<Status>("/api/admin/status");
  const fmtNum = (n: number) => n.toLocaleString(locale, { maximumFractionDigits: 2 });

  useEffect(() => {
    const id = window.setInterval(reload, 30000);
    return () => window.clearInterval(id);
  }, [reload]);

  return (
    <section className="account-block">
      <h3>{t.title}</h3>
      <p className="lede">{t.intro}</p>
      {!data ? (
        <ApiState state={state} onRetry={reload} />
      ) : !data.available ? (
        <p className="lede">{t.none}</p>
      ) : (
        <>
          {data.stale && <p className="form-msg" role="alert">{t.stale}</p>}
          <p className="lede">{t.updated}: {data.updatedAt ? new Date(data.updatedAt).toLocaleString(locale) : "—"}</p>
          <dl className="server-stats">
            <div><dt>{t.online}</dt><dd>{data.online} / {data.max}</dd></div>
            <div><dt>{t.tps}</dt><dd>{(data.tps ?? []).map((v) => v.toFixed(1)).join(" / ")}</dd></div>
            <div><dt>{t.uptime}</dt><dd>{uptime(data.uptimeSeconds ?? 0)}</dd></div>
            <div><dt>{t.memory}</dt><dd>{data.memoryUsedMb} / {data.memoryMaxMb} MB</dd></div>
            <div><dt>{t.backups}</dt><dd>{data.backups ?? "—"}</dd></div>
            <div><dt>{t.versions}</dt><dd>{data.pluginVersion} · {data.java}</dd></div>
          </dl>

          <h4>{t.players} ({data.players?.length ?? 0})</h4>
          {(data.players ?? []).length === 0 ? (
            <p className="lede">{t.noPlayers}</p>
          ) : (
            <div className="table-wrap">
              <table className="rank-table">
                <thead>
                  <tr>
                    <th scope="col">{t.nick}</th><th scope="col">{t.level}</th><th scope="col">{t.cls}</th><th scope="col">{t.ping}</th><th scope="col">{t.world}</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.players ?? []).map((p) => (
                    <tr key={p.name}><td>{p.name}</td><td>{p.level}</td><td>{p.class ?? "—"}</td><td>{p.pingMs} ms</td><td>{p.world}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {data.economy && (
            <>
              <h4>{t.economy}</h4>
              <dl className="server-stats">
                <div><dt>{t.in}</dt><dd>+{fmtNum(data.economy.in)}</dd></div>
                <div><dt>{t.out}</dt><dd>−{fmtNum(data.economy.out)}</dd></div>
                <div><dt>{t.net}</dt><dd>{data.economy.net >= 0 ? "+" : "−"}{fmtNum(Math.abs(data.economy.net))}</dd></div>
                <div><dt>{t.ops}</dt><dd>{data.economy.count}</dd></div>
              </dl>
              {data.economy.topSources.length > 0 && (
                <div className="table-wrap">
                  <table className="rank-table">
                    <thead>
                      <tr><th scope="col">{t.source}</th><th scope="col">{t.in}</th><th scope="col">{t.out}</th><th scope="col">{t.count}</th></tr>
                    </thead>
                    <tbody>
                      {data.economy.topSources.map((s) => (
                        <tr key={s.source}><td>{s.source}</td><td>+{fmtNum(s.in)}</td><td>−{fmtNum(s.out)}</td><td>{s.count}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {data.economy.large.length > 0 && (
                <>
                  <h4>{t.large}</h4>
                  <div className="table-wrap">
                    <table className="rank-table">
                      <thead>
                        <tr><th scope="col">{t.time}</th><th scope="col">{t.nick}</th><th scope="col">{t.change}</th><th scope="col">{t.after}</th><th scope="col">{t.source}</th></tr>
                      </thead>
                      <tbody>
                        {data.economy.large.map((l, i) => (
                          <tr key={`${l.time}-${i}`}><td>{new Date(l.time).toLocaleString(locale)}</td><td>{l.name}</td><td>{l.delta}</td><td>{l.after}</td><td>{l.source}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </>
          )}

          <h4>{t.logs}</h4>
          {(data.logs ?? []).length === 0 ? (
            <p className="lede">{t.noLogs}</p>
          ) : (
            <ul className="server-logs">
              {(data.logs ?? []).map((l, i) => (
                <li key={i} className={l.level === "SEVERE" ? "severe" : undefined}>
                  <time>{l.time ? new Date(l.time).toLocaleTimeString(locale) : "—"}</time> <strong>{l.level}</strong> {l.message}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
