import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "A carregar…",
    "waking": "O servidor da API está a acordar – pode demorar até um minuto. A tentar novamente automaticamente…",
    "retry": "Tentar novamente",
    "error": "Não foi possível carregar os dados. Tente novamente mais tarde.",
    "unconfigured": "Esta funcionalidade ainda não está configurada.",
    "rateLimited": "Demasiados pedidos. Aguarde um momento e tente novamente.",
    "forbidden": "Não tem permissão para fazer isto.",
    "notFound": "Não encontrado.",
    "save": "Guardar",
    "saving": "A guardar…",
    "saved": "Guardado.",
    "cancel": "Cancelar",
    "delete": "Eliminar",
    "edit": "Editar",
    "add": "Adicionar",
    "back": "Voltar",
    "confirmDelete": "Eliminar definitivamente? Esta ação não pode ser desfeita.",
    "skip": "Saltar para o conteúdo",
    "language": "Idioma",
    "menu": "Menu",
    "closed": "fechar"
  },
  "wikiAdmin": {
    "title": "Wiki a partir dos dados do jogo",
    "intro": "Páginas geradas automaticamente a partir dos ficheiros do servidor (auto-*). A atualização pede ao plugin que publique novamente – normalmente em menos de um minuto.",
    "refresh": "Atualizar wiki",
    "requested": "Atualização pedida.",
    "pending": "O plugin ainda não recebeu o pedido.",
    "handled": "Último pedido tratado: {d}",
    "empty": "Ainda não há páginas geradas a partir do jogo.",
    "page": "Página",
    "updated": "Atualizado"
  },
  "nav": {
    "ranking": "Classificação",
    "wiki": "Wiki",
    "changelog": "Registo de alterações",
    "login": "Entrar",
    "logout": "Sair",
    "account": "Conta",
    "searchPlaceholder": "Nome do jogador",
    "searchLabel": "Procurar o perfil de um jogador",
    "searchBtn": "Procurar"
  },
  "profile": {
    "kicker": "PERFIL DO JOGADOR",
    "missing": "Jogador não encontrado (tem de ter entrado no servidor pelo menos uma vez).",
    "level": "Nível",
    "cls": "Classe",
    "rank": "Rank",
    "guild": "Guilda",
    "playtime": "Tempo de jogo",
    "status": "Estado",
    "characters": "Personagens",
    "online": "online",
    "offline": "offline",
    "seoDesc": "Perfil de jogador Mythoris de {name}: nível, classe, guilda e personagens.",
    "hours": "h"
  },
  "ranking": {
    "kicker": "TABELA DE LÍDERES",
    "title": "Melhores jogadores",
    "intro": "A tabela de líderes é atualizada a cada poucos minutos com dados do servidor.",
    "sortLevel": "Por nível",
    "sortPlaytime": "Por tempo de jogo",
    "player": "Jogador",
    "level": "Nível",
    "cls": "Classe",
    "guild": "Guilda",
    "playtime": "Tempo de jogo",
    "empty": "Ainda não há jogadores na tabela de líderes.",
    "seoDesc": "Tabela de líderes Mythoris por nível e tempo de jogo.",
    "seasonTitle": "Temporada de guildas n.º {n}",
    "seasonEnds": "A temporada termina",
    "seasonPoints": "Pontos",
    "seasonEmpty": "A temporada de guildas ainda não começou – ninguém pontuou."
  },
  "wiki": {
    "kicker": "WIKI",
    "title": "Wiki Mythoris",
    "intro": "Guias e informações sobre o mundo de Mythoris: classes, itens, mecânicas.",
    "searchPlaceholder": "Pesquisar na wiki…",
    "all": "Todas",
    "empty": "Ainda não há páginas na wiki.",
    "noResults": "Nada encontrado.",
    "updated": "Última atualização",
    "by": "por",
    "newPage": "Nova página",
    "editPage": "Editar página",
    "slug": "Endereço da página (slug: a-z, 0-9, -)",
    "category": "Categoria",
    "titleLabel": "Título",
    "bodyLabel": "Conteúdo (Markdown)",
    "preview": "Pré-visualização",
    "editTab": "Editar",
    "noTranslation": "Sem tradução – a mostrar outro idioma.",
    "slugInvalid": "O endereço só pode conter a-z, 0-9 e hífenes (até 60 caracteres).",
    "needTitle": "Introduza um título em pelo menos um idioma.",
    "seoDesc": "Guias e informações do jogo para o servidor MMORPG de Minecraft Mythoris.",
    "uncategorized": "Outros",
    "allPages": "Todas as páginas da wiki"
  },
  "market": {
    "nav": "Mercado",
    "kicker": "MERCADO",
    "title": "Mercado de jogadores",
    "intro": "Ofertas de jogadores do servidor, atualizadas a cada poucos minutos. Só é possível comprar e listar itens no jogo (comando /market).",
    "search": "Procurar um item…",
    "category": "Categoria",
    "allCategories": "Todas",
    "rarity": "Raridade",
    "allRarities": "Todas",
    "sortLabel": "Ordenar",
    "sortNewest": "Mais recentes",
    "sortCheapest": "Mais baratos",
    "sortExpensive": "Mais caros",
    "sortEnding": "A terminar em breve",
    "seller": "Vendedor",
    "price": "Preço",
    "expires": "Expira",
    "amount": "Quantidade",
    "results": "Ofertas: {n}",
    "empty": "Nenhuma oferta corresponde aos seus filtros.",
    "seoDesc": "Mercado de jogadores Mythoris: veja ofertas, procure itens e compare preços.",
    "prev": "Anterior",
    "next": "Seguinte",
    "page": "Página {p} de {n}",
    "buyHint": "Compre no jogo: /market",
    "rarities": {
      "common": "Comum",
      "uncommon": "Incomum",
      "rare": "Raro",
      "epic": "Épico",
      "legendary": "Lendário",
      "mythic": "Mítico",
      "godly": "Divino",
      "superior": "Superior"
    },
    "inLessThanHour": "< 1 h",
    "hoursLeft": "{n} h",
    "daysLeft": "{n} d"
  },
  "weekly": {
    "title": "Classificação semanal",
    "intro": "Os melhores jogadores da semana em cada categoria. As recompensas dos primeiros lugares são entregues na segunda-feira à meia-noite.",
    "current": "Esta semana",
    "last": "Semana passada",
    "endsIn": "Termina em",
    "days": "d",
    "hours": "h",
    "player": "Jogador",
    "score": "Pontuação",
    "empty": "Ainda não há resultados esta semana.",
    "seoTitle": "Classificação semanal",
    "seoDesc": "Classificação semanal – melhores jogadores da semana",
    "link": "Classificação semanal"
  },
  "dungeons": {
    "title": "Masmorras e raides",
    "intro": "Melhores tempos de grupo em masmorras e raides. A classificação é atualizada a cada poucos minutos.",
    "player": "Jogador",
    "time": "Tempo",
    "clears": "Conclusões",
    "dungeon": "Masmorra",
    "raid": "Raide",
    "empty": "Ainda ninguém concluiu masmorras.",
    "seoTitle": "Melhores tempos em masmorras",
    "seoDesc": "Masmorras – melhores tempos",
    "link": "Masmorras e raides"
  },
  "stats": {
    "achievements": "Conquistas",
    "unlocked": "Concluídas: {n} de {t}",
    "recent": "Obtidas recentemente",
    "title": "Título",
    "discoveries": "Descobertas",
    "discoveriesFound": "{f} de {t} encontradas",
    "museum": "Museu",
    "museumDone": "{d} de {t} exemplares doados",
    "fishing": "Pesca",
    "fishingSummary": "Pescados: {c}, espécies: {s} de {t}",
    "fishingRecords": "Recordes",
    "arena": "Arena",
    "arenaSummary": "Pontuação {r}, vitórias: {w}, derrotas: {l}",
    "novice": "Caminho do Novato",
    "noviceDone": "{d} de {t} metas concluídas",
    "professions": "Profissões",
    "profLevel": "nv. {n}",
    "mounts": "Montarias",
    "pets": "Mascotes",
    "petLevel": "nv. {n}",
    "activePet": "ativa",
    "activity": "Atividade",
    "chartLevel": "Nível",
    "chartPlaytime": "Tempo de jogo (h)",
    "chartMoney": "Dinheiro",
    "chartKills": "Abates",
    "noHistory": "Ainda não há histórico – aparece após o primeiro dia de jogo.",
    "range7": "7 dias",
    "range30": "30 dias",
    "range90": "90 dias",
    "chartAria": "Gráfico: {metric}, de {from} a {to}",
    "wikiAuto": "Auto",
    "wikiAutoNote": "Esta página é gerada automaticamente a partir dos ficheiros do servidor e não pode ser editada manualmente."
  },
  "changelog": {
    "kicker": "REGISTO DE ALTERAÇÕES",
    "title": "Novidades em Mythoris",
    "intro": "Alterações e atualizações do servidor.",
    "empty": "Ainda não há entradas.",
    "newEntry": "Nova entrada",
    "editEntry": "Editar entrada",
    "version": "Versão",
    "date": "Data",
    "titleLabel": "Título",
    "items": "Alterações (uma por linha)",
    "seoDesc": "Registo de alterações do servidor MMORPG de Minecraft Mythoris.",
    "needItems": "Adicione um título ou pelo menos uma alteração."
  },
  "account": {
    "kicker": "CONTA",
    "title": "A sua conta",
    "loginPrompt": "Inicie sessão com o Discord para ver o seu perfil de jogador associado ou editar a wiki (se tiver acesso).",
    "loginBtn": "Entrar com o Discord",
    "roleAdmin": "Administrador",
    "roleEditor": "Editor da wiki",
    "roleUser": "Jogador",
    "minecraft": "Conta Minecraft",
    "notLinked": "A sua conta Discord ainda não está associada a uma conta Minecraft. Associe-a no jogo com /discord.",
    "access": "Acesso de edição da wiki",
    "accessIntro": "As pessoas desta lista podem criar e editar páginas da wiki.",
    "discordId": "ID de utilizador do Discord",
    "displayName": "Nome de apresentação",
    "grant": "Conceder acesso",
    "revoke": "Revogar",
    "noEditors": "Ainda ninguém tem acesso.",
    "added": "adicionado",
    "authError": "Falha ao iniciar sessão. Tente novamente.",
    "loggingIn": "A iniciar sessão…",
    "manage": "Gerir wiki e registo de alterações",
    "seoDesc": "Painel de conta Mythoris."
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "O QUE VAI ENCONTRAR",
    "title": "Um mundo com muito para fazer",
    "lede": "Classes, criação de itens e guerras de guildas num só servidor. Comece pelas missões e descubra o resto por si.",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "Classes e árvores de habilidades",
        "text": "Escolha uma classe, evolua a sua personagem e tenha vários perfis numa só conta."
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "Identificações de itens",
        "text": "A mesma espada cai com atributos diferentes. Procure rolagens perfeitas e monte o seu próprio cofre."
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "Profissões",
        "text": "Mineração, corte de madeira, agricultura e pesca dão ingredientes que pode transformar em equipamento."
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "Guildas e territórios",
        "text": "Conquiste terras para a sua guilda, defenda-as em guerras e gere rendimento para o banco da guilda."
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "Exploração e lendas",
        "text": "Descubra lugares, reúna entradas no seu livro de lendas e acompanhe-as com uma bússola."
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "Eventos mundiais",
        "text": "Os chefes surgem por horário para todo o servidor. Quanto mais dano causar, melhor a recompensa."
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "Jogabilidade",
    "discord": "Discord",
    "community": "Comunidade"
  },
  "hero": {
    "eyebrow": "☒ SERVIDOR MMORPG DE MINECRAFT ☒",
    "tagline": "Mythoris é um servidor MMORPG onde sobe de nível a sua personagem, cumpre missões e reúne equipamento cada vez melhor. Sem pressão — jogue ao seu ritmo e enfrente chefes difíceis quando lhe apetecer.",
    "joinLabel": "IP DO SERVIDOR",
    "copy": "COPIAR",
    "btnJoin": "Entre no servidor",
    "btnExplore": "Ver a jogabilidade",
    "statMode": "MODO DE JOGO",
    "statModeValue": "MMORPG",
    "statVersion": "VERSÃO DO MINECRAFT"
  },
  "gameplay": {
    "kicker": "JOGABILIDADE",
    "title": "Como é jogar em Mythoris",
    "p1": "Cumpra missões, ganhe experiência e evolua a sua personagem. Reúna equipamento cada vez melhor enquanto explora e combate chefes.",
    "p2": "Se gosta de arriscar, conheça o vasto sistema de jogos de azar do servidor."
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "Junte-se ao nosso Discord",
    "lede": "É lá que encontra as últimas informações do servidor, anúncios e o resto da comunidade Mythoris.",
    "btnJoin": "ENTRAR NO DISCORD"
  },
  "community": {
    "kicker": "COMUNIDADE",
    "title": "Junte-se a Mythoris",
    "lede": "Copie o endereço do servidor e entre em Mythoris com os restantes jogadores.",
    "btnCopyIp": "COPIAR IP: MYTHORIS.EU",
    "miniPlaceholder": "EM BREVE",
    "miniPlayers": "JOGADORES ONLINE",
    "miniGuilds": "GUILDAS ATIVAS",
    "miniOnline": "SERVIDOR ONLINE",
    "miniOnlineYes": "ONLINE"
  },
  "rules": {
    "kicker": "REGRAS",
    "title": "REGRAS de Mythoris.eu",
    "intro": "Última alteração: 27.10.2026",
    "sections": [
      {
        "heading": "§1. Disposições gerais",
        "items": [
          "Entrar no servidor significa aceitar as regras abaixo e concordar em cumpri-las.",
          "Desconhecer as regras ou não saber da sua existência não isenta de responsabilidade pela sua violação.",
          "A administração tem o direito de punir em situações não previstas nas regras, se as ações prejudicarem o servidor, a sua reputação ou a comunidade.",
          "As regras podem ser alteradas sem aviso prévio.",
          "As regras são propriedade do servidor e é proibido copiá-las."
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "Proibido spam/flood.",
          "Proibido fazer-se passar por outros jogadores e pela administração.",
          "Proibido partilhar informações pessoais de terceiros.",
          "Proibido insultar em excesso, assediar ou usar linguagem imprópria, mesmo com emojis e palavras de conotação vulgar.",
          "O nome de utilizador e a imagem de perfil têm de ser adequados.",
          "Proibidos temas racistas/vulgares/eróticos/religiosos/políticos.",
          "Proibido enviar ficheiros e ligações com temas racistas/vulgares/eróticos/religiosos/pornográficos.",
          "Proibido negociar na vida real.",
          "Proibido promover.",
          "Proibido mencionar a administração.",
          "Proibido citar mensagens que violem as regras.",
          "Proibido transmitir conteúdo antiético ou material que revele informações pessoais de terceiros."
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "Proibido batota/usar mods ou scripts que facilitem o jogo e deem vantagem sobre outros jogadores (incluindo possuí-los) e cooperar com quem os usa. Se não tiver a certeza de que um mod/script é permitido, pergunte a outros jogadores ou crie um ticket de suporte.",
          "Proibidas contas múltiplas.",
          "Proibido promover.",
          "Proibido fazer-se passar por outros jogadores e pela administração.",
          "É proibido explorar erros do servidor/jogo. Todos esses erros têm de ser comunicados à administração; não os comunicar é considerado exploração.",
          "Proibidos nomes de utilizador/skins/acessórios impróprios.",
          "É proibido enviar mensagens vulgares, ofensivas, de tom negativo ou que possam ofender outros utilizadores.",
          "Proibidas ligações não relacionadas com Mythoris.eu .",
          "Proibido partilhar informações pessoais de terceiros.",
          "Proibido spam/flood excessivo e uso de caps lock.",
          "Proibido enviar mensagens com scripts/Tiny Task, etc."
        ]
      },
      {
        "heading": "§4. Punições",
        "lead": "As punições são determinadas pela administração com base na extensão do dano causado e na cooperação com a administração, escolhidas entre as seguintes opções:",
        "items": [
          "Silenciamento: 60 s/5 min/10 min/1 h/1 d/7 d;",
          "Banimento temporário: 3 d/7 d/14 d/30 d;",
          "Banimento permanente;",
          "Outra punição, se as acima não forem adequadas."
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "PACOTES DE RECURSOS",
    "title": "Pacotes de recursos de Mythoris",
    "intro": "Pacotes de recursos oficiais do servidor. Normalmente não precisa de descarregar nada — o servidor envia o pacote automaticamente quando entra. Também pode descarregar os ficheiros manualmente.",
    "loading": "A carregar…",
    "empty": "Nenhum pacote disponível.",
    "error": "Não foi possível carregar a lista de pacotes.",
    "download": "DESCARREGAR",
    "copyUrl": "COPIAR LIGAÇÃO",
    "apiLabel": "API para plugins e launchers",
    "version": "Versão"
  },
  "footer": {
    "copyright": "MYTHORIS NÃO ESTÁ AFILIADO À MOJANG STUDIOS NEM À MICROSOFT.",
    "rules": "REGRAS",
    "packs": "PACOTES DE RECURSOS"
  },
  "toast": "IP DO SERVIDOR COPIADO",
  "discord": {
    "msg": "A levá-lo para o servidor de Discord…",
    "btn": "ABRIR DISCORD MANUALMENTE",
    "fallbackText": "Não funciona? Volte à"
  },
  "shop": {
    "eyebrow": "☒ LOJA DE MYTHORIS ☒",
    "title": "A loja está em construção",
    "msg": "Estamos a trabalhar na loja de Mythoris. Volte em breve — entretanto, veja o site principal ou junte-se ao Discord.",
    "btnHome": "PÁGINA INICIAL",
    "btnDiscord": "DISCORD"
  }
};
