import type { Ui } from "../ui";
import type { HomeText } from "../home";
import type { SiteContent } from "../../content";

export const ui: Ui = {
  "common": {
    "loading": "Memuat…",
    "waking": "Server API sedang bangun – ini bisa memakan waktu hingga satu menit. Mencoba lagi otomatis…",
    "retry": "Coba lagi",
    "error": "Tidak dapat memuat data. Coba lagi nanti.",
    "unconfigured": "Fitur ini belum dikonfigurasi.",
    "rateLimited": "Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.",
    "forbidden": "Anda tidak memiliki izin untuk melakukan ini.",
    "notFound": "Tidak ditemukan.",
    "save": "Simpan",
    "saving": "Menyimpan…",
    "saved": "Tersimpan.",
    "cancel": "Batal",
    "delete": "Hapus",
    "edit": "Ubah",
    "add": "Tambah",
    "back": "Kembali",
    "confirmDelete": "Hapus permanen? Tindakan ini tidak dapat dibatalkan.",
    "skip": "Lompat ke konten",
    "language": "Bahasa",
    "menu": "Menu",
    "closed": "tutup"
  },
  "wikiAdmin": {
    "title": "Wiki dari data game",
    "intro": "Halaman dibuat otomatis dari berkas server (auto-*). Penyegaran meminta plugin menerbitkan ulang – biasanya dalam satu menit.",
    "refresh": "Segarkan wiki",
    "requested": "Penyegaran diminta.",
    "pending": "Plugin belum mengambil permintaan.",
    "handled": "Permintaan terakhir yang diproses: {d}",
    "empty": "Belum ada halaman yang dibuat dari game.",
    "page": "Halaman",
    "updated": "Diperbarui"
  },
  "nav": {
    "ranking": "Peringkat",
    "wiki": "Wiki",
    "changelog": "Catatan perubahan",
    "login": "Masuk",
    "logout": "Keluar",
    "account": "Akun",
    "searchPlaceholder": "Nama pemain",
    "searchLabel": "Cari profil pemain",
    "searchBtn": "Cari"
  },
  "profile": {
    "kicker": "PROFIL PEMAIN",
    "missing": "Pemain tidak ditemukan (harus pernah masuk ke server setidaknya sekali).",
    "level": "Level",
    "cls": "Kelas",
    "rank": "Peringkat",
    "guild": "Guild",
    "playtime": "Waktu bermain",
    "status": "Status",
    "characters": "Karakter",
    "online": "online",
    "offline": "offline",
    "seoDesc": "Profil pemain Mythoris {name}: level, kelas, guild, dan karakter.",
    "hours": "j"
  },
  "ranking": {
    "kicker": "PAPAN PERINGKAT",
    "title": "Pemain teratas",
    "intro": "Papan peringkat diperbarui setiap beberapa menit dari data server.",
    "sortLevel": "Berdasarkan level",
    "sortPlaytime": "Berdasarkan waktu bermain",
    "player": "Pemain",
    "level": "Level",
    "cls": "Kelas",
    "guild": "Guild",
    "playtime": "Waktu bermain",
    "empty": "Belum ada pemain di papan peringkat.",
    "seoDesc": "Papan peringkat pemain Mythoris berdasarkan level dan waktu bermain.",
    "seasonTitle": "Musim guild #{n}",
    "seasonEnds": "Musim berakhir",
    "seasonPoints": "Poin",
    "seasonEmpty": "Musim guild belum dimulai – belum ada yang mencetak poin."
  },
  "wiki": {
    "kicker": "WIKI",
    "title": "Wiki Mythoris",
    "intro": "Panduan dan info tentang dunia Mythoris: kelas, item, mekanik.",
    "searchPlaceholder": "Cari di wiki…",
    "all": "Semua",
    "empty": "Belum ada halaman wiki.",
    "noResults": "Tidak ada yang ditemukan.",
    "updated": "Terakhir diperbarui",
    "by": "oleh",
    "newPage": "Halaman baru",
    "editPage": "Ubah halaman",
    "slug": "Alamat halaman (slug: a-z, 0-9, -)",
    "category": "Kategori",
    "titleLabel": "Judul",
    "bodyLabel": "Isi (Markdown)",
    "preview": "Pratinjau",
    "editTab": "Ubah",
    "noTranslation": "Tidak ada terjemahan – menampilkan bahasa lain.",
    "slugInvalid": "Alamat hanya boleh berisi a-z, 0-9, dan tanda hubung (hingga 60 karakter).",
    "needTitle": "Masukkan judul di setidaknya satu bahasa.",
    "seoDesc": "Panduan dan informasi game untuk server Minecraft MMORPG Mythoris.",
    "uncategorized": "Lainnya",
    "allPages": "Semua halaman wiki"
  },
  "market": {
    "nav": "Pasar",
    "kicker": "PASAR",
    "title": "Pasar pemain",
    "intro": "Penawaran pemain dari server, diperbarui setiap beberapa menit. Anda hanya dapat membeli dan menjual item di dalam game (perintah /market).",
    "search": "Cari item…",
    "category": "Kategori",
    "allCategories": "Semua",
    "rarity": "Kelangkaan",
    "allRarities": "Semua",
    "sortLabel": "Urutkan",
    "sortNewest": "Terbaru",
    "sortCheapest": "Termurah",
    "sortExpensive": "Termahal",
    "sortEnding": "Segera berakhir",
    "seller": "Penjual",
    "price": "Harga",
    "expires": "Berakhir",
    "amount": "Jumlah",
    "results": "Penawaran: {n}",
    "empty": "Tidak ada penawaran yang cocok dengan filter Anda.",
    "seoDesc": "Pasar pemain Mythoris: telusuri penawaran, cari item, dan bandingkan harga.",
    "prev": "Sebelumnya",
    "next": "Berikutnya",
    "page": "Halaman {p} dari {n}",
    "buyHint": "Beli di game: /market",
    "rarities": {
      "common": "Biasa",
      "uncommon": "Tidak biasa",
      "rare": "Langka",
      "epic": "Epik",
      "legendary": "Legendaris",
      "mythic": "Mitos",
      "godly": "Ilahi",
      "superior": "Superior"
    },
    "inLessThanHour": "< 1 j",
    "hoursLeft": "{n} j",
    "daysLeft": "{n} h"
  },
  "weekly": {
    "title": "Peringkat mingguan",
    "intro": "Pemain terbaik minggu ini di setiap kategori. Hadiah untuk peringkat teratas dibagikan hari Senin tengah malam.",
    "current": "Minggu ini",
    "last": "Minggu lalu",
    "endsIn": "Berakhir dalam",
    "days": "h",
    "hours": "j",
    "player": "Pemain",
    "score": "Skor",
    "empty": "Belum ada hasil minggu ini.",
    "seoTitle": "Peringkat mingguan",
    "seoDesc": "Peringkat mingguan – pemain terbaik minggu ini",
    "link": "Peringkat mingguan"
  },
  "dungeons": {
    "title": "Dungeon dan raid",
    "intro": "Waktu terbaik party di dungeon dan raid. Peringkat diperbarui setiap beberapa menit.",
    "player": "Pemain",
    "time": "Waktu",
    "clears": "Penyelesaian",
    "dungeon": "Dungeon",
    "raid": "Raid",
    "empty": "Belum ada dungeon yang diselesaikan.",
    "seoTitle": "Waktu terbaik dungeon",
    "seoDesc": "Dungeon – waktu terbaik",
    "link": "Dungeon dan raid"
  },
  "stats": {
    "achievements": "Pencapaian",
    "unlocked": "Selesai: {n} dari {t}",
    "recent": "Baru diperoleh",
    "title": "Gelar",
    "discoveries": "Penemuan",
    "discoveriesFound": "{f} dari {t} ditemukan",
    "museum": "Museum",
    "museumDone": "{d} dari {t} spesimen didonasikan",
    "fishing": "Memancing",
    "fishingSummary": "Tertangkap: {c}, spesies: {s} dari {t}",
    "fishingRecords": "Rekor",
    "arena": "Arena",
    "arenaSummary": "Peringkat {r}, menang: {w}, kalah: {l}",
    "novice": "Jalan Pemula",
    "noviceDone": "{d} dari {t} tujuan selesai",
    "professions": "Profesi",
    "profLevel": "lv. {n}",
    "mounts": "Tunggangan",
    "pets": "Hewan peliharaan",
    "petLevel": "lv. {n}",
    "activePet": "aktif",
    "activity": "Aktivitas",
    "chartLevel": "Level",
    "chartPlaytime": "Waktu bermain (j)",
    "chartMoney": "Uang",
    "chartKills": "Kill",
    "noHistory": "Belum ada riwayat – muncul setelah hari pertama bermain.",
    "range7": "7 hari",
    "range30": "30 hari",
    "range90": "90 hari",
    "chartAria": "Grafik: {metric}, dari {from} sampai {to}",
    "wikiAuto": "Otomatis",
    "wikiAutoNote": "Halaman ini dibuat otomatis dari berkas server dan tidak dapat diubah secara manual."
  },
  "changelog": {
    "kicker": "CATATAN PERUBAHAN",
    "title": "Yang baru di Mythoris",
    "intro": "Perubahan dan pembaruan server.",
    "empty": "Belum ada entri.",
    "newEntry": "Entri baru",
    "editEntry": "Ubah entri",
    "version": "Versi",
    "date": "Tanggal",
    "titleLabel": "Judul",
    "items": "Perubahan (satu per baris)",
    "seoDesc": "Catatan perubahan server Minecraft MMORPG Mythoris.",
    "needItems": "Tambahkan judul atau setidaknya satu perubahan."
  },
  "account": {
    "kicker": "AKUN",
    "title": "Akun Anda",
    "loginPrompt": "Masuk dengan Discord untuk melihat profil pemain yang terhubung atau mengedit wiki (jika Anda punya akses).",
    "loginBtn": "Masuk dengan Discord",
    "roleAdmin": "Administrator",
    "roleEditor": "Editor wiki",
    "roleUser": "Pemain",
    "minecraft": "Akun Minecraft",
    "notLinked": "Akun Discord Anda belum terhubung ke akun Minecraft. Hubungkan di dalam game dengan /discord.",
    "access": "Akses edit wiki",
    "accessIntro": "Orang di daftar ini dapat membuat dan mengedit halaman wiki.",
    "discordId": "ID pengguna Discord",
    "displayName": "Nama tampilan",
    "grant": "Beri akses",
    "revoke": "Cabut",
    "noEditors": "Belum ada yang memiliki akses.",
    "added": "ditambahkan",
    "authError": "Gagal masuk. Silakan coba lagi.",
    "loggingIn": "Sedang masuk…",
    "manage": "Kelola wiki dan catatan perubahan",
    "seoDesc": "Panel akun Mythoris."
  }
};

export const home: HomeText = {
  "features": {
    "kicker": "YANG AKAN ANDA TEMUKAN",
    "title": "Dunia dengan banyak hal untuk dilakukan",
    "lede": "Kelas, crafting, dan perang guild di satu server. Mulai dari quest dan temukan sisanya sendiri.",
    "items": [
      {
        "icon": "⚔",
        "tone": "red",
        "title": "Kelas dan pohon skill",
        "text": "Pilih kelas, kembangkan karakter Anda, dan simpan beberapa profil dalam satu akun."
      },
      {
        "icon": "◈",
        "tone": "violet",
        "title": "Identifikasi item",
        "text": "Pedang yang sama bisa jatuh dengan statistik berbeda. Buru roll sempurna dan bangun gudang Anda sendiri."
      },
      {
        "icon": "⛏",
        "tone": "amber",
        "title": "Profesi",
        "text": "Menambang, menebang kayu, bertani, dan memancing menghasilkan bahan yang bisa dibuat menjadi perlengkapan."
      },
      {
        "icon": "⚑",
        "tone": "green",
        "title": "Guild dan wilayah",
        "text": "Rebut lahan untuk guild Anda, pertahankan dalam perang, dan hasilkan pemasukan untuk bank guild."
      },
      {
        "icon": "✦",
        "tone": "violet",
        "title": "Eksplorasi dan legenda",
        "text": "Temukan tempat, kumpulkan entri di buku legenda, dan lacak dengan kompas."
      },
      {
        "icon": "☄",
        "tone": "red",
        "title": "Event dunia",
        "text": "Bos muncul sesuai jadwal untuk seluruh server. Semakin banyak damage yang Anda berikan, semakin baik hadiahnya."
      }
    ]
  }
};

export const content: SiteContent = {
  "nav": {
    "gameplay": "Gameplay",
    "discord": "Discord",
    "community": "Komunitas"
  },
  "hero": {
    "eyebrow": "☒ SERVER MINECRAFT MMORPG ☒",
    "tagline": "Mythoris adalah server MMORPG tempat Anda menaikkan level karakter, menyelesaikan quest, dan mengumpulkan perlengkapan yang makin bagus. Tanpa tekanan — mainkan dengan ritme Anda sendiri dan lawan bos tangguh kapan pun Anda mau.",
    "joinLabel": "IP SERVER",
    "copy": "SALIN",
    "btnJoin": "Gabung ke server",
    "btnExplore": "Lihat gameplay",
    "statMode": "MODE GAME",
    "statModeValue": "MMORPG",
    "statVersion": "VERSI MINECRAFT"
  },
  "gameplay": {
    "kicker": "GAMEPLAY",
    "title": "Seperti apa bermain di Mythoris",
    "p1": "Selesaikan quest, dapatkan pengalaman, dan kembangkan karakter Anda. Kumpulkan perlengkapan yang makin bagus saat menjelajah dan melawan bos.",
    "p2": "Jika Anda suka mengambil risiko, lihat sistem judi server yang luas."
  },
  "discordSection": {
    "kicker": "DISCORD",
    "title": "Bergabunglah di Discord kami",
    "lede": "Di sana Anda akan menemukan info terbaru server, pengumuman, dan komunitas Mythoris lainnya.",
    "btnJoin": "GABUNG DI DISCORD"
  },
  "community": {
    "kicker": "KOMUNITAS",
    "title": "Bergabunglah di Mythoris",
    "lede": "Salin alamat server dan masuk ke Mythoris bersama pemain lainnya.",
    "btnCopyIp": "SALIN IP: MYTHORIS.EU",
    "miniPlaceholder": "SEGERA HADIR",
    "miniPlayers": "PEMAIN ONLINE",
    "miniGuilds": "GUILD AKTIF",
    "miniOnline": "SERVER ONLINE",
    "miniOnlineYes": "ONLINE"
  },
  "rules": {
    "kicker": "ATURAN",
    "title": "ATURAN Mythoris.eu",
    "intro": "Perubahan terakhir: 27.10.2026",
    "sections": [
      {
        "heading": "§1. Ketentuan umum",
        "items": [
          "Bergabung dengan server berarti menerima aturan di bawah ini dan setuju untuk mematuhinya.",
          "Tidak mengetahui aturan atau tidak menyadari keberadaannya tidak membebaskan dari tanggung jawab atas pelanggarannya.",
          "Administrasi berhak menghukum seseorang dalam situasi yang tidak diatur dalam aturan, jika tindakannya merugikan server, reputasinya, atau komunitas.",
          "Aturan dapat diubah tanpa pemberitahuan terlebih dahulu.",
          "Aturan adalah milik server dan dilarang menyalinnya."
        ]
      },
      {
        "heading": "§2. Discord",
        "items": [
          "Dilarang spam/flooding.",
          "Dilarang menyamar sebagai pemain lain dan administrasi.",
          "Dilarang membagikan informasi pribadi orang lain.",
          "Dilarang menghina secara berlebihan, melecehkan, atau menggunakan bahasa yang tidak pantas, termasuk lewat emoji dan kata-kata bernuansa vulgar.",
          "Nama pengguna dan foto profil harus pantas.",
          "Dilarang topik rasisme/vulgar/erotis/agama/politik.",
          "Dilarang mengirim berkas dan tautan yang berisi rasisme/vulgar/erotis/agama/pornografi.",
          "Dilarang bertransaksi di dunia nyata.",
          "Dilarang berpromosi.",
          "Dilarang me-mention administrasi.",
          "Dilarang mengutip pesan yang melanggar aturan.",
          "Dilarang menyiarkan konten tidak etis atau materi yang membuka informasi pribadi orang lain."
        ]
      },
      {
        "heading": "§3. Minecraft",
        "items": [
          "Dilarang curang/menggunakan mod atau skrip yang mempermudah permainan dan memberi Anda keuntungan atas pemain lain (termasuk memilikinya) serta bekerja sama dengan orang yang menggunakannya. Jika Anda tidak yakin apakah suatu mod/skrip diizinkan, tanyakan kepada pemain lain atau buat tiket dukungan.",
          "Dilarang memakai banyak akun.",
          "Dilarang berpromosi.",
          "Dilarang menyamar sebagai pemain lain dan administrasi.",
          "Dilarang mengeksploitasi bug server/game. Semua bug tersebut harus dilaporkan kepada administrasi; tidak melaporkannya dianggap eksploitasi.",
          "Dilarang memakai nama pengguna/skin/aksesori yang tidak pantas.",
          "Dilarang mengirim pesan yang vulgar, menyinggung, bernada negatif, atau yang dapat menyinggung pengguna lain.",
          "Dilarang mengirim tautan yang tidak berkaitan dengan Mythoris.eu .",
          "Dilarang membagikan informasi pribadi orang lain.",
          "Dilarang spam/flooding berlebihan dan memakai caps lock.",
          "Dilarang mengirim pesan menggunakan skrip/Tiny Task dan sejenisnya."
        ]
      },
      {
        "heading": "§4. Hukuman",
        "lead": "Hukuman ditentukan oleh administrasi berdasarkan besarnya kerugian yang ditimbulkan dan kerja sama dengan administrasi, dipilih dari opsi berikut:",
        "items": [
          "Mute: 60 dtk/5 mnt/10 mnt/1 j/1 h/7 h;",
          "Ban sementara: 3 h/7 h/14 h/30 h;",
          "Ban permanen;",
          "Hukuman lain, jika hukuman di atas tidak sesuai."
        ]
      }
    ],
    "note": "© 2026 Mythoris.eu"
  },
  "packs": {
    "kicker": "RESOURCE PACK",
    "title": "Resource pack Mythoris",
    "intro": "Resource pack resmi server. Biasanya Anda tidak perlu mengunduh apa pun — server mengirim pack otomatis saat Anda masuk. Anda juga dapat mengunduh berkasnya secara manual.",
    "loading": "Memuat…",
    "empty": "Tidak ada pack yang tersedia.",
    "error": "Tidak dapat memuat daftar pack.",
    "download": "UNDUH",
    "copyUrl": "SALIN TAUTAN",
    "apiLabel": "API untuk plugin dan launcher",
    "version": "Versi"
  },
  "footer": {
    "copyright": "MYTHORIS TIDAK BERAFILIASI DENGAN MOJANG STUDIOS ATAU MICROSOFT.",
    "rules": "ATURAN",
    "packs": "RESOURCE PACK"
  },
  "toast": "IP SERVER DISALIN",
  "discord": {
    "msg": "Mengarahkan Anda ke server Discord…",
    "btn": "BUKA DISCORD SECARA MANUAL",
    "fallbackText": "Tidak berfungsi? Kembali ke"
  },
  "shop": {
    "eyebrow": "☒ TOKO MYTHORIS ☒",
    "title": "Toko sedang dibangun",
    "msg": "Kami sedang mengerjakan toko Mythoris. Kembali lagi nanti — sementara itu, lihat situs utama atau gabung ke Discord.",
    "btnHome": "HALAMAN UTAMA",
    "btnDiscord": "DISCORD"
  }
};
