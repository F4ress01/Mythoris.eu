import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "加载中…",
    "waking": "API 服务器正在唤醒——可能需要一分钟。正在自动重试…",
    "retry": "重试",
    "error": "无法加载数据，请稍后再试。",
    "unconfigured": "此功能尚未配置。",
    "rateLimited": "请求过多，请稍等片刻后再试。",
    "forbidden": "你没有执行此操作的权限。",
    "notFound": "未找到。",
    "save": "保存",
    "saving": "保存中…",
    "saved": "已保存。",
    "cancel": "取消",
    "delete": "删除",
    "edit": "编辑",
    "add": "添加",
    "back": "返回",
    "confirmDelete": "确定永久删除吗？此操作无法撤销。",
    "skip": "跳到内容",
    "language": "语言",
    "menu": "菜单",
    "closed": "关闭"
  },
  "wikiAdmin": {
    "title": "游戏数据生成的百科",
    "intro": "页面根据服务器文件自动生成（auto-*）。刷新会请求插件重新发布，通常在一分钟内完成。",
    "refresh": "刷新百科",
    "requested": "已请求刷新。",
    "pending": "插件尚未接收该请求。",
    "handled": "最近处理的请求：{d}",
    "empty": "目前还没有从游戏生成的页面。",
    "page": "页面",
    "updated": "更新时间"
  },
  "nav": {
    "ranking": "排行榜",
    "wiki": "百科",
    "changelog": "更新日志",
    "login": "登录",
    "logout": "退出登录",
    "account": "账号",
    "searchPlaceholder": "玩家名称",
    "searchLabel": "搜索玩家资料",
    "searchBtn": "搜索"
  },
  "profile": {
    "kicker": "玩家资料",
    "missing": "未找到玩家（他至少要进入过一次服务器）。",
    "level": "等级",
    "cls": "职业",
    "rank": "段位",
    "guild": "公会",
    "playtime": "游戏时长",
    "status": "状态",
    "characters": "角色",
    "online": "在线",
    "offline": "离线",
    "seoDesc": "{name} 的 Mythoris 玩家资料：等级、职业、公会和角色。",
    "hours": "小时"
  },
  "ranking": {
    "kicker": "排行榜",
    "title": "顶尖玩家",
    "intro": "排行榜每隔几分钟根据服务器数据刷新。",
    "sortLevel": "按等级",
    "sortPlaytime": "按游戏时长",
    "player": "玩家",
    "level": "等级",
    "cls": "职业",
    "guild": "公会",
    "playtime": "游戏时长",
    "empty": "排行榜中暂无玩家。",
    "seoDesc": "Mythoris 玩家排行榜，按等级和游戏时长排名。",
    "seasonTitle": "公会赛季 #{n}",
    "seasonEnds": "赛季结束时间",
    "seasonPoints": "积分",
    "seasonEmpty": "公会赛季尚未开始——还没有人得分。"
  },
  "wiki": {
    "kicker": "百科",
    "title": "Mythoris 百科",
    "intro": "关于 Mythoris 世界的指南与资料：职业、物品、机制。",
    "searchPlaceholder": "搜索百科…",
    "all": "全部",
    "empty": "暂无百科页面。",
    "noResults": "没有找到内容。",
    "updated": "最后更新",
    "by": "作者",
    "newPage": "新建页面",
    "editPage": "编辑页面",
    "slug": "页面地址（slug：a-z、0-9、-）",
    "category": "分类",
    "titleLabel": "标题",
    "bodyLabel": "内容（Markdown）",
    "preview": "预览",
    "editTab": "编辑",
    "noTranslation": "没有翻译——正在显示其他语言。",
    "slugInvalid": "地址只能包含 a-z、0-9 和连字符（最多 60 个字符）。",
    "needTitle": "请至少用一种语言输入标题。",
    "seoDesc": "Minecraft MMORPG 服务器 Mythoris 的指南与游戏资料。",
    "uncategorized": "其他",
    "allPages": "所有百科页面"
  },
  "market": {
    "nav": "市场",
    "kicker": "市场",
    "title": "玩家市场",
    "intro": "来自服务器的玩家商品，每隔几分钟刷新。只能在游戏内购买和上架物品（命令 /market）。",
    "search": "搜索物品…",
    "category": "分类",
    "allCategories": "全部",
    "rarity": "稀有度",
    "allRarities": "全部",
    "sortLabel": "排序",
    "sortNewest": "最新",
    "sortCheapest": "最便宜",
    "sortExpensive": "最贵",
    "sortEnding": "即将结束",
    "seller": "卖家",
    "price": "价格",
    "expires": "到期",
    "amount": "数量",
    "results": "商品：{n}",
    "empty": "没有符合筛选条件的商品。",
    "seoDesc": "Mythoris 玩家市场：浏览商品、搜索物品并比较价格。",
    "prev": "上一页",
    "next": "下一页",
    "page": "第 {p} 页，共 {n} 页",
    "buyHint": "在游戏内购买：/market",
    "rarities": {
      "common": "普通",
      "uncommon": "优秀",
      "rare": "稀有",
      "epic": "史诗",
      "legendary": "传说",
      "mythic": "神话",
      "godly": "神圣",
      "superior": "卓越"
    },
    "inLessThanHour": "< 1 小时",
    "hoursLeft": "{n} 小时",
    "daysLeft": "{n} 天"
  },
  "weekly": {
    "title": "每周排行榜",
    "intro": "每个分类中本周最强的玩家。前几名的奖励将在周一午夜发放。",
    "current": "本周",
    "last": "上周",
    "endsIn": "剩余时间",
    "days": "天",
    "hours": "小时",
    "player": "玩家",
    "score": "得分",
    "empty": "本周暂无结果。",
    "seoTitle": "每周排行榜",
    "seoDesc": "每周排行榜——本周最强玩家",
    "link": "每周排行榜"
  },
  "dungeons": {
    "title": "地下城与团本",
    "intro": "地下城和团本中队伍的最快通关时间。排行榜每隔几分钟刷新。",
    "player": "玩家",
    "time": "时间",
    "clears": "通关次数",
    "dungeon": "地下城",
    "raid": "团本",
    "empty": "目前还没有人通关地下城。",
    "seoTitle": "地下城最快通关时间",
    "seoDesc": "地下城——最快通关时间",
    "link": "地下城与团本"
  },
  "stats": {
    "achievements": "成就",
    "unlocked": "已完成：{n} / {t}",
    "recent": "最近获得",
    "title": "称号",
    "discoveries": "发现",
    "discoveriesFound": "已找到 {f} / {t}",
    "museum": "博物馆",
    "museumDone": "已捐赠 {d}/{t} 件标本",
    "fishing": "钓鱼",
    "fishingSummary": "已钓到：{c}，物种：{s}/{t}",
    "fishingRecords": "纪录",
    "arena": "竞技场",
    "arenaSummary": "评分 {r}，胜场：{w}，败场：{l}",
    "novice": "新手之路",
    "noviceDone": "已完成 {d}/{t} 个目标",
    "professions": "职业技能",
    "profLevel": "{n} 级",
    "mounts": "坐骑",
    "pets": "宠物",
    "petLevel": "{n} 级",
    "activePet": "使用中",
    "activity": "活跃度",
    "chartLevel": "等级",
    "chartPlaytime": "游戏时长（小时）",
    "chartMoney": "金币",
    "chartKills": "击杀",
    "noHistory": "暂无历史记录——首个游戏日后会显示。",
    "range7": "7 天",
    "range30": "30 天",
    "range90": "90 天",
    "chartAria": "图表：{metric}，从 {from} 到 {to}",
    "wikiAuto": "自动",
    "wikiAutoNote": "此页面根据服务器文件自动生成，无法手动编辑。"
  },
  "changelog": {
    "kicker": "更新日志",
    "title": "Mythoris 的新动态",
    "intro": "服务器的变更与更新。",
    "empty": "暂无条目。",
    "newEntry": "新建条目",
    "editEntry": "编辑条目",
    "version": "版本",
    "date": "日期",
    "titleLabel": "标题",
    "items": "变更内容（每行一条）",
    "seoDesc": "Minecraft MMORPG 服务器 Mythoris 的更新日志。",
    "needItems": "请添加标题或至少一条变更。"
  },
  "account": {
    "kicker": "账号",
    "title": "你的账号",
    "loginPrompt": "使用 Discord 登录，查看已绑定的玩家资料，或编辑百科（需有权限）。",
    "loginBtn": "使用 Discord 登录",
    "roleAdmin": "管理员",
    "roleEditor": "百科编辑",
    "roleUser": "玩家",
    "minecraft": "Minecraft 账号",
    "notLinked": "你的 Discord 账号尚未绑定 Minecraft 账号。请在游戏内使用 /discord 绑定。",
    "access": "百科编辑权限",
    "accessIntro": "此列表中的人可以创建和编辑百科页面。",
    "discordId": "Discord 用户 ID",
    "displayName": "显示名称",
    "grant": "授予权限",
    "revoke": "撤销",
    "noEditors": "目前还没有人拥有权限。",
    "added": "添加于",
    "authError": "登录失败，请重试。",
    "loggingIn": "登录中…",
    "manage": "管理百科和更新日志",
    "seoDesc": "Mythoris 账号面板。"
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "你将发现",
    "title": "一个有很多事可做的世界",
    "lede": "职业、制作和公会战尽在一个服务器。从任务开始，其余的由你自己探索。",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "职业与技能树",
        "text": "选择职业，培养你的角色，并在一个账号下保留多个存档。"
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "物品鉴定",
        "text": "同一把剑掉落时属性各不相同。追逐完美词条，打造属于你的宝库。"
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "生活技能",
        "text": "采矿、伐木、种植和钓鱼会产出可制作成装备的材料。"
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "公会与领地",
        "text": "为你的公会占领土地，在战争中守住它，并为公会银行带来收入。"
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "探索与传说",
        "text": "发现各处地点，在传说册中收集条目，并用指南针追踪它们。"
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "世界事件",
        "text": "首领按时刻表为全服出现。你造成的伤害越多，奖励越好。"
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "玩法",
    "discord": "Discord",
    "community": "社区"
  },
  "hero": {
    "eyebrow": "☒ MINECRAFT MMORPG 服务器 ☒",
    "tagline": "Mythoris 是一个 MMORPG 服务器，你可以提升角色等级、完成任务，并收集越来越好的装备。没有压力——按自己的节奏游玩，想挑战强大的首领时随时出发。",
    "joinLabel": "服务器 IP",
    "copy": "复制",
    "btnJoin": "加入服务器",
    "btnExplore": "观看玩法",
    "statMode": "游戏模式",
    "statModeValue": "MMORPG",
    "statVersion": "MINECRAFT 版本"
  },
  "gameplay": {
    "kicker": "玩法",
    "title": "在 Mythoris 玩起来是什么样",
    "p1": "完成任务、获得经验并培养你的角色。在探索和挑战首领的过程中收集更好的装备。",
    "p2": "如果你喜欢冒险，不妨看看服务器丰富的博彩系统。"
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "加入我们的 Discord",
    "lede": "在那里你可以找到服务器最新信息、公告以及 Mythoris 的其他社区成员。",
    "btnJoin": "加入 DISCORD"
  },
  "community": {
    "kicker": "社区",
    "title": "加入 Mythoris",
    "lede": "复制服务器地址，与其他玩家一起进入 Mythoris。",
    "btnCopyIp": "复制 IP：MYTHORIS.EU",
    "miniPlaceholder": "即将推出",
    "miniPlayers": "在线玩家",
    "miniGuilds": "活跃公会",
    "miniOnline": "服务器在线",
    "miniOnlineYes": "在线"
  },
  "rules": {
    "kicker": "规则",
    "title": "Mythoris.eu 规则",
    "intro": "最后修改：2026年10月27日",
    "sections": [
      {
        "heading": "§1. 总则",
        "items": [
          "加入服务器即表示接受并同意遵守以下规则。",
          "不了解规则或不知道规则存在，并不能免除违反规则的责任。",
          "对于规则未涵盖的情况，若某人的行为损害服务器、其声誉或社区，管理员有权予以处罚。",
          "规则可能随时修改，恕不另行通知。",
          "规则属于服务器财产，禁止复制。"
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "禁止刷屏/灌水。",
          "禁止冒充其他玩家和管理员。",
          "禁止泄露他人的个人信息。",
          "禁止过度辱骂、骚扰或使用不当语言，包括使用表情符号和带有粗俗含义的词语。",
          "用户名和头像必须得体。",
          "禁止种族歧视/粗俗/色情/宗教/政治话题。",
          "禁止发送含有种族歧视/粗俗/色情/宗教/淫秽内容的文件和链接。",
          "禁止现实交易。",
          "禁止推广。",
          "禁止@管理员。",
          "禁止引用违反规则的消息。",
          "禁止直播不道德的内容或泄露他人个人信息的材料。"
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "禁止作弊/使用能让游戏更简单、让你相对其他玩家占优势的模组或脚本（包括持有它们），也禁止与使用者合作。如果不确定某个模组/脚本是否允许，请询问其他玩家或创建支持工单。",
          "禁止使用多个账号。",
          "禁止推广。",
          "禁止冒充其他玩家和管理员。",
          "禁止利用服务器/游戏漏洞。所有此类漏洞都必须报告给管理员；未报告将被视为利用漏洞。",
          "禁止不当的用户名/皮肤/配饰。",
          "禁止发送粗俗、冒犯、带有负面语气或可能冒犯其他用户的消息。",
          "禁止发送与 Mythoris.eu 无关的链接。",
          "禁止泄露他人的个人信息。",
          "禁止过度刷屏/灌水以及使用大写锁定。",
          "禁止使用脚本/Tiny Task 等发送消息。"
        ]
      },
      {
        "heading": "§4. 处罚",
        "lead": "处罚由管理员根据造成的损害程度以及对管理员的配合程度，从以下选项中决定：",
        "items": [
          "禁言：60秒/5分钟/10分钟/1小时/1天/7天；",
          "临时封禁：3天/7天/14天/30天；",
          "永久封禁；",
          "如以上处罚均不适用，则采取其他处罚。"
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "资源包",
    "title": "Mythoris 资源包",
    "intro": "服务器官方资源包。通常无需下载任何内容——你进入服务器时，服务器会自动发送资源包。你也可以手动下载文件。",
    "loading": "加载中…",
    "empty": "没有可用的资源包。",
    "error": "无法加载资源包列表。",
    "download": "下载",
    "copyUrl": "复制链接",
    "apiLabel": "面向插件和启动器的 API",
    "version": "版本"
  },
  "footer": {
    "copyright": "MYTHORIS 与 MOJANG STUDIOS 或微软无关联。",
    "rules": "规则",
    "packs": "资源包"
  },
  "toast": "已复制服务器 IP",
  "discord": {
    "msg": "正在带你前往 Discord 服务器…",
    "btn": "手动打开 DISCORD",
    "fallbackText": "无法跳转？返回"
  },
  "shop": {
    "eyebrow": "☒ MYTHORIS 商店 ☒",
    "title": "商店正在建设中",
    "msg": "我们正在制作 Mythoris 商店。请稍后再来——在此之前，可以看看主站或加入 Discord。",
    "btnHome": "首页",
    "btnDiscord": "DISCORD"
  }
};
