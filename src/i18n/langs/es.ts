import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "Cargando…",
    "waking": "El servidor de la API se está despertando - puede tardar hasta un minuto. Reintentando automáticamente…",
    "retry": "Reintentar",
    "error": "No se pudieron cargar los datos. Inténtalo de nuevo más tarde.",
    "unconfigured": "Esta función aún no está configurada.",
    "rateLimited": "Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.",
    "forbidden": "No tienes permiso para hacer esto.",
    "notFound": "No encontrado.",
    "save": "Guardar",
    "saving": "Guardando…",
    "saved": "Guardado.",
    "cancel": "Cancelar",
    "delete": "Eliminar",
    "edit": "Editar",
    "add": "Añadir",
    "back": "Volver",
    "confirmDelete": "¿Eliminar definitivamente? Esta acción no se puede deshacer.",
    "skip": "Saltar al contenido",
    "language": "Idioma",
    "menu": "Menú",
    "closed": "cerrar"
  },
  "wikiAdmin": {
    "title": "Wiki con datos del juego",
    "intro": "Páginas generadas automáticamente a partir de los archivos del servidor (auto-*). Al actualizar se pide al plugin que publique de nuevo - normalmente en un minuto.",
    "refresh": "Actualizar wiki",
    "requested": "Actualización solicitada.",
    "pending": "El plugin aún no ha recogido la solicitud.",
    "handled": "Última solicitud atendida: {d}",
    "empty": "Todavía no hay páginas generadas desde el juego.",
    "page": "Página",
    "updated": "Actualizado"
  },
  "nav": {
    "ranking": "Clasificación",
    "wiki": "Wiki",
    "changelog": "Novedades",
    "login": "Iniciar sesión",
    "logout": "Cerrar sesión",
    "account": "Cuenta",
    "searchPlaceholder": "Nombre del jugador",
    "searchLabel": "Buscar el perfil de un jugador",
    "searchBtn": "Buscar"
  },
  "profile": {
    "kicker": "PERFIL DEL JUGADOR",
    "missing": "Jugador no encontrado (debe haber entrado al servidor al menos una vez).",
    "level": "Nivel",
    "cls": "Clase",
    "rank": "Rango",
    "guild": "Gremio",
    "playtime": "Tiempo de juego",
    "status": "Estado",
    "characters": "Personajes",
    "online": "en línea",
    "offline": "desconectado",
    "seoDesc": "Perfil de {name} en Mythoris: nivel, clase, gremio y personajes.",
    "hours": "h"
  },
  "ranking": {
    "kicker": "CLASIFICACIÓN",
    "title": "Mejores jugadores",
    "intro": "La clasificación se actualiza cada pocos minutos con los datos del servidor.",
    "sortLevel": "Por nivel",
    "sortPlaytime": "Por tiempo de juego",
    "player": "Jugador",
    "level": "Nivel",
    "cls": "Clase",
    "guild": "Gremio",
    "playtime": "Tiempo de juego",
    "empty": "Todavía no hay jugadores en la clasificación.",
    "seoDesc": "Clasificación de jugadores de Mythoris por nivel y tiempo de juego.",
    "seasonTitle": "Temporada de gremios n.º {n}",
    "seasonEnds": "La temporada termina",
    "seasonPoints": "Puntos",
    "seasonEmpty": "La temporada de gremios aún no ha empezado - nadie ha puntuado."
  },
  "wiki": {
    "kicker": "WIKI",
    "title": "Wiki de Mythoris",
    "intro": "Guías e información sobre el mundo de Mythoris: clases, objetos, mecánicas.",
    "searchPlaceholder": "Buscar en la wiki…",
    "all": "Todas",
    "empty": "Todavía no hay páginas en la wiki.",
    "noResults": "No se encontró nada.",
    "updated": "Última actualización",
    "by": "por",
    "newPage": "Nueva página",
    "editPage": "Editar página",
    "slug": "Dirección de la página (slug: a-z, 0-9, -)",
    "category": "Categoría",
    "titleLabel": "Título",
    "bodyLabel": "Contenido (Markdown)",
    "preview": "Vista previa",
    "editTab": "Editar",
    "noTranslation": "Sin traducción - se muestra otro idioma.",
    "slugInvalid": "La dirección solo puede contener a-z, 0-9 y guiones (hasta 60 caracteres).",
    "needTitle": "Escribe un título en al menos un idioma.",
    "seoDesc": "Guías e información del juego para el servidor de Minecraft MMORPG Mythoris.",
    "uncategorized": "Otro",
    "allPages": "Todas las páginas de la wiki"
  },
  "market": {
    "nav": "Mercado",
    "kicker": "MERCADO",
    "title": "Mercado de jugadores",
    "intro": "Ofertas de jugadores del servidor, actualizadas cada pocos minutos. Solo puedes comprar y poner objetos a la venta dentro del juego (comando /market).",
    "search": "Buscar un objeto…",
    "category": "Categoría",
    "allCategories": "Todas",
    "rarity": "Rareza",
    "allRarities": "Todas",
    "sortLabel": "Ordenar",
    "sortNewest": "Más recientes",
    "sortCheapest": "Más baratos",
    "sortExpensive": "Más caros",
    "sortEnding": "Terminan pronto",
    "seller": "Vendedor",
    "price": "Precio",
    "expires": "Caduca",
    "amount": "Cantidad",
    "results": "Ofertas: {n}",
    "empty": "Ninguna oferta coincide con tus filtros.",
    "seoDesc": "Mercado de jugadores de Mythoris: explora ofertas, busca objetos y compara precios.",
    "prev": "Anterior",
    "next": "Siguiente",
    "page": "Página {p} de {n}",
    "buyHint": "Compra en el juego: /market",
    "rarities": {
      "common": "Común",
      "uncommon": "Poco común",
      "rare": "Raro",
      "epic": "Épico",
      "legendary": "Legendario",
      "mythic": "Mítico",
      "godly": "Divino",
      "superior": "Superior"
    },
    "inLessThanHour": "< 1 h",
    "hoursLeft": "{n} h",
    "daysLeft": "{n} d"
  },
  "weekly": {
    "title": "Clasificación semanal",
    "intro": "Los mejores jugadores de la semana en cada categoría. Las recompensas de los primeros puestos se entregan el lunes a medianoche.",
    "current": "Esta semana",
    "last": "Semana pasada",
    "endsIn": "Termina en",
    "days": "d",
    "hours": "h",
    "player": "Jugador",
    "score": "Puntuación",
    "empty": "Todavía no hay resultados esta semana.",
    "seoTitle": "Clasificación semanal",
    "seoDesc": "Clasificación semanal - los mejores jugadores de la semana",
    "link": "Clasificación semanal"
  },
  "dungeons": {
    "title": "Mazmorras e incursiones",
    "intro": "Mejores tiempos de grupo en mazmorras e incursiones. La clasificación se actualiza cada pocos minutos.",
    "player": "Jugador",
    "time": "Tiempo",
    "clears": "Completadas",
    "dungeon": "Mazmorra",
    "raid": "Incursión",
    "empty": "Todavía no se ha completado ninguna mazmorra.",
    "seoTitle": "Mejores tiempos en mazmorras",
    "seoDesc": "Mazmorras - mejores tiempos",
    "link": "Mazmorras e incursiones"
  },
  "stats": {
    "achievements": "Logros",
    "unlocked": "Completados: {n} de {t}",
    "recent": "Obtenidos recientemente",
    "title": "Título",
    "discoveries": "Descubrimientos",
    "discoveriesFound": "{f} de {t} encontrados",
    "museum": "Museo",
    "museumDone": "{d} de {t} ejemplares donados",
    "fishing": "Pesca",
    "fishingSummary": "Capturados: {c}, especies: {s} de {t}",
    "fishingRecords": "Récords",
    "arena": "Arena",
    "arenaSummary": "Puntuación {r}, victorias: {w}, derrotas: {l}",
    "novice": "Camino del Novato",
    "noviceDone": "{d} de {t} metas completadas",
    "professions": "Profesiones",
    "profLevel": "niv. {n}",
    "mounts": "Monturas",
    "pets": "Mascotas",
    "petLevel": "niv. {n}",
    "activePet": "activa",
    "activity": "Actividad",
    "chartLevel": "Nivel",
    "chartPlaytime": "Tiempo de juego (h)",
    "chartMoney": "Dinero",
    "chartKills": "Bajas",
    "noHistory": "Todavía no hay historial - aparece tras el primer día de juego.",
    "range7": "7 días",
    "range30": "30 días",
    "range90": "90 días",
    "chartAria": "Gráfico: {metric}, de {from} a {to}",
    "wikiAuto": "Auto",
    "wikiAutoNote": "Esta página se genera automáticamente a partir de los archivos del servidor y no se puede editar a mano."
  },
  "changelog": {
    "kicker": "NOVEDADES",
    "title": "Qué hay de nuevo en Mythoris",
    "intro": "Cambios y actualizaciones del servidor.",
    "empty": "Todavía no hay entradas.",
    "newEntry": "Nueva entrada",
    "editEntry": "Editar entrada",
    "version": "Versión",
    "date": "Fecha",
    "titleLabel": "Título",
    "items": "Cambios (uno por línea)",
    "seoDesc": "Registro de cambios del servidor de Minecraft MMORPG Mythoris.",
    "needItems": "Añade un título o al menos un cambio."
  },
  "account": {
    "kicker": "CUENTA",
    "title": "Tu cuenta",
    "loginPrompt": "Inicia sesión con Discord para ver tu perfil de jugador vinculado o editar la wiki (si tienes acceso).",
    "loginBtn": "Iniciar sesión con Discord",
    "roleAdmin": "Administrador",
    "roleEditor": "Editor de la wiki",
    "roleUser": "Jugador",
    "minecraft": "Cuenta de Minecraft",
    "notLinked": "Tu cuenta de Discord aún no está vinculada a una cuenta de Minecraft. Vincúlala en el juego con /discord.",
    "access": "Acceso para editar la wiki",
    "accessIntro": "Las personas de esta lista pueden crear y editar páginas de la wiki.",
    "discordId": "ID de usuario de Discord",
    "displayName": "Nombre visible",
    "grant": "Conceder acceso",
    "revoke": "Revocar",
    "noEditors": "Todavía nadie tiene acceso.",
    "added": "añadido",
    "authError": "Error al iniciar sesión. Inténtalo de nuevo.",
    "loggingIn": "Iniciando sesión…",
    "manage": "Gestionar wiki y novedades",
    "seoDesc": "Panel de cuenta de Mythoris."
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "QUÉ ENCONTRARÁS EN EL SERVIDOR",
    "title": "Un mundo con mucho por hacer",
    "lede": "Clases, artesanía y guerras de gremios en un solo servidor. Empieza con las misiones y descubre el resto por ti mismo.",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "Clases y árboles de habilidades",
        "text": "Elige una clase, haz crecer a tu personaje y mantén varios perfiles en una sola cuenta."
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "Identificaciones de objetos",
        "text": "La misma espada cae con estadísticas distintas. Caza las piezas perfectas y construye tu propia cámara."
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "Profesiones",
        "text": "La minería, la tala, la agricultura y la pesca dan ingredientes que puedes convertir en equipo."
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "Gremios y territorios",
        "text": "Reclama tierras para tu gremio, defiéndelas en guerras y obtén ingresos para el banco del gremio."
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "Exploración y lore",
        "text": "Descubre lugares, reúne entradas en tu libro de lore y síguelas con una brújula."
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "Eventos del mundo",
        "text": "Los jefes aparecen según un calendario para todo el servidor. Cuanto más daño hagas, mejor será la recompensa."
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "Jugabilidad",
    "discord": "Discord",
    "community": "Comunidad"
  },
  "hero": {
    "eyebrow": "☒ SERVIDOR DE MINECRAFT MMORPG ☒",
    "tagline": "Mythoris es un servidor MMORPG donde subes de nivel a tu personaje, completas misiones y reúnes equipo cada vez mejor. Sin presión: juega a tu ritmo y enfréntate a jefes duros cuando te apetezca.",
    "joinLabel": "IP DEL SERVIDOR",
    "copy": "COPIAR",
    "btnJoin": "Unirse al servidor",
    "btnExplore": "Ver la jugabilidad",
    "statMode": "MODO DE JUEGO",
    "statModeValue": "MMORPG",
    "statVersion": "VERSIÓN DE MINECRAFT"
  },
  "gameplay": {
    "kicker": "JUGABILIDAD",
    "title": "Cómo es jugar en Mythoris",
    "p1": "Completa misiones, gana experiencia y haz crecer a tu personaje. Reúne equipo cada vez mejor mientras exploras y luchas contra jefes.",
    "p2": "Si te gusta arriesgar, echa un vistazo al amplio sistema de juegos de azar del servidor."
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "Únete a nuestro Discord",
    "lede": "Allí encontrarás las últimas novedades del servidor, anuncios y al resto de la comunidad de Mythoris.",
    "btnJoin": "ÚNETE EN DISCORD"
  },
  "community": {
    "kicker": "COMUNIDAD",
    "title": "Únete a Mythoris",
    "lede": "Copia la dirección del servidor y entra en Mythoris con el resto de jugadores.",
    "btnCopyIp": "COPIAR IP: MYTHORIS.EU",
    "miniPlaceholder": "PRÓXIMAMENTE",
    "miniPlayers": "JUGADORES EN LÍNEA",
    "miniGuilds": "GREMIOS ACTIVOS",
    "miniOnline": "SERVIDOR EN LÍNEA",
    "miniOnlineYes": "EN LÍNEA"
  },
  "rules": {
    "kicker": "NORMAS",
    "title": "NORMAS de Mythoris.eu",
    "intro": "Última modificación: 27.10.2026",
    "sections": [
      {
        "heading": "§1. Disposiciones generales",
        "items": [
          "Unirte al servidor implica aceptar las normas siguientes y comprometerte a cumplirlas.",
          "Desconocer las normas o no saber que existen no exime de responsabilidad por infringirlas.",
          "La administración tiene derecho a sancionar en situaciones no recogidas en las normas si los actos dañan al servidor, su reputación o la comunidad.",
          "Las normas pueden cambiar sin previo aviso.",
          "Las normas son propiedad del servidor y está prohibido copiarlas."
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "Prohibido el spam/flood.",
          "Prohibido hacerse pasar por otros jugadores y por la administración.",
          "Prohibido compartir información personal de otras personas.",
          "Prohibido insultar en exceso, acosar o usar lenguaje inapropiado, incluso mediante emojis y palabras con connotación vulgar.",
          "El nombre de usuario y la foto de perfil deben ser apropiados.",
          "Prohibidos los temas racistas/vulgares/eróticos/religiosos/políticos.",
          "Prohibido enviar archivos y enlaces con temas racistas/vulgares/eróticos/religiosos/pornográficos.",
          "Prohibido comerciar en la vida real (IRL).",
          "Prohibido hacer promoción.",
          "Prohibido mencionar a la administración.",
          "Prohibido citar mensajes que infrinjan las normas.",
          "Prohibido retransmitir contenido poco ético o material que revele información personal de otras personas."
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "Prohibido hacer trampas/usar mods o scripts que faciliten el juego y den ventaja sobre otros jugadores (incluido poseerlos) y colaborar con quienes los usan. Si no estás seguro de si un mod/script está permitido, pregunta a otros jugadores o crea un ticket de soporte.",
          "Prohibidas las cuentas múltiples.",
          "Prohibido hacer promoción.",
          "Prohibido hacerse pasar por otros jugadores y por la administración.",
          "Está prohibido aprovechar errores del servidor/juego. Todos esos errores deben comunicarse a la administración; no comunicarlos se considera explotación.",
          "Prohibidos los nombres/skins/accesorios inapropiados.",
          "Está prohibido enviar mensajes vulgares, ofensivos, de tono negativo o que puedan ofender a otros usuarios.",
          "Prohibidos los enlaces no relacionados con Mythoris.eu .",
          "Prohibido compartir información personal de otras personas.",
          "Prohibido el spam/flood excesivo y el uso de mayúsculas continuas.",
          "Prohibido enviar mensajes mediante scripts/Tiny Task, etc."
        ]
      },
      {
        "heading": "§4. Sanciones",
        "lead": "Las sanciones las determina la administración según la gravedad del daño causado y la colaboración con la administración, y se eligen entre las siguientes:",
        "items": [
          "Silencio: 60s/5min/10min/1h/1d/7d;",
          "Ban temporal: 3d/7d/14d/30d;",
          "Ban permanente;",
          "Otra sanción, si las anteriores no son adecuadas."
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "PAQUETES DE RECURSOS",
    "title": "Paquetes de recursos de Mythoris",
    "intro": "Paquetes de recursos oficiales del servidor. Normalmente no necesitas descargar nada: el servidor envía el paquete automáticamente al entrar. También puedes descargar los archivos manualmente.",
    "loading": "Cargando…",
    "empty": "No hay paquetes disponibles.",
    "error": "No se pudo cargar la lista de paquetes.",
    "download": "DESCARGAR",
    "copyUrl": "COPIAR ENLACE",
    "apiLabel": "API para plugins y lanzadores",
    "version": "Versión"
  },
  "footer": {
    "copyright": "MYTHORIS NO ESTÁ AFILIADO A MOJANG STUDIOS NI A MICROSOFT.",
    "rules": "NORMAS",
    "packs": "PAQUETES DE RECURSOS"
  },
  "toast": "IP DEL SERVIDOR COPIADA",
  "discord": {
    "msg": "Te estamos llevando al servidor de Discord…",
    "btn": "ABRIR DISCORD MANUALMENTE",
    "fallbackText": "¿No funciona? Vuelve a la"
  },
  "shop": {
    "eyebrow": "☒ TIENDA DE MYTHORIS ☒",
    "title": "La tienda está en construcción",
    "msg": "Estamos trabajando en la tienda de Mythoris. Vuelve pronto - mientras tanto, echa un vistazo a la web principal o únete al Discord.",
    "btnHome": "PÁGINA DE INICIO",
    "btnDiscord": "DISCORD"
  }
};
