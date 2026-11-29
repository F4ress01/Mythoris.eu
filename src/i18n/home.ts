import type { LocaleCode } from "./locales";

/** Teksty nowych elementow strony glownej: karta przedmiotu w hero i sekcja "Co znajdziesz na serwerze". */
export interface HomeText {
  card: {
    caption: string; name: string; rarity: string; type: string;
    stats: { label: string; value: string; pct: number }[];
    req: string; quality: string; foot: string;
  };
  features: {
    kicker: string; title: string; lede: string;
    items: { icon: string; tone: "amber" | "violet" | "green" | "red"; title: string; text: string }[];
  };
}

const pl: HomeText = {
  card: {
    caption: "Każdy przedmiot jest inny",
    name: "Ostrze Popielnego Strażnika",
    rarity: "Legendarny",
    type: "Miecz jednoręczny",
    stats: [
      { label: "Obrażenia", value: "142–168", pct: 87 },
      { label: "Szansa na krytyk", value: "+6%", pct: 92 },
      { label: "Szybkość ataku", value: "+11%", pct: 64 },
    ],
    req: "Wymaga: Wojownik, poz. 35",
    quality: "Jakość identyfikacji",
    foot: "Rzadki przedmiot z bossa. Twoja sztuka może mieć lepsze lub gorsze statystyki.",
  },
  features: {
    kicker: "CO ZNAJDZIESZ NA SERWERZE",
    title: "Świat, w którym jest co robić",
    lede: "Klasy, rzemiosło i wojny gildii na jednym serwerze. Zacznij od questów, a resztę odkryjesz sam.",
    items: [
      { icon: "⚔", tone: "red", title: "Klasy i drzewka umiejętności", text: "Wybierz klasę, rozwijaj postać i kilka profili na jednym koncie." },
      { icon: "◈", tone: "violet", title: "Identyfikacje przedmiotów", text: "Ten sam miecz wypada z różnymi statystykami. Polując na idealne sztuki, zbierasz własny skarbiec." },
      { icon: "⛏", tone: "amber", title: "Profesje", text: "Górnictwo, drwal, farma i rybołówstwo dają składniki, a z nich wytworzysz własny ekwipunek." },
      { icon: "⚑", tone: "green", title: "Gildie i terytoria", text: "Zajmij teren dla gildii, utrzymaj go w wojnie i zbieraj dochód do banku." },
      { icon: "✦", tone: "violet", title: "Eksploracja i lore", text: "Odkrywaj miejsca, zbieraj wpisy do księgi wiedzy i śledź je kompasem." },
      { icon: "☄", tone: "red", title: "Wydarzenia świata", text: "Cyklicznie pojawiają się bossy dla całego serwera. Im więcej obrażeń, tym lepsza nagroda." },
    ],
  },
};

const en: HomeText = {
  card: {
    caption: "Every item is different",
    name: "Ashen Warden's Blade",
    rarity: "Legendary",
    type: "One-handed sword",
    stats: [
      { label: "Damage", value: "142–168", pct: 87 },
      { label: "Crit chance", value: "+6%", pct: 92 },
      { label: "Attack speed", value: "+11%", pct: 64 },
    ],
    req: "Requires: Warrior, lv. 35",
    quality: "Identification quality",
    foot: "A rare boss drop. Your copy can roll better or worse stats.",
  },
  features: {
    kicker: "WHAT YOU WILL FIND",
    title: "A world with plenty to do",
    lede: "Classes, crafting and guild wars on one server. Start with quests and discover the rest yourself.",
    items: [
      { icon: "⚔", tone: "red", title: "Classes and skill trees", text: "Pick a class, grow your character and keep several profiles on one account." },
      { icon: "◈", tone: "violet", title: "Item identifications", text: "The same sword drops with different stats. Hunt for perfect rolls and build your own vault." },
      { icon: "⛏", tone: "amber", title: "Professions", text: "Mining, woodcutting, farming and fishing yield ingredients you can craft into gear." },
      { icon: "⚑", tone: "green", title: "Guilds and territories", text: "Claim land for your guild, hold it in wars and earn income for the guild bank." },
      { icon: "✦", tone: "violet", title: "Exploration and lore", text: "Discover places, collect entries in your lore book and track them with a compass." },
      { icon: "☄", tone: "red", title: "World events", text: "Bosses appear on a schedule for the whole server. The more damage you deal, the better the reward." },
    ],
  },
};

const de: HomeText = {
  card: {
    caption: "Jeder Gegenstand ist anders",
    name: "Klinge des Aschenwächters",
    rarity: "Legendär",
    type: "Einhandschwert",
    stats: [
      { label: "Schaden", value: "142–168", pct: 87 },
      { label: "Krit-Chance", value: "+6%", pct: 92 },
      { label: "Angriffstempo", value: "+11%", pct: 64 },
    ],
    req: "Benötigt: Krieger, Stufe 35",
    quality: "Identifikationsqualität",
    foot: "Ein seltener Boss-Drop. Dein Exemplar kann bessere oder schlechtere Werte haben.",
  },
  features: {
    kicker: "WAS DICH ERWARTET",
    title: "Eine Welt mit viel zu tun",
    lede: "Klassen, Handwerk und Gildenkriege auf einem Server. Starte mit Quests und entdecke den Rest selbst.",
    items: [
      { icon: "⚔", tone: "red", title: "Klassen und Skillbäume", text: "Wähle eine Klasse, entwickle deinen Charakter und nutze mehrere Profile pro Account." },
      { icon: "◈", tone: "violet", title: "Item-Identifikationen", text: "Dasselbe Schwert fällt mit unterschiedlichen Werten. Jage perfekte Exemplare und baue deine Sammlung auf." },
      { icon: "⛏", tone: "amber", title: "Berufe", text: "Bergbau, Holzfällen, Farmen und Angeln liefern Zutaten, aus denen du Ausrüstung herstellst." },
      { icon: "⚑", tone: "green", title: "Gilden und Gebiete", text: "Erobere Land für deine Gilde, halte es in Kriegen und fülle die Gildenbank." },
      { icon: "✦", tone: "violet", title: "Erkundung und Lore", text: "Entdecke Orte, sammle Einträge im Wissensbuch und folge ihnen mit dem Kompass." },
      { icon: "☄", tone: "red", title: "Weltereignisse", text: "Bosse erscheinen regelmäßig für den ganzen Server. Je mehr Schaden, desto besser die Belohnung." },
    ],
  },
};

const cs: HomeText = {
  card: {
    caption: "Každý předmět je jiný",
    name: "Čepel popelového strážce",
    rarity: "Legendární",
    type: "Jednoruční meč",
    stats: [
      { label: "Poškození", value: "142–168", pct: 87 },
      { label: "Šance na krit", value: "+6%", pct: 92 },
      { label: "Rychlost útoku", value: "+11%", pct: 64 },
    ],
    req: "Vyžaduje: Válečník, úr. 35",
    quality: "Kvalita identifikace",
    foot: "Vzácná kořist z bosse. Tvůj kus může mít lepší i horší hodnoty.",
  },
  features: {
    kicker: "CO NA SERVERU NAJDEŠ",
    title: "Svět, ve kterém je co dělat",
    lede: "Povolání, řemesla a války gild na jednom serveru. Začni questy a zbytek objev sám.",
    items: [
      { icon: "⚔", tone: "red", title: "Povolání a stromy dovedností", text: "Vyber si povolání, rozvíjej postavu a měj na účtu víc profilů." },
      { icon: "◈", tone: "violet", title: "Identifikace předmětů", text: "Stejný meč padá s jinými hodnotami. Lov dokonalé kusy a skládej vlastní sbírku." },
      { icon: "⛏", tone: "amber", title: "Profese", text: "Těžba, dřevorubectví, farmaření a rybaření dávají suroviny, ze kterých vyrobíš vybavení." },
      { icon: "⚑", tone: "green", title: "Gildy a území", text: "Zabírej půdu pro gildu, braň ji ve válkách a plň gildovní banku." },
      { icon: "✦", tone: "violet", title: "Průzkum a příběh", text: "Objevuj místa, sbírej záznamy do knihy vědění a sleduj je kompasem." },
      { icon: "☄", tone: "red", title: "Světové události", text: "Bossové se objevují pravidelně pro celý server. Čím víc poškození, tím lepší odměna." },
    ],
  },
};

const uk: HomeText = {
  card: {
    caption: "Кожен предмет унікальний",
    name: "Клинок Попелястого Вартового",
    rarity: "Легендарний",
    type: "Одноручний меч",
    stats: [
      { label: "Шкода", value: "142–168", pct: 87 },
      { label: "Шанс криту", value: "+6%", pct: 92 },
      { label: "Швидкість атаки", value: "+11%", pct: 64 },
    ],
    req: "Потрібно: Воїн, рів. 35",
    quality: "Якість ідентифікації",
    foot: "Рідкісна здобич з боса. Твій екземпляр може мати кращі чи гірші показники.",
  },
  features: {
    kicker: "ЩО ТИ ЗНАЙДЕШ",
    title: "Світ, у якому є чим зайнятися",
    lede: "Класи, ремесла та війни гільдій на одному сервері. Почни з квестів, а решту відкрий сам.",
    items: [
      { icon: "⚔", tone: "red", title: "Класи та дерева умінь", text: "Обери клас, розвивай персонажа та май кілька профілів на одному акаунті." },
      { icon: "◈", tone: "violet", title: "Ідентифікації предметів", text: "Той самий меч випадає з різними показниками. Полюй на ідеальні екземпляри й збирай власну колекцію." },
      { icon: "⛏", tone: "amber", title: "Професії", text: "Шахтарство, лісоруб, ферма й риболовля дають складники, з яких ти виготовиш спорядження." },
      { icon: "⚑", tone: "green", title: "Гільдії та території", text: "Захопи землю для гільдії, утримай її у війнах і поповнюй банк гільдії." },
      { icon: "✦", tone: "violet", title: "Дослідження та лор", text: "Відкривай місця, збирай записи в книгу знань і стеж за ними компасом." },
      { icon: "☄", tone: "red", title: "Світові події", text: "Боси з'являються за розкладом для всього сервера. Чим більше шкоди, тим краща нагорода." },
    ],
  },
};

export const HOME: Record<LocaleCode, HomeText> = { pl, en, de, cs, uk };
