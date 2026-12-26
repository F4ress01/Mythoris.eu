import type { LocaleCode } from "./locales";

// Teksty nowych funkcji (topki, licytacje) - na razie tylko polski i angielski, pozostale jezyki wpadaja na angielski.
// TODO: tlumaczenia pozostalych jezykow, potem przeniesc te klucze do ui.ts (i check:i18n zacznie je pilnowac).
const pl = {
  topki: {
    title: "Topki serwera", intro: "Najlepsi gracze w każdej kategorii: zabójstwa, czas gry, dystans, ryby, dungeony, wieża i inne. Odświeża się co kilka minut.",
    player: "Gracz", result: "Wynik", empty: "Brak danych w tej kategorii.", seoTitle: "Topki serwera Mythoris", seoDesc: "Topki: zabójstwa graczy, śmierci, czas gry, dystans, ryby, dungeony, wieża", link: "Topki serwera",
  },
  auctions: {
    type: "Typ", all: "Wszystko", fixed: "Stała cena", auction: "Licytacje", bid: "Obecna oferta", noBids: "Brak ofert, start {price}", leader: "Prowadzi", auctionBadge: "Licytacja",
  },
};
const en: typeof pl = {
  topki: {
    title: "Server leaderboards", intro: "The best players in every category: kills, playtime, distance, fish, dungeons, the tower and more. Refreshes every few minutes.",
    player: "Player", result: "Result", empty: "No data in this category.", seoTitle: "Mythoris leaderboards", seoDesc: "Leaderboards: player kills, deaths, playtime, distance, fish, dungeons, tower", link: "Server leaderboards",
  },
  auctions: {
    type: "Type", all: "All", fixed: "Fixed price", auction: "Auctions", bid: "Current bid", noBids: "No bids, starts at {price}", leader: "Leading", auctionBadge: "Auction",
  },
};

export type Pending = typeof pl;
export function pending(locale: LocaleCode): Pending {
  return locale === "pl" ? pl : en;
}
