import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "Įkeliama…",
    "waking": "API serveris bunda – tai gali užtrukti iki minutės. Bandoma automatiškai iš naujo…",
    "retry": "Bandyti dar kartą",
    "error": "Nepavyko įkelti duomenų. Bandykite vėliau.",
    "unconfigured": "Ši funkcija dar nesukonfigūruota.",
    "rateLimited": "Per daug užklausų. Šiek tiek palaukite ir bandykite dar kartą.",
    "forbidden": "Neturite leidimo to daryti.",
    "notFound": "Nerasta.",
    "save": "Išsaugoti",
    "saving": "Išsaugoma…",
    "saved": "Išsaugota.",
    "cancel": "Atšaukti",
    "delete": "Ištrinti",
    "edit": "Redaguoti",
    "add": "Pridėti",
    "back": "Atgal",
    "confirmDelete": "Ištrinti visam laikui? Šio veiksmo atšaukti negalima.",
    "skip": "Eiti į turinį",
    "language": "Kalba",
    "menu": "Meniu",
    "closed": "uždaryti"
  },
  "wikiAdmin": {
    "title": "Wiki iš žaidimo duomenų",
    "intro": "Puslapiai sukuriami automatiškai iš serverio failų (auto-*). Atnaujinant paprašoma papildinio paskelbti iš naujo – paprastai per minutę.",
    "refresh": "Atnaujinti wiki",
    "requested": "Atnaujinimas paprašytas.",
    "pending": "Papildinys dar nepriėmė užklausos.",
    "handled": "Paskutinė apdorota užklausa: {d}",
    "empty": "Iš žaidimo dar nesukurta jokių puslapių.",
    "page": "Puslapis",
    "updated": "Atnaujinta"
  },
  "nav": {
    "ranking": "Reitingas",
    "wiki": "Wiki",
    "changelog": "Pakeitimų žurnalas",
    "login": "Prisijungti",
    "logout": "Atsijungti",
    "account": "Paskyra",
    "searchPlaceholder": "Žaidėjo vardas",
    "searchLabel": "Ieškoti žaidėjo profilio",
    "searchBtn": "Ieškoti"
  },
  "profile": {
    "kicker": "ŽAIDĖJO PROFILIS",
    "missing": "Žaidėjas nerastas (jis turi bent kartą būti prisijungęs prie serverio).",
    "level": "Lygis",
    "cls": "Klasė",
    "rank": "Rangas",
    "guild": "Gildija",
    "playtime": "Žaidimo laikas",
    "status": "Būsena",
    "characters": "Veikėjai",
    "online": "prisijungęs",
    "offline": "neprisijungęs",
    "seoDesc": "Mythoris žaidėjo {name} profilis: lygis, klasė, gildija ir veikėjai.",
    "hours": "val."
  },
  "ranking": {
    "kicker": "LYDERIŲ LENTELĖ",
    "title": "Geriausi žaidėjai",
    "intro": "Lyderių lentelė atnaujinama kas kelias minutes pagal serverio duomenis.",
    "sortLevel": "Pagal lygį",
    "sortPlaytime": "Pagal žaidimo laiką",
    "player": "Žaidėjas",
    "level": "Lygis",
    "cls": "Klasė",
    "guild": "Gildija",
    "playtime": "Žaidimo laikas",
    "empty": "Lyderių lentelėje dar nėra žaidėjų.",
    "seoDesc": "Mythoris žaidėjų lyderių lentelė pagal lygį ir žaidimo laiką.",
    "seasonTitle": "Gildijų sezonas Nr. {n}",
    "seasonEnds": "Sezonas baigiasi",
    "seasonPoints": "Taškai",
    "seasonEmpty": "Gildijų sezonas dar nepradėtas – niekas nesurinko taškų."
  },
  "wiki": {
    "kicker": "WIKI",
    "title": "Mythoris Wiki",
    "intro": "Vadovai ir informacija apie Mythoris pasaulį: klasės, daiktai, mechanikos.",
    "searchPlaceholder": "Ieškoti wiki…",
    "all": "Visi",
    "empty": "Wiki puslapių dar nėra.",
    "noResults": "Nieko nerasta.",
    "updated": "Paskutinį kartą atnaujinta",
    "by": "autorius",
    "newPage": "Naujas puslapis",
    "editPage": "Redaguoti puslapį",
    "slug": "Puslapio adresas (slug: a-z, 0-9, -)",
    "category": "Kategorija",
    "titleLabel": "Pavadinimas",
    "bodyLabel": "Turinys (Markdown)",
    "preview": "Peržiūra",
    "editTab": "Redaguoti",
    "noTranslation": "Vertimo nėra – rodoma kita kalba.",
    "slugInvalid": "Adresą gali sudaryti tik a-z, 0-9 ir brūkšneliai (iki 60 simbolių).",
    "needTitle": "Įveskite pavadinimą bent viena kalba.",
    "seoDesc": "Vadovai ir žaidimo informacija Minecraft MMORPG serveriui Mythoris.",
    "uncategorized": "Kita",
    "allPages": "Visi wiki puslapiai"
  },
  "market": {
    "nav": "Turgus",
    "kicker": "TURGUS",
    "title": "Žaidėjų turgus",
    "intro": "Žaidėjų pasiūlymai iš serverio, atnaujinami kas kelias minutes. Daiktus pirkti ir parduoti galima tik žaidime (komanda /market).",
    "search": "Ieškoti daikto…",
    "category": "Kategorija",
    "allCategories": "Visos",
    "rarity": "Retumas",
    "allRarities": "Visi",
    "sortLabel": "Rikiuoti",
    "sortNewest": "Naujausi",
    "sortCheapest": "Pigiausi",
    "sortExpensive": "Brangiausi",
    "sortEnding": "Netrukus baigsis",
    "seller": "Pardavėjas",
    "price": "Kaina",
    "expires": "Galioja iki",
    "amount": "Kiekis",
    "results": "Pasiūlymų: {n}",
    "empty": "Nėra pasiūlymų, atitinkančių jūsų filtrus.",
    "seoDesc": "Mythoris žaidėjų turgus: naršykite pasiūlymus, ieškokite daiktų ir lyginkite kainas.",
    "prev": "Ankstesnis",
    "next": "Kitas",
    "page": "{p} puslapis iš {n}",
    "buyHint": "Pirkite žaidime: /market",
    "rarities": {
      "common": "Paprastas",
      "uncommon": "Neįprastas",
      "rare": "Retas",
      "epic": "Epinis",
      "legendary": "Legendinis",
      "mythic": "Mitinis",
      "godly": "Dieviškas",
      "superior": "Aukščiausias"
    },
    "inLessThanHour": "< 1 val.",
    "hoursLeft": "{n} val.",
    "daysLeft": "{n} d."
  },
  "weekly": {
    "title": "Savaitės reitingas",
    "intro": "Geriausi savaitės žaidėjai kiekvienoje kategorijoje. Prizai už aukščiausias vietas išdalijami pirmadienį vidurnaktį.",
    "current": "Ši savaitė",
    "last": "Praėjusi savaitė",
    "endsIn": "Baigiasi po",
    "days": "d.",
    "hours": "val.",
    "player": "Žaidėjas",
    "score": "Rezultatas",
    "empty": "Šią savaitę rezultatų dar nėra.",
    "seoTitle": "Savaitės reitingas",
    "seoDesc": "Savaitės reitingas – geriausi savaitės žaidėjai",
    "link": "Savaitės reitingas"
  },
  "dungeons": {
    "title": "Požemiai ir reidai",
    "intro": "Geriausi grupių laikai požemiuose ir reiduose. Reitingas atnaujinamas kas kelias minutes.",
    "player": "Žaidėjas",
    "time": "Laikas",
    "clears": "Įveikimai",
    "dungeon": "Požemis",
    "raid": "Reidas",
    "empty": "Dar niekas nebaigė požemių.",
    "seoTitle": "Geriausi požemių laikai",
    "seoDesc": "Požemiai – geriausi laikai",
    "link": "Požemiai ir reidai"
  },
  "stats": {
    "achievements": "Pasiekimai",
    "unlocked": "Įvykdyta: {n} iš {t}",
    "recent": "Neseniai gauti",
    "title": "Titulas",
    "discoveries": "Atradimai",
    "discoveriesFound": "Rasta {f} iš {t}",
    "museum": "Muziejus",
    "museumDone": "Paaukota {d} iš {t} egzempliorių",
    "fishing": "Žvejyba",
    "fishingSummary": "Pagauta: {c}, rūšys: {s} iš {t}",
    "fishingRecords": "Rekordai",
    "arena": "Arena",
    "arenaSummary": "Reitingas {r}, pergalės: {w}, pralaimėjimai: {l}",
    "novice": "Naujoko kelias",
    "noviceDone": "Įvykdyta {d} iš {t} tikslų",
    "professions": "Profesijos",
    "profLevel": "{n} lyg.",
    "mounts": "Raiteliai",
    "pets": "Augintiniai",
    "petLevel": "{n} lyg.",
    "activePet": "aktyvus",
    "activity": "Aktyvumas",
    "chartLevel": "Lygis",
    "chartPlaytime": "Žaidimo laikas (val.)",
    "chartMoney": "Pinigai",
    "chartKills": "Nužudymai",
    "noHistory": "Istorijos dar nėra – ji atsiranda po pirmos žaidimo dienos.",
    "range7": "7 dienos",
    "range30": "30 dienų",
    "range90": "90 dienų",
    "chartAria": "Diagrama: {metric}, nuo {from} iki {to}",
    "wikiAuto": "Auto",
    "wikiAutoNote": "Šis puslapis sukuriamas automatiškai iš serverio failų ir negali būti redaguojamas rankiniu būdu."
  },
  "changelog": {
    "kicker": "PAKEITIMŲ ŽURNALAS",
    "title": "Kas naujo Mythoris",
    "intro": "Serverio pakeitimai ir atnaujinimai.",
    "empty": "Įrašų dar nėra.",
    "newEntry": "Naujas įrašas",
    "editEntry": "Redaguoti įrašą",
    "version": "Versija",
    "date": "Data",
    "titleLabel": "Pavadinimas",
    "items": "Pakeitimai (po vieną eilutėje)",
    "seoDesc": "Minecraft MMORPG serverio Mythoris pakeitimų žurnalas.",
    "needItems": "Pridėkite pavadinimą arba bent vieną pakeitimą."
  },
  "account": {
    "kicker": "PASKYRA",
    "title": "Jūsų paskyra",
    "loginPrompt": "Prisijunkite per Discord, kad pamatytumėte susietą žaidėjo profilį arba redaguotumėte wiki (jei turite prieigą).",
    "loginBtn": "Prisijungti per Discord",
    "roleAdmin": "Administratorius",
    "roleEditor": "Wiki redaktorius",
    "roleUser": "Žaidėjas",
    "minecraft": "Minecraft paskyra",
    "notLinked": "Jūsų Discord paskyra dar nesusieta su Minecraft paskyra. Susiekite ją žaidime komanda /discord.",
    "access": "Wiki redagavimo prieiga",
    "accessIntro": "Šio sąrašo žmonės gali kurti ir redaguoti wiki puslapius.",
    "discordId": "Discord naudotojo ID",
    "displayName": "Rodomas vardas",
    "grant": "Suteikti prieigą",
    "revoke": "Atšaukti",
    "noEditors": "Dar niekas neturi prieigos.",
    "added": "pridėta",
    "authError": "Prisijungti nepavyko. Bandykite dar kartą.",
    "loggingIn": "Jungiamasi…",
    "manage": "Tvarkyti wiki ir pakeitimų žurnalą",
    "seoDesc": "Mythoris paskyros skydelis."
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "KĄ RASITE",
    "title": "Pasaulis, kuriame yra ką veikti",
    "lede": "Klasės, gamyba ir gildijų karai viename serveryje. Pradėkite nuo užduočių, o likusį atraskite patys.",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "Klasės ir įgūdžių medžiai",
        "text": "Pasirinkite klasę, tobulinkite veikėją ir turėkite kelis profilius vienoje paskyroje."
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "Daiktų identifikacijos",
        "text": "Tas pats kardas iškrenta su skirtingomis savybėmis. Medžiokite tobulus metimus ir kurkite savo saugyklą."
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "Profesijos",
        "text": "Kasyba, medkirtystė, ūkininkavimas ir žvejyba duoda ingredientų, iš kurių galite gaminti ekipuotę."
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "Gildijos ir teritorijos",
        "text": "Užimkite žemes savo gildijai, ginkite jas karuose ir uždirbkite pajamų gildijos bankui."
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "Tyrinėjimas ir padavimai",
        "text": "Atraskite vietas, rinkite įrašus savo padavimų knygoje ir sekite juos kompasu."
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "Pasaulio įvykiai",
        "text": "Vadai pasirodo pagal tvarkaraštį visam serveriui. Kuo daugiau žalos padarote, tuo geresnis atlygis."
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "Žaidimas",
    "discord": "Discord",
    "community": "Bendruomenė"
  },
  "hero": {
    "eyebrow": "☒ MINECRAFT MMORPG SERVERIS ☒",
    "tagline": "Mythoris – tai MMORPG serveris, kuriame kelsite veikėjo lygį, atliksite užduotis ir rinksite vis geresnę ekipuotę. Jokio spaudimo – žaiskite savo tempu ir mesti iššūkį stipriems vadams galite, kada panorėję.",
    "joinLabel": "SERVERIO IP",
    "copy": "KOPIJUOTI",
    "btnJoin": "Prisijunkite prie serverio",
    "btnExplore": "Žiūrėti žaidimą",
    "statMode": "ŽAIDIMO REŽIMAS",
    "statModeValue": "MMORPG",
    "statVersion": "MINECRAFT VERSIJA"
  },
  "gameplay": {
    "kicker": "ŽAIDIMAS",
    "title": "Kaip atrodo žaidimas Mythoris",
    "p1": "Atlikite užduotis, gaukite patirties ir tobulinkite veikėją. Rinkite vis geresnę ekipuotę tyrinėdami ir kovodami su vadais.",
    "p2": "Jei mėgstate rizikuoti, susipažinkite su plačia serverio azartinių žaidimų sistema."
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "Prisijunkite prie mūsų Discord",
    "lede": "Čia rasite naujausią serverio informaciją, skelbimus ir likusią Mythoris bendruomenę.",
    "btnJoin": "PRISIJUNGTI PRIE DISCORD"
  },
  "community": {
    "kicker": "BENDRUOMENĖ",
    "title": "Prisijunkite prie Mythoris",
    "lede": "Nukopijuokite serverio adresą ir prisijunkite prie Mythoris kartu su kitais žaidėjais.",
    "btnCopyIp": "KOPIJUOTI IP: MYTHORIS.EU",
    "miniPlaceholder": "NETRUKUS",
    "miniPlayers": "ŽAIDĖJŲ PRISIJUNGĘ",
    "miniGuilds": "AKTYVIŲ GILDIJŲ",
    "miniOnline": "SERVERIS VEIKIA",
    "miniOnlineYes": "PRISIJUNGĘ"
  },
  "rules": {
    "kicker": "TAISYKLĖS",
    "title": "Mythoris.eu TAISYKLĖS",
    "intro": "Paskutinis pakeitimas: 2026.10.27",
    "sections": [
      {
        "heading": "§1. Bendrosios nuostatos",
        "items": [
          "Prisijungimas prie serverio reiškia sutikimą su toliau pateiktomis taisyklėmis ir įsipareigojimą jų laikytis.",
          "Taisyklių nežinojimas ar nesuvokimas, kad jos egzistuoja, neatleidžia nuo atsakomybės už jų pažeidimą.",
          "Administracija turi teisę bausti ir situacijose, kurių taisyklės neapima, jei veiksmai kenkia serveriui, jo reputacijai ar bendruomenei.",
          "Taisyklės gali būti keičiamos be išankstinio įspėjimo.",
          "Taisyklės yra serverio nuosavybė, jas kopijuoti draudžiama."
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "Draudžiamas šlamštas/užtvindymas.",
          "Draudžiama apsimesti kitais žaidėjais ar administracija.",
          "Draudžiama dalytis kitų asmenine informacija.",
          "Draudžiama per daug įžeidinėti, priekabiauti ar vartoti netinkamą kalbą, net naudojant jaustukus ir vulgarios reikšmės žodžius.",
          "Naudotojo vardas ir profilio nuotrauka turi būti tinkami.",
          "Draudžiamos rasizmo/vulgarumo/erotikos/religijos/politikos temos.",
          "Draudžiama siųsti failus ir nuorodas su rasizmo/vulgarumo/erotikos/religijos/pornografijos temomis.",
          "Draudžiama prekiauti realiame gyvenime.",
          "Draudžiama reklamuoti.",
          "Draudžiama minėti (ping) administraciją.",
          "Draudžiama cituoti taisykles pažeidžiančius pranešimus.",
          "Draudžiama transliuoti neetišką turinį ar medžiagą, atskleidžiančią kito asmeninę informaciją."
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "Draudžiama sukčiauti / naudoti modifikacijas ar skriptus, kurie palengvina žaidimą ir suteikia pranašumą prieš kitus žaidėjus (taip pat juos turėti) bei bendradarbiauti su juos naudojančiais. Jei nesate tikri, ar modifikacija/skriptas leidžiamas, paklauskite kitų žaidėjų arba sukurkite pagalbos bilietą.",
          "Draudžiamos kelios paskyros.",
          "Draudžiama reklamuoti.",
          "Draudžiama apsimesti kitais žaidėjais ar administracija.",
          "Draudžiama išnaudoti serverio/žaidimo klaidas. Apie visas tokias klaidas turi būti pranešta administracijai; nepranešimas laikomas išnaudojimu.",
          "Draudžiami netinkami vardai/išvaizdos/priedai.",
          "Draudžiama siųsti vulgarius, įžeidžiančius, neigiamo tono ar kitus naudotojus galinčius įžeisti pranešimus.",
          "Draudžiamos nuorodos, nesusijusios su Mythoris.eu .",
          "Draudžiama dalytis kitų asmenine informacija.",
          "Draudžiamas per didelis šlamštas/užtvindymas ir didžiųjų raidžių naudojimas.",
          "Draudžiama siųsti pranešimus naudojant skriptus/Tiny Task ir pan."
        ]
      },
      {
        "heading": "§4. Bausmės",
        "lead": "Bausmes skiria administracija atsižvelgdama į padarytos žalos mastą ir bendradarbiavimą su administracija, jos parenkamos iš šių variantų:",
        "items": [
          "Nutildymas: 60 s/5 min/10 min/1 val./1 d./7 d.;",
          "Laikinas draudimas: 3 d./7 d./14 d./30 d.;",
          "Nuolatinis draudimas;",
          "Kita bausmė, jei aukščiau nurodytos netinka."
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "IŠTEKLIŲ PAKETAI",
    "title": "Mythoris išteklių paketai",
    "intro": "Oficialūs serverio išteklių paketai. Paprastai nieko atsisiųsti nereikia – serveris paketą išsiunčia automatiškai prisijungus. Failus galite atsisiųsti ir rankiniu būdu.",
    "loading": "Įkeliama…",
    "empty": "Paketų nėra.",
    "error": "Nepavyko įkelti paketų sąrašo.",
    "download": "ATSISIŲSTI",
    "copyUrl": "KOPIJUOTI NUORODĄ",
    "apiLabel": "API papildiniams ir paleidėjams",
    "version": "Versija"
  },
  "footer": {
    "copyright": "MYTHORIS NĖRA SUSIJĘS SU MOJANG STUDIOS AR MICROSOFT.",
    "rules": "TAISYKLĖS",
    "packs": "IŠTEKLIŲ PAKETAI"
  },
  "toast": "SERVERIO IP NUKOPIJUOTAS",
  "discord": {
    "msg": "Nukreipiame į Discord serverį…",
    "btn": "ATIDARYTI DISCORD RANKINIU BŪDU",
    "fallbackText": "Neveikia? Grįžkite į"
  },
  "shop": {
    "eyebrow": "☒ MYTHORIS PARDUOTUVĖ ☒",
    "title": "Parduotuvė kuriama",
    "msg": "Dirbame prie Mythoris parduotuvės. Užsukite netrukus – kol kas peržiūrėkite pagrindinį puslapį arba prisijunkite prie Discord.",
    "btnHome": "PRADŽIA",
    "btnDiscord": "DISCORD"
  }
};
