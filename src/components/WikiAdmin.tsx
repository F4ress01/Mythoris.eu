import { useState } from "react";
import { Link } from "react-router-dom";
import ApiState from "./ApiState";
import { useSite } from "../context/SiteProvider";
import { api, ApiError } from "../lib/api";
import { useApi } from "../lib/useApi";

interface Status {
  pages: { slug: string; title: { pl: string; en: string }; updated: string | null }[];
  request: { requestedAt: string | null; handledAt: string | null; pending: boolean };
}

/** Panel admina: strony wiki generowane z pluginu i zlecenie ponownej publikacji (POST /api/admin/wiki-refresh). */
export default function WikiAdmin() {
  const { ui, locale } = useSite();
  const w = ui.wikiAdmin;
  const { data, state, reload } = useApi<Status>("/api/admin/wiki-status");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = async () => {
    setBusy(true);
    try {
      await api("/api/admin/wiki-refresh", { method: "POST" });
      setMsg(w.requested);
      reload();
    } catch (err) {
      setMsg(err instanceof ApiError && err.status === 429 ? ui.common.rateLimited : ui.common.error);
    } finally {
      setBusy(false);
    }
  };

  const fmt = (d: string | null) => (d ? new Date(d).toLocaleString(locale) : "—");

  return (
    <section className="account-block">
      <h3>{w.title}</h3>
      <p className="lede">{w.intro}</p>
      <p>
        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => void refresh()}>{w.refresh}</button>
      </p>
      {msg && <p className="form-msg" role="status">{msg}</p>}
      {state === "ok" && data ? (
        <>
          {data.request.pending && <p className="lede">{w.pending}</p>}
          {data.request.handledAt && <p className="lede">{w.handled.replace("{d}", fmt(data.request.handledAt))}</p>}
          {data.pages.length === 0 ? (
            <p className="lede">{w.empty}</p>
          ) : (
            <div className="table-wrap">
              <table className="rank-table">
                <thead>
                  <tr>
                    <th scope="col">{w.page}</th>
                    <th scope="col">{w.updated}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.pages.map((p) => (
                    <tr key={p.slug}>
                      <td><Link to={`/wiki/${p.slug}`}>{(locale === "pl" ? p.title.pl : p.title.en) || p.slug}</Link></td>
                      <td>{fmt(p.updated)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <ApiState state={state} onRetry={reload} />
      )}
    </section>
  );
}
