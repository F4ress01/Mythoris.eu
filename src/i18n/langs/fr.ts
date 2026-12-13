import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "Chargement…",
    "waking": "Le serveur API se réveille – cela peut prendre jusqu'à une minute. Nouvelle tentative automatique…",
    "retry": "Réessayer",
    "error": "Impossible de charger les données. Réessayez plus tard.",
    "unconfigured": "Cette fonctionnalité n'est pas encore configurée.",
    "rateLimited": "Trop de requêtes. Patientez un instant et réessayez.",
    "forbidden": "Vous n'avez pas la permission d'effectuer cette action.",
    "notFound": "Introuvable.",
    "save": "Enregistrer",
    "saving": "Enregistrement…",
    "saved": "Enregistré.",
    "cancel": "Annuler",
    "delete": "Supprimer",
    "edit": "Modifier",
    "add": "Ajouter",
    "back": "Retour",
    "confirmDelete": "Supprimer définitivement ? Cette action est irréversible.",
    "skip": "Aller au contenu",
    "language": "Langue",
    "menu": "Menu",
    "closed": "fermer"
  },
  "wikiAdmin": {
    "title": "Wiki issu des données du jeu",
    "intro": "Pages générées automatiquement à partir des fichiers du serveur (auto-*). L'actualisation demande au plugin de republier – généralement en moins d'une minute.",
    "refresh": "Actualiser le wiki",
    "requested": "Actualisation demandée.",
    "pending": "Le plugin n'a pas encore pris la demande en charge.",
    "handled": "Dernière demande traitée : {d}",
    "empty": "Aucune page générée depuis le jeu pour l'instant.",
    "page": "Page",
    "updated": "Mis à jour"
  },
  "nav": {
    "ranking": "Classement",
    "wiki": "Wiki",
    "changelog": "Journal des modifications",
    "login": "Connexion",
    "logout": "Déconnexion",
    "account": "Compte",
    "searchPlaceholder": "Pseudo du joueur",
    "searchLabel": "Rechercher un profil de joueur",
    "searchBtn": "Rechercher"
  },
  "profile": {
    "kicker": "PROFIL DU JOUEUR",
    "missing": "Joueur introuvable (il doit s'être connecté au serveur au moins une fois).",
    "level": "Niveau",
    "cls": "Classe",
    "rank": "Rang",
    "guild": "Guilde",
    "playtime": "Temps de jeu",
    "status": "Statut",
    "characters": "Personnages",
    "online": "en ligne",
    "offline": "hors ligne",
    "seoDesc": "Profil Mythoris de {name} : niveau, classe, guilde et personnages.",
    "hours": "h"
  },
  "ranking": {
    "kicker": "CLASSEMENT",
    "title": "Meilleurs joueurs",
    "intro": "Le classement est actualisé toutes les quelques minutes à partir des données du serveur.",
    "sortLevel": "Par niveau",
    "sortPlaytime": "Par temps de jeu",
    "player": "Joueur",
    "level": "Niveau",
    "cls": "Classe",
    "guild": "Guilde",
    "playtime": "Temps de jeu",
    "empty": "Aucun joueur dans le classement pour l'instant.",
    "seoDesc": "Classement des joueurs Mythoris par niveau et temps de jeu.",
    "seasonTitle": "Saison de guildes n° {n}",
    "seasonEnds": "La saison se termine",
    "seasonPoints": "Points",
    "seasonEmpty": "La saison de guildes n'a pas encore commencé – personne n'a marqué de points."
  },
  "wiki": {
    "kicker": "WIKI",
    "title": "Wiki Mythoris",
    "intro": "Guides et informations sur le monde de Mythoris : classes, objets, mécaniques.",
    "searchPlaceholder": "Rechercher dans le wiki…",
    "all": "Tout",
    "empty": "Aucune page de wiki pour l'instant.",
    "noResults": "Aucun résultat.",
    "updated": "Dernière mise à jour",
    "by": "par",
    "newPage": "Nouvelle page",
    "editPage": "Modifier la page",
    "slug": "Adresse de la page (slug : a-z, 0-9, -)",
    "category": "Catégorie",
    "titleLabel": "Titre",
    "bodyLabel": "Contenu (Markdown)",
    "preview": "Aperçu",
    "editTab": "Modifier",
    "noTranslation": "Pas de traduction – affichage dans une autre langue.",
    "slugInvalid": "L'adresse ne peut contenir que a-z, 0-9 et des tirets (60 caractères maximum).",
    "needTitle": "Saisissez un titre dans au moins une langue.",
    "seoDesc": "Guides et informations de jeu pour le serveur MMORPG Minecraft Mythoris.",
    "uncategorized": "Autre",
    "allPages": "Toutes les pages du wiki"
  },
  "market": {
    "nav": "Marché",
    "kicker": "MARCHÉ",
    "title": "Marché des joueurs",
    "intro": "Offres de joueurs du serveur, actualisées toutes les quelques minutes. Vous ne pouvez acheter et mettre en vente des objets qu'en jeu (commande /market).",
    "search": "Rechercher un objet…",
    "category": "Catégorie",
    "allCategories": "Toutes",
    "rarity": "Rareté",
    "allRarities": "Toutes",
    "sortLabel": "Trier",
    "sortNewest": "Plus récentes",
    "sortCheapest": "Moins chères",
    "sortExpensive": "Plus chères",
    "sortEnding": "Bientôt terminées",
    "seller": "Vendeur",
    "price": "Prix",
    "expires": "Expire",
    "amount": "Quantité",
    "results": "Offres : {n}",
    "empty": "Aucune offre ne correspond à vos filtres.",
    "seoDesc": "Marché des joueurs Mythoris : parcourez les offres, cherchez des objets et comparez les prix.",
    "prev": "Précédent",
    "next": "Suivant",
    "page": "Page {p} sur {n}",
    "buyHint": "Achetez en jeu : /market",
    "rarities": {
      "common": "Commun",
      "uncommon": "Peu commun",
      "rare": "Rare",
      "epic": "Épique",
      "legendary": "Légendaire",
      "mythic": "Mythique",
      "godly": "Divin",
      "superior": "Supérieur"
    },
    "inLessThanHour": "< 1 h",
    "hoursLeft": "{n} h",
    "daysLeft": "{n} j"
  },
  "weekly": {
    "title": "Classement hebdomadaire",
    "intro": "Les meilleurs joueurs de la semaine dans chaque catégorie. Les récompenses des premières places sont distribuées le lundi à minuit.",
    "current": "Cette semaine",
    "last": "Semaine dernière",
    "endsIn": "Se termine dans",
    "days": "j",
    "hours": "h",
    "player": "Joueur",
    "score": "Score",
    "empty": "Aucun résultat cette semaine pour l'instant.",
    "seoTitle": "Classement hebdomadaire",
    "seoDesc": "Classement hebdomadaire – meilleurs joueurs de la semaine",
    "link": "Classement hebdomadaire"
  },
  "dungeons": {
    "title": "Donjons et raids",
    "intro": "Meilleurs temps de groupe dans les donjons et raids. Le classement est actualisé toutes les quelques minutes.",
    "player": "Joueur",
    "time": "Temps",
    "clears": "Réussites",
    "dungeon": "Donjon",
    "raid": "Raid",
    "empty": "Aucun donjon terminé pour l'instant.",
    "seoTitle": "Meilleurs temps en donjon",
    "seoDesc": "Donjons – meilleurs temps",
    "link": "Donjons et raids"
  },
  "stats": {
    "achievements": "Succès",
    "unlocked": "Terminés : {n} sur {t}",
    "recent": "Obtenus récemment",
    "title": "Titre",
    "discoveries": "Découvertes",
    "discoveriesFound": "{f} sur {t} trouvées",
    "museum": "Musée",
    "museumDone": "{d} spécimens donnés sur {t}",
    "fishing": "Pêche",
    "fishingSummary": "Pêchés : {c}, espèces : {s} sur {t}",
    "fishingRecords": "Records",
    "arena": "Arène",
    "arenaSummary": "Cote {r}, victoires : {w}, défaites : {l}",
    "novice": "Voie du Novice",
    "noviceDone": "{d} objectifs sur {t} accomplis",
    "professions": "Métiers",
    "profLevel": "niv. {n}",
    "mounts": "Montures",
    "pets": "Familiers",
    "petLevel": "niv. {n}",
    "activePet": "actif",
    "activity": "Activité",
    "chartLevel": "Niveau",
    "chartPlaytime": "Temps de jeu (h)",
    "chartMoney": "Argent",
    "chartKills": "Victimes",
    "noHistory": "Pas encore d'historique – il apparaît après la première journée de jeu.",
    "range7": "7 jours",
    "range30": "30 jours",
    "range90": "90 jours",
    "chartAria": "Graphique : {metric}, du {from} au {to}",
    "wikiAuto": "Auto",
    "wikiAutoNote": "Cette page est générée automatiquement à partir des fichiers du serveur et ne peut pas être modifiée à la main."
  },
  "changelog": {
    "kicker": "JOURNAL DES MODIFICATIONS",
    "title": "Quoi de neuf sur Mythoris",
    "intro": "Modifications et mises à jour du serveur.",
    "empty": "Aucune entrée pour l'instant.",
    "newEntry": "Nouvelle entrée",
    "editEntry": "Modifier l'entrée",
    "version": "Version",
    "date": "Date",
    "titleLabel": "Titre",
    "items": "Modifications (une par ligne)",
    "seoDesc": "Journal des modifications du serveur MMORPG Minecraft Mythoris.",
    "needItems": "Ajoutez un titre ou au moins une modification."
  },
  "account": {
    "kicker": "COMPTE",
    "title": "Votre compte",
    "loginPrompt": "Connectez-vous avec Discord pour voir votre profil de joueur lié ou modifier le wiki (si vous y avez accès).",
    "loginBtn": "Se connecter avec Discord",
    "roleAdmin": "Administrateur",
    "roleEditor": "Éditeur du wiki",
    "roleUser": "Joueur",
    "minecraft": "Compte Minecraft",
    "notLinked": "Votre compte Discord n'est pas encore lié à un compte Minecraft. Liez-le en jeu avec /discord.",
    "access": "Accès à la modification du wiki",
    "accessIntro": "Les personnes de cette liste peuvent créer et modifier des pages du wiki.",
    "discordId": "ID utilisateur Discord",
    "displayName": "Nom affiché",
    "grant": "Accorder l'accès",
    "revoke": "Révoquer",
    "noEditors": "Personne n'a encore accès.",
    "added": "ajouté",
    "authError": "Échec de la connexion. Veuillez réessayer.",
    "loggingIn": "Connexion…",
    "manage": "Gérer le wiki et le journal des modifications",
    "seoDesc": "Panneau de compte Mythoris."
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "CE QUE VOUS ALLEZ TROUVER",
    "title": "Un monde avec de quoi s'occuper",
    "lede": "Classes, artisanat et guerres de guildes sur un seul serveur. Commencez par les quêtes et découvrez le reste par vous-même.",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "Classes et arbres de compétences",
        "text": "Choisissez une classe, faites progresser votre personnage et gardez plusieurs profils sur un même compte."
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "Identifications d'objets",
        "text": "La même épée tombe avec des statistiques différentes. Chassez les jets parfaits et constituez votre propre coffre."
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "Métiers",
        "text": "Minage, bûcheronnage, agriculture et pêche fournissent des ingrédients que vous pouvez transformer en équipement."
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "Guildes et territoires",
        "text": "Revendiquez des terres pour votre guilde, défendez-les en guerre et rapportez des revenus à la banque de guilde."
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "Exploration et récits",
        "text": "Découvrez des lieux, collectionnez les entrées de votre livre de récits et suivez-les avec une boussole."
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "Évènements mondiaux",
        "text": "Des boss apparaissent à heures fixes pour tout le serveur. Plus vous infligez de dégâts, meilleure est la récompense."
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "Gameplay",
    "discord": "Discord",
    "community": "Communauté"
  },
  "hero": {
    "eyebrow": "☒ SERVEUR MMORPG MINECRAFT ☒",
    "tagline": "Mythoris est un serveur MMORPG où vous faites monter votre personnage en niveau, accomplissez des quêtes et rassemblez un équipement toujours meilleur. Sans pression — jouez à votre rythme et affrontez de redoutables boss quand l'envie vous prend.",
    "joinLabel": "IP DU SERVEUR",
    "copy": "COPIER",
    "btnJoin": "Rejoindre le serveur",
    "btnExplore": "Voir le gameplay",
    "statMode": "MODE DE JEU",
    "statModeValue": "MMORPG",
    "statVersion": "VERSION DE MINECRAFT"
  },
  "gameplay": {
    "kicker": "GAMEPLAY",
    "title": "À quoi ressemble le jeu sur Mythoris",
    "p1": "Accomplissez des quêtes, gagnez de l'expérience et faites progresser votre personnage. Rassemblez un équipement toujours meilleur en explorant et en combattant des boss.",
    "p2": "Si vous aimez prendre des risques, découvrez le vaste système de jeux d'argent du serveur."
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "Rejoignez notre Discord",
    "lede": "C'est là que vous trouverez les dernières infos du serveur, les annonces et le reste de la communauté Mythoris.",
    "btnJoin": "REJOINDRE SUR DISCORD"
  },
  "community": {
    "kicker": "COMMUNAUTÉ",
    "title": "Rejoignez Mythoris",
    "lede": "Copiez l'adresse du serveur et rejoignez Mythoris avec les autres joueurs.",
    "btnCopyIp": "COPIER L'IP : MYTHORIS.EU",
    "miniPlaceholder": "BIENTÔT",
    "miniPlayers": "JOUEURS EN LIGNE",
    "miniGuilds": "GUILDES ACTIVES",
    "miniOnline": "SERVEUR EN LIGNE",
    "miniOnlineYes": "EN LIGNE"
  },
  "rules": {
    "kicker": "RÈGLEMENT",
    "title": "RÈGLEMENT de Mythoris.eu",
    "intro": "Dernière modification : 27.10.2026",
    "sections": [
      {
        "heading": "§1. Dispositions générales",
        "items": [
          "Rejoindre le serveur signifie accepter les règles ci-dessous et s'engager à les respecter.",
          "Ignorer les règles ou ne pas connaître leur existence n'exonère pas de la responsabilité en cas de violation.",
          "L'administration a le droit de sanctionner dans des situations non prévues par les règles, si les actes nuisent au serveur, à sa réputation ou à la communauté.",
          "Les règles peuvent être modifiées sans préavis.",
          "Les règles sont la propriété du serveur et il est interdit de les copier."
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "Pas de spam/flood.",
          "Pas d'usurpation d'identité d'autres joueurs ni de l'administration.",
          "Pas de partage d'informations personnelles d'autrui.",
          "Pas d'insultes excessives, de harcèlement ni de langage inapproprié, même à l'aide d'émojis et de mots à connotation vulgaire.",
          "Le pseudo et la photo de profil doivent être appropriés.",
          "Pas de sujets racistes/vulgaires/érotiques/religieux/politiques.",
          "Pas d'envoi de fichiers ni de liens à contenu raciste/vulgaire/érotique/religieux/pornographique.",
          "Pas d'échanges dans la vie réelle.",
          "Pas de promotion.",
          "Pas de mention de l'administration.",
          "Pas de citation de messages qui enfreignent les règles.",
          "Pas de diffusion de contenu contraire à l'éthique ou de matériel révélant les informations personnelles d'autrui."
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "Pas de triche/d'utilisation de mods ou de scripts qui facilitent votre jeu et vous donnent un avantage sur les autres joueurs (y compris leur possession) ni de coopération avec ceux qui les utilisent. Si vous n'êtes pas sûr qu'un mod/script soit autorisé, demandez aux autres joueurs ou créez un ticket de support.",
          "Pas de comptes multiples.",
          "Pas de promotion.",
          "Pas d'usurpation d'identité d'autres joueurs ni de l'administration.",
          "Il est interdit d'exploiter une erreur du serveur/du jeu. Toutes ces erreurs doivent être signalées à l'administration ; ne pas les signaler est considéré comme de l'exploitation.",
          "Pas de pseudos/skins/accessoires inappropriés.",
          "Il est interdit d'envoyer des messages vulgaires, offensants, d'un ton négatif ou susceptibles d'offenser d'autres utilisateurs.",
          "Pas de liens sans rapport avec Mythoris.eu .",
          "Pas de partage d'informations personnelles d'autrui.",
          "Pas de spam/flood excessif ni d'usage des majuscules verrouillées.",
          "Pas d'envoi de messages à l'aide de scripts/Tiny Task, etc."
        ]
      },
      {
        "heading": "§4. Sanctions",
        "lead": "Les sanctions sont fixées par l'administration selon l'ampleur des dégâts causés et la coopération avec l'administration, parmi les options suivantes :",
        "items": [
          "Mute : 60 s/5 min/10 min/1 h/1 j/7 j ;",
          "Bannissement temporaire : 3 j/7 j/14 j/30 j ;",
          "Bannissement définitif ;",
          "Autre sanction, si les sanctions ci-dessus ne conviennent pas."
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "PACKS DE RESSOURCES",
    "title": "Packs de ressources Mythoris",
    "intro": "Packs de ressources officiels du serveur. Vous n'avez généralement rien à télécharger — le serveur envoie le pack automatiquement à la connexion. Vous pouvez aussi télécharger les fichiers manuellement.",
    "loading": "Chargement…",
    "empty": "Aucun pack disponible.",
    "error": "Impossible de charger la liste des packs.",
    "download": "TÉLÉCHARGER",
    "copyUrl": "COPIER LE LIEN",
    "apiLabel": "API pour plugins et lanceurs",
    "version": "Version"
  },
  "footer": {
    "copyright": "MYTHORIS N'EST PAS AFFILIÉ À MOJANG STUDIOS NI À MICROSOFT.",
    "rules": "RÈGLEMENT",
    "packs": "PACKS DE RESSOURCES"
  },
  "toast": "IP DU SERVEUR COPIÉE",
  "discord": {
    "msg": "Redirection vers le serveur Discord…",
    "btn": "OUVRIR DISCORD MANUELLEMENT",
    "fallbackText": "Ça ne marche pas ? Retournez à la"
  },
  "shop": {
    "eyebrow": "☒ BOUTIQUE MYTHORIS ☒",
    "title": "La boutique est en construction",
    "msg": "Nous travaillons sur la boutique Mythoris. Revenez bientôt — en attendant, découvrez le site principal ou rejoignez le Discord.",
    "btnHome": "PAGE D'ACCUEIL",
    "btnDiscord": "DISCORD"
  }
};
