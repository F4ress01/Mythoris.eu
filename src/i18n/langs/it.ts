import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "Caricamento…",
    "waking": "Il server API si sta risvegliando - può richiedere fino a un minuto. Riprovo automaticamente…",
    "retry": "Riprova",
    "error": "Impossibile caricare i dati. Riprova più tardi.",
    "unconfigured": "Questa funzione non è ancora configurata.",
    "rateLimited": "Troppe richieste. Attendi un momento e riprova.",
    "forbidden": "Non hai il permesso di eseguire questa azione.",
    "notFound": "Non trovato.",
    "save": "Salva",
    "saving": "Salvataggio…",
    "saved": "Salvato.",
    "cancel": "Annulla",
    "delete": "Elimina",
    "edit": "Modifica",
    "add": "Aggiungi",
    "back": "Indietro",
    "confirmDelete": "Eliminare definitivamente? L'operazione non può essere annullata.",
    "skip": "Vai al contenuto",
    "language": "Lingua",
    "menu": "Menu",
    "closed": "chiudi"
  },
  "wikiAdmin": {
    "title": "Wiki dai dati di gioco",
    "intro": "Pagine generate automaticamente dai file del server (auto-*). L'aggiornamento chiede al plugin di pubblicare di nuovo - di solito entro un minuto.",
    "refresh": "Aggiorna wiki",
    "requested": "Aggiornamento richiesto.",
    "pending": "Il plugin non ha ancora preso in carico la richiesta.",
    "handled": "Ultima richiesta gestita: {d}",
    "empty": "Nessuna pagina generata dal gioco finora.",
    "page": "Pagina",
    "updated": "Aggiornato"
  },
  "nav": {
    "ranking": "Classifica",
    "wiki": "Wiki",
    "changelog": "Novità",
    "login": "Accedi",
    "logout": "Esci",
    "account": "Account",
    "searchPlaceholder": "Nome del giocatore",
    "searchLabel": "Cerca il profilo di un giocatore",
    "searchBtn": "Cerca"
  },
  "profile": {
    "kicker": "PROFILO GIOCATORE",
    "missing": "Giocatore non trovato (deve essere entrato nel server almeno una volta).",
    "level": "Livello",
    "cls": "Classe",
    "rank": "Grado",
    "guild": "Gilda",
    "playtime": "Tempo di gioco",
    "status": "Stato",
    "characters": "Personaggi",
    "online": "online",
    "offline": "offline",
    "seoDesc": "Profilo di {name} su Mythoris: livello, classe, gilda e personaggi.",
    "hours": "h"
  },
  "ranking": {
    "kicker": "CLASSIFICA",
    "title": "Migliori giocatori",
    "intro": "La classifica si aggiorna ogni pochi minuti con i dati del server.",
    "sortLevel": "Per livello",
    "sortPlaytime": "Per tempo di gioco",
    "player": "Giocatore",
    "level": "Livello",
    "cls": "Classe",
    "guild": "Gilda",
    "playtime": "Tempo di gioco",
    "empty": "Ancora nessun giocatore in classifica.",
    "seoDesc": "Classifica dei giocatori di Mythoris per livello e tempo di gioco.",
    "seasonTitle": "Stagione delle gilde n. {n}",
    "seasonEnds": "La stagione termina",
    "seasonPoints": "Punti",
    "seasonEmpty": "La stagione delle gilde non è ancora iniziata - nessuno ha segnato punti."
  },
  "wiki": {
    "kicker": "WIKI",
    "title": "Wiki di Mythoris",
    "intro": "Guide e informazioni sul mondo di Mythoris: classi, oggetti, meccaniche.",
    "searchPlaceholder": "Cerca nella wiki…",
    "all": "Tutte",
    "empty": "Ancora nessuna pagina wiki.",
    "noResults": "Nessun risultato.",
    "updated": "Ultimo aggiornamento",
    "by": "di",
    "newPage": "Nuova pagina",
    "editPage": "Modifica pagina",
    "slug": "Indirizzo della pagina (slug: a-z, 0-9, -)",
    "category": "Categoria",
    "titleLabel": "Titolo",
    "bodyLabel": "Contenuto (Markdown)",
    "preview": "Anteprima",
    "editTab": "Modifica",
    "noTranslation": "Nessuna traduzione - viene mostrata un'altra lingua.",
    "slugInvalid": "L'indirizzo può contenere solo a-z, 0-9 e trattini (massimo 60 caratteri).",
    "needTitle": "Inserisci un titolo in almeno una lingua.",
    "seoDesc": "Guide e informazioni di gioco per il server Minecraft MMORPG Mythoris.",
    "uncategorized": "Altro",
    "allPages": "Tutte le pagine della wiki"
  },
  "market": {
    "nav": "Mercato",
    "kicker": "MERCATO",
    "title": "Mercato dei giocatori",
    "intro": "Offerte dei giocatori dal server, aggiornate ogni pochi minuti. Puoi acquistare e mettere in vendita oggetti solo in gioco (comando /market).",
    "search": "Cerca un oggetto…",
    "category": "Categoria",
    "allCategories": "Tutte",
    "rarity": "Rarità",
    "allRarities": "Tutte",
    "sortLabel": "Ordina",
    "sortNewest": "Più recenti",
    "sortCheapest": "Più economici",
    "sortExpensive": "Più costosi",
    "sortEnding": "In scadenza",
    "seller": "Venditore",
    "price": "Prezzo",
    "expires": "Scade",
    "amount": "Quantità",
    "results": "Offerte: {n}",
    "empty": "Nessuna offerta corrisponde ai filtri.",
    "seoDesc": "Mercato dei giocatori di Mythoris: sfoglia le offerte, cerca oggetti e confronta i prezzi.",
    "prev": "Precedente",
    "next": "Successivo",
    "page": "Pagina {p} di {n}",
    "buyHint": "Acquista in gioco: /market",
    "rarities": {
      "common": "Comune",
      "uncommon": "Non comune",
      "rare": "Raro",
      "epic": "Epico",
      "legendary": "Leggendario",
      "mythic": "Mitico",
      "godly": "Divino",
      "superior": "Superiore"
    },
    "inLessThanHour": "< 1 h",
    "hoursLeft": "{n} h",
    "daysLeft": "{n} g"
  },
  "weekly": {
    "title": "Classifica settimanale",
    "intro": "I migliori giocatori della settimana in ogni categoria. I premi per i primi posti vengono assegnati il lunedì a mezzanotte.",
    "current": "Questa settimana",
    "last": "Settimana scorsa",
    "endsIn": "Termina tra",
    "days": "g",
    "hours": "h",
    "player": "Giocatore",
    "score": "Punteggio",
    "empty": "Ancora nessun risultato questa settimana.",
    "seoTitle": "Classifica settimanale",
    "seoDesc": "Classifica settimanale - i migliori giocatori della settimana",
    "link": "Classifica settimanale"
  },
  "dungeons": {
    "title": "Dungeon e raid",
    "intro": "I migliori tempi dei gruppi nei dungeon e nei raid. La classifica si aggiorna ogni pochi minuti.",
    "player": "Giocatore",
    "time": "Tempo",
    "clears": "Completamenti",
    "dungeon": "Dungeon",
    "raid": "Raid",
    "empty": "Ancora nessun dungeon completato.",
    "seoTitle": "Migliori tempi nei dungeon",
    "seoDesc": "Dungeon - migliori tempi",
    "link": "Dungeon e raid"
  },
  "stats": {
    "achievements": "Obiettivi",
    "unlocked": "Completati: {n} su {t}",
    "recent": "Ottenuti di recente",
    "title": "Titolo",
    "discoveries": "Scoperte",
    "discoveriesFound": "{f} su {t} trovate",
    "museum": "Museo",
    "museumDone": "Donati {d} esemplari su {t}",
    "fishing": "Pesca",
    "fishingSummary": "Pescati: {c}, specie: {s} su {t}",
    "fishingRecords": "Record",
    "arena": "Arena",
    "arenaSummary": "Punteggio {r}, vittorie: {w}, sconfitte: {l}",
    "novice": "Strada del Novizio",
    "noviceDone": "Completati {d} obiettivi su {t}",
    "professions": "Professioni",
    "profLevel": "liv. {n}",
    "mounts": "Cavalcature",
    "pets": "Animali",
    "petLevel": "liv. {n}",
    "activePet": "attivo",
    "activity": "Attività",
    "chartLevel": "Livello",
    "chartPlaytime": "Tempo di gioco (h)",
    "chartMoney": "Denaro",
    "chartKills": "Uccisioni",
    "noHistory": "Ancora nessuna cronologia - appare dopo il primo giorno di gioco.",
    "range7": "7 giorni",
    "range30": "30 giorni",
    "range90": "90 giorni",
    "chartAria": "Grafico: {metric}, da {from} a {to}",
    "wikiAuto": "Auto",
    "wikiAutoNote": "Questa pagina è generata automaticamente dai file del server e non può essere modificata a mano."
  },
  "changelog": {
    "kicker": "NOVITÀ",
    "title": "Cosa c'è di nuovo su Mythoris",
    "intro": "Modifiche e aggiornamenti del server.",
    "empty": "Ancora nessuna voce.",
    "newEntry": "Nuova voce",
    "editEntry": "Modifica voce",
    "version": "Versione",
    "date": "Data",
    "titleLabel": "Titolo",
    "items": "Modifiche (una per riga)",
    "seoDesc": "Novità del server Minecraft MMORPG Mythoris.",
    "needItems": "Aggiungi un titolo o almeno una modifica."
  },
  "account": {
    "kicker": "ACCOUNT",
    "title": "Il tuo account",
    "loginPrompt": "Accedi con Discord per vedere il tuo profilo giocatore collegato o modificare la wiki (se hai accesso).",
    "loginBtn": "Accedi con Discord",
    "roleAdmin": "Amministratore",
    "roleEditor": "Editor della wiki",
    "roleUser": "Giocatore",
    "minecraft": "Account Minecraft",
    "notLinked": "Il tuo account Discord non è ancora collegato a un account Minecraft. Collegalo in gioco con /discord.",
    "access": "Accesso alla modifica della wiki",
    "accessIntro": "Le persone in questo elenco possono creare e modificare pagine della wiki.",
    "discordId": "ID utente Discord",
    "displayName": "Nome visualizzato",
    "grant": "Concedi accesso",
    "revoke": "Revoca",
    "noEditors": "Nessuno ha ancora accesso.",
    "added": "aggiunto",
    "authError": "Accesso non riuscito. Riprova.",
    "loggingIn": "Accesso in corso…",
    "manage": "Gestisci wiki e novità",
    "seoDesc": "Pannello account di Mythoris."
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "COSA TROVERAI SUL SERVER",
    "title": "Un mondo pieno di cose da fare",
    "lede": "Classi, artigianato e guerre tra gilde su un unico server. Inizia con le missioni e scopri il resto da solo.",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "Classi e alberi delle abilità",
        "text": "Scegli una classe, fai crescere il tuo personaggio e tieni più profili su un unico account."
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "Identificazioni degli oggetti",
        "text": "La stessa spada cade con statistiche diverse. Dai la caccia agli esemplari perfetti e costruisci il tuo caveau."
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "Professioni",
        "text": "Minatore, boscaiolo, agricoltore e pescatore forniscono ingredienti con cui creare equipaggiamento."
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "Gilde e territori",
        "text": "Rivendica terre per la tua gilda, difendile in guerra e guadagna entrate per la banca della gilda."
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "Esplorazione e lore",
        "text": "Scopri luoghi, raccogli voci nel libro del sapere e seguile con la bussola."
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "Eventi mondiali",
        "text": "I boss compaiono a orari prestabiliti per tutto il server. Più danni infliggi, migliore è la ricompensa."
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "Gameplay",
    "discord": "Discord",
    "community": "Community"
  },
  "hero": {
    "eyebrow": "☒ SERVER MINECRAFT MMORPG ☒",
    "tagline": "Mythoris è un server MMORPG dove fai salire di livello il tuo personaggio, completi missioni e ottieni equipaggiamento sempre migliore. Nessuna pressione: gioca al tuo ritmo e affronta boss temibili quando ne hai voglia.",
    "joinLabel": "IP DEL SERVER",
    "copy": "COPIA",
    "btnJoin": "Entra nel server",
    "btnExplore": "Scopri il gameplay",
    "statMode": "MODALITÀ DI GIOCO",
    "statModeValue": "MMORPG",
    "statVersion": "VERSIONE DI MINECRAFT"
  },
  "gameplay": {
    "kicker": "GAMEPLAY",
    "title": "Come si gioca su Mythoris",
    "p1": "Completa missioni, guadagna esperienza e fai crescere il tuo personaggio. Ottieni equipaggiamento sempre migliore esplorando e combattendo i boss.",
    "p2": "Se ti piace rischiare, dai un'occhiata al vasto sistema di gioco d'azzardo del server."
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "Unisciti al nostro Discord",
    "lede": "Lì troverai le ultime informazioni sul server, gli annunci e il resto della community di Mythoris.",
    "btnJoin": "UNISCITI SU DISCORD"
  },
  "community": {
    "kicker": "COMMUNITY",
    "title": "Unisciti a Mythoris",
    "lede": "Copia l'indirizzo del server ed entra su Mythoris insieme agli altri giocatori.",
    "btnCopyIp": "COPIA L'IP: MYTHORIS.EU",
    "miniPlaceholder": "PRESTO DISPONIBILE",
    "miniPlayers": "GIOCATORI ONLINE",
    "miniGuilds": "GILDE ATTIVE",
    "miniOnline": "SERVER ONLINE",
    "miniOnlineYes": "ONLINE"
  },
  "rules": {
    "kicker": "REGOLE",
    "title": "REGOLE di Mythoris.eu",
    "intro": "Ultima modifica: 27.10.2026",
    "sections": [
      {
        "heading": "§1. Disposizioni generali",
        "items": [
          "Entrando nel server accetti le regole seguenti e ti impegni a rispettarle.",
          "Non conoscere le regole o ignorarne l'esistenza non esonera dalla responsabilità per la loro violazione.",
          "L'amministrazione ha il diritto di punire anche nelle situazioni non previste dalle regole, se le azioni danneggiano il server, la sua reputazione o la community.",
          "Le regole possono essere modificate senza preavviso.",
          "Le regole sono di proprietà del server e copiarle è vietato."
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "Vietato spammare/floodare.",
          "Vietato fingersi altri giocatori o l'amministrazione.",
          "Vietato condividere dati personali di altre persone.",
          "Vietato insultare eccessivamente, molestare o usare linguaggio inappropriato, anche tramite emoji e parole con connotazione volgare.",
          "Il nome utente e l'immagine del profilo devono essere appropriati.",
          "Vietati argomenti razzisti/volgari/erotici/religiosi/politici.",
          "Vietato inviare file e link con contenuti razzisti/volgari/erotici/religiosi/pornografici.",
          "Vietato il commercio nella vita reale (IRL).",
          "Vietato fare pubblicità.",
          "Vietato menzionare l'amministrazione.",
          "Vietato citare messaggi che violano le regole.",
          "Vietato trasmettere contenuti non etici o materiali che rivelano dati personali di altre persone."
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "Vietato barare/usare mod o script che facilitano il gioco e danno un vantaggio sugli altri giocatori (compreso il possederli) e collaborare con chi li usa. Se non sei sicuro che una mod/script sia consentita, chiedi agli altri giocatori o apri un ticket di supporto.",
          "Vietati gli account multipli.",
          "Vietato fare pubblicità.",
          "Vietato fingersi altri giocatori o l'amministrazione.",
          "È vietato sfruttare errori del server/gioco. Tutti questi errori vanno segnalati all'amministrazione; non segnalarli è considerato sfruttamento.",
          "Vietati nomi utente/skin/accessori inappropriati.",
          "È vietato inviare messaggi volgari, offensivi, dal tono negativo o che possano offendere altri utenti.",
          "Vietati link non correlati a Mythoris.eu .",
          "Vietato condividere dati personali di altre persone.",
          "Vietato lo spam/flood eccessivo e l'uso del maiuscolo continuo.",
          "Vietato inviare messaggi tramite script/Tiny Task ecc."
        ]
      },
      {
        "heading": "§4. Punizioni",
        "lead": "Le punizioni sono stabilite dall'amministrazione in base all'entità del danno causato e alla collaborazione con l'amministrazione, scelte tra le seguenti:",
        "items": [
          "Mute: 60s/5min/10min/1h/1g/7g;",
          "Ban temporaneo: 3g/7g/14g/30g;",
          "Ban permanente;",
          "Altra punizione, se quelle sopra non sono adeguate."
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "PACCHETTI RISORSE",
    "title": "Pacchetti risorse di Mythoris",
    "intro": "Pacchetti risorse ufficiali del server. Di solito non devi scaricare nulla: il server invia il pacchetto automaticamente quando entri. Puoi anche scaricare i file manualmente.",
    "loading": "Caricamento…",
    "empty": "Nessun pacchetto disponibile.",
    "error": "Impossibile caricare l'elenco dei pacchetti.",
    "download": "SCARICA",
    "copyUrl": "COPIA LINK",
    "apiLabel": "API per plugin e launcher",
    "version": "Versione"
  },
  "footer": {
    "copyright": "MYTHORIS NON È AFFILIATO A MOJANG STUDIOS O MICROSOFT.",
    "rules": "REGOLE",
    "packs": "PACCHETTI RISORSE"
  },
  "toast": "IP DEL SERVER COPIATO",
  "discord": {
    "msg": "Ti stiamo portando sul server Discord…",
    "btn": "APRI DISCORD MANUALMENTE",
    "fallbackText": "Non funziona? Torna alla"
  },
  "shop": {
    "eyebrow": "☒ SHOP DI MYTHORIS ☒",
    "title": "Lo shop è in costruzione",
    "msg": "Stiamo lavorando allo shop di Mythoris. Torna presto - nel frattempo dai un'occhiata al sito principale o unisciti al Discord.",
    "btnHome": "HOME PAGE",
    "btnDiscord": "DISCORD"
  }
};
