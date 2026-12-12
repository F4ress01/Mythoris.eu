// Sprawdza tlumaczenia strony: te same klucze, te same {placeholdery}, brak pustych tekstow wzgledem polskiego (ui) i HOME.
// Typy w TS pilnuja kluczy tylko "w jedna strone", a placeholdery wcale - ten skrypt dopina reszte. Uruchom: npm run check:i18n
import { build } from "esbuild";
import { pathToFileURL } from "node:url";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "i18n-"));
const out = join(dir, "bundle.mjs");
await build({ entryPoints: ["scripts/i18n-entry.ts"], bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "silent" });
const { ui, HOME, LOCALE_CODES } = await import(pathToFileURL(out).href);
rmSync(dir, { recursive: true, force: true });

const flatten = (v, prefix = "", acc = {}) => {
  if (typeof v === "string") acc[prefix] = v;
  else if (Array.isArray(v)) v.forEach((x, i) => flatten(x, `${prefix}[${i}]`, acc));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) flatten(x, prefix ? `${prefix}.${k}` : k, acc);
  return acc;
};
const holes = (s) => (s.match(/\{[a-zA-Z0-9_]+\}/g) || []).sort().join(",");

const errors = [];
for (const [name, table] of [["ui", ui], ["HOME", HOME]]) {
  const base = flatten(table.pl);
  for (const code of LOCALE_CODES) {
    if (code === "pl") continue;
    const cur = flatten(table[code]);
    for (const [key, text] of Object.entries(base)) {
      if (!(key in cur)) { errors.push(`${name}/${code}: brak klucza ${key}`); continue; }
      if (cur[key].trim() === "" && text.trim() !== "") errors.push(`${name}/${code}: pusty tekst ${key}`);
      if (holes(cur[key]) !== holes(text)) errors.push(`${name}/${code}: inne placeholdery w ${key} (jest "${holes(cur[key])}", ma byc "${holes(text)}")`);
    }
    for (const key of Object.keys(cur)) if (!(key in base)) errors.push(`${name}/${code}: nadmiarowy klucz ${key}`);
  }
}
if (errors.length) {
  console.error(errors.slice(0, 60).join("\n") + (errors.length > 60 ? `\n… i ${errors.length - 60} wiecej` : ""));
  console.error(`\nBledow: ${errors.length}`);
  process.exit(1);
}
console.log(`i18n OK: ${LOCALE_CODES.length} jezykow, ${Object.keys(flatten(ui.pl)).length} kluczy ui, ${Object.keys(flatten(HOME.pl)).length} kluczy home.`);
