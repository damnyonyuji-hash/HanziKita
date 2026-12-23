import { KanaGroup, KanaItem, KanaScript, LessonDef } from '../types';

export interface RowMeta {
  rowId: string;
  label: string;
  title: string;
  group: KanaGroup;
  script: KanaScript;
  note: string;
}

// Progressive lesson order per script & group
export const HANZI_BASIC_ROWS = [
  'angka1',
  'angka2',
  'alam',
  'elemen',
  'orang',
  'tubuh',
  'arah',
  'ganti',
  'kerja',
  'umum',
];

export const HANZI_DAKUTEN_ROWS = ['waktu', 'tempat', 'aksi', 'sifat', 'benda'];

export const HANZI_YOON_ROWS = ['rad-alam', 'rad-hewan', 'rad-langit', 'rad-gerak', 'rad-rumah', 'rad-rasa'];

export const PINYIN_BASIC_ROWS = [
  'nada-ma',
  'bpmf',
  'dtnl',
  'gkh',
  'jqx',
  'zhchsh',
  'zcs',
  'vokal',
  'majemuk',
  'sengau',
];

export const PINYIN_DAKUTEN_ROWS = ['p-jqx', 'p-zh', 'p-zcs', 'p-yi'];

export const PINYIN_YOON_ROWS = ['f-ia', 'f-ua', 'f-ue', 'f-an', 'f-ng'];

// Compatibility exports (default to active script helper where needed)
export const BASIC_ROW_ORDER_SEQ = HANZI_BASIC_ROWS;
export const DAKUTEN_ROW_ORDER_SEQ = HANZI_DAKUTEN_ROWS;
export const YOON_ROW_ORDER_SEQ = HANZI_YOON_ROWS;
export const BASIC_ROW_ORDER_RTL = HANZI_BASIC_ROWS;

export const ROW_META: Record<string, RowMeta> = {
  // ===== HANZI BASIC (10 rows x 5 = 50) =====
  angka1: {
    rowId: 'angka1',
    label: '1–5',
    title: 'Angka 1–5',
    group: 'basic',
    script: 'hanzi',
    note: '一 (1), 二 (2), dan 三 (3) ditulis persis sesuai jumlah garis mendatarnya!',
  },
  angka2: {
    rowId: 'angka2',
    label: '6–10',
    title: 'Angka 6–10',
    group: 'basic',
    script: 'hanzi',
    note: '十 (10) berbentuk seperti tanda tambah (+), mudah diingat sebagai angka penuh.',
  },
  alam: {
    rowId: 'alam',
    label: 'alam',
    title: 'Alam Dasar',
    group: 'basic',
    script: 'hanzi',
    note: 'Aksara alam berasal dari piktograf: 山 (gunung) punya 3 puncak, 水 (air) mengalir.',
  },
  elemen: {
    rowId: 'elemen',
    label: 'elem',
    title: 'Elemen & Langit',
    group: 'basic',
    script: 'hanzi',
    note: '木 (pohon) punya cabang dan akar; 天 (langit) adalah 人 dengan garis di atas kepala.',
  },
  orang: {
    rowId: 'orang',
    label: 'orang',
    title: 'Orang & Ukuran',
    group: 'basic',
    script: 'hanzi',
    note: '大 (besar) adalah orang (人) yang merentangkan kedua tangannya lebar-lebar.',
  },
  tubuh: {
    rowId: 'tubuh',
    label: 'tubuh',
    title: 'Tubuh & Indra',
    group: 'basic',
    script: 'hanzi',
    note: '口 (mulut) berbentuk kotak terbuka, 目 (mata) punya dua garis kelopak di dalam.',
  },
  arah: {
    rowId: 'arah',
    label: 'arah',
    title: 'Arah & Posisi',
    group: 'basic',
    script: 'hanzi',
    note: '上 (atas) menunjuk ke atas garis; 下 (bawah) menunjuk ke bawah garis; 中 (tengah).',
  },
  ganti: {
    rowId: 'ganti',
    label: 'ganti',
    title: 'Kata Ganti',
    group: 'basic',
    script: 'hanzi',
    note: '他 (dia laki-laki) dan 她 (dia perempuan) sama-sama dibaca "tā", beda radikal kiri!',
  },
  kerja: {
    rowId: 'kerja',
    label: 'kerja',
    title: 'Kata Kerja Inti',
    group: 'basic',
    script: 'hanzi',
    note: '吃 (makan) dan 喝 (minum) sama-sama memakai radikal 口 (mulut) di sebelah kiri.',
  },
  umum: {
    rowId: 'umum',
    label: 'umum',
    title: 'Kata Dasar Umum',
    group: 'basic',
    script: 'hanzi',
    note: '好 (baik/bagus) menggabungkan 女 (perempuan) dan 子 (anak) — harmoni & kebaikan.',
  },

  // ===== HANZI LANJUTAN / DAKUTEN (5 rows x 5 = 25) =====
  waktu: {
    rowId: 'waktu',
    label: 'waktu',
    title: 'Waktu & Hari',
    group: 'dakuten',
    script: 'hanzi',
    note: '明 (terang/besok) menggabungkan matahari (日) dan bulan (月).',
  },
  tempat: {
    rowId: 'tempat',
    label: 'tmp',
    title: 'Tempat & Sekolah',
    group: 'dakuten',
    script: 'hanzi',
    note: '国 (negara) punya bingkai batas wilayah (囗) yang mengelilingi batu giok (玉).',
  },
  aksi: {
    rowId: 'aksi',
    label: 'aksi',
    title: 'Bahasa & Aksi',
    group: 'dakuten',
    script: 'hanzi',
    note: '说 (berbicara) dan 读 (membaca) sama-sama memakai radikal bicara (讠) di kiri.',
  },
  sifat: {
    rowId: 'sifat',
    label: 'sifat',
    title: 'Kata Sifat',
    group: 'dakuten',
    script: 'hanzi',
    note: '冷 (dingin) punya 2 titik es (冫), sedangkan 热 (panas) punya 4 titik api (灬).',
  },
  benda: {
    rowId: 'benda',
    label: 'benda',
    title: 'Benda & Minuman',
    group: 'dakuten',
    script: 'hanzi',
    note: '茶 (teh) punya radikal rumput/daun (艹) di atas karena berasal dari daun teh.',
  },

  // ===== HANZI RADIKAL / YOON (6 rows x 3 = 18) =====
  'rad-alam': {
    rowId: 'rad-alam',
    label: 'alam',
    title: 'Radikal Alam',
    group: 'yoon',
    script: 'hanzi',
    note: '田 (sawah) terlihat persis seperti petak ladang yang dibagi empat bagian.',
  },
  'rad-hewan': {
    rowId: 'rad-hewan',
    label: 'hewan',
    title: 'Radikal Hewan',
    group: 'yoon',
    script: 'hanzi',
    note: '马 (kuda), 牛 (sapi), dan 鱼 (ikan) sering muncul sebagai komponen aksara lain.',
  },
  'rad-langit': {
    rowId: 'rad-langit',
    label: 'langit',
    title: 'Radikal Cuaca',
    group: 'yoon',
    script: 'hanzi',
    note: '电 (listrik) awalnya berarti petir, mirip bentuk 日 dengan ekor melengkung.',
  },
  'rad-gerak': {
    rowId: 'rad-gerak',
    label: 'gerak',
    title: 'Radikal Gerakan',
    group: 'yoon',
    script: 'hanzi',
    note: '走 (berjalan) dan 跑 (berlari) memakai komponen kaki untuk menunjukkan gerakan.',
  },
  'rad-rumah': {
    rowId: 'rad-rumah',
    label: 'rumah',
    title: 'Aksi Sehari-hari',
    group: 'yoon',
    script: 'hanzi',
    note: '开 (buka) dan 关 (tutup) adalah pasangan lawan kata yang paling sering dipakai.',
  },
  'rad-rasa': {
    rowId: 'rad-rasa',
    label: 'rasa',
    title: 'Perasaan',
    group: 'yoon',
    script: 'hanzi',
    note: '笑 (tertawa) punya radikal bambu di atas seperti mata yang melengkung senang.',
  },

  // ===== PINYIN BASIC (10 rows x 5 = 50) =====
  'nada-ma': {
    rowId: 'nada-ma',
    label: 'nada',
    title: '4 Nada Dasar (ma)',
    group: 'basic',
    script: 'pinyin',
    note: 'Mandarin punya 4 nada utama + nada netral: mā (datar), má (naik), mǎ (turun-naik), mà (turun tajam).',
  },
  bpmf: {
    rowId: 'bpmf',
    label: 'bpmf',
    title: 'Inisial b, p, m, f',
    group: 'basic',
    script: 'pinyin',
    note: 'Huruf "p" diucapkan dengan hembusan udara kuat (aspirasi), berbeda dengan "b".',
  },
  dtnl: {
    rowId: 'dtnl',
    label: 'dtnl',
    title: 'Inisial d, t, n, l',
    group: 'basic',
    script: 'pinyin',
    note: 'Ujung lidah menyentuh belakang gigi atas; "t" selalu dihembuskan lebih kuat.',
  },
  gkh: {
    rowId: 'gkh',
    label: 'gkh',
    title: 'Inisial g, k, h',
    group: 'basic',
    script: 'pinyin',
    note: 'Bunyi "h" Mandarin sedikit lebih berdesis dari pangkal tenggorokan dibanding "h" Indonesia.',
  },
  jqx: {
    rowId: 'jqx',
    label: 'jqx',
    title: 'Inisial j, q, x',
    group: 'basic',
    script: 'pinyin',
    note: 'Lidah datar ke depan: j mirip "c/j", q seperti "ch" berhembus, x seperti "sy" tipis.',
  },
  zhchsh: {
    rowId: 'zhchsh',
    label: 'zh/sh',
    title: 'Inisial zh, ch, sh, r',
    group: 'basic',
    script: 'pinyin',
    note: 'Gulung ujung lidah sedikit ke langit-langit atas untuk menghasilkan bunyi retrofleks.',
  },
  zcs: {
    rowId: 'zcs',
    label: 'zcs',
    title: 'Inisial z, c, s',
    group: 'basic',
    script: 'pinyin',
    note: '"z" berbunyi mirip "dz/tz", sedangkan "c" berbunyi "ts" dengan hembusan udara.',
  },
  vokal: {
    rowId: 'vokal',
    label: 'a–u',
    title: 'Vokal Tunggal',
    group: 'basic',
    script: 'pinyin',
    note: 'Mandarin punya 6 vokal tunggal: a, o, e, i, u, dan ü (bibir membulat ucap "i").',
  },
  majemuk: {
    rowId: 'majemuk',
    label: 'dift',
    title: 'Final Majemuk',
    group: 'basic',
    script: 'pinyin',
    note: 'Gabungan dua vokal diucapkan menyatu dalam satu ketukan nada yang mulus.',
  },
  sengau: {
    rowId: 'sengau',
    label: 'ng/n',
    title: 'Final Sengau (n/ng)',
    group: 'basic',
    script: 'pinyin',
    note: 'Akhiran "-n" menutup di depan (gigi), sedangkan "-ng" bergetar di belakang rongga mulut.',
  },

  // ===== PINYIN PASANGAN NADA / DAKUTEN (4 rows x 5 = 20) =====
  'p-jqx': {
    rowId: 'p-jqx',
    label: 'j/q/x',
    title: 'Kontras j, q, x',
    group: 'dakuten',
    script: 'pinyin',
    note: 'Selalu ucapkan j, q, x dengan senyum tipis; huruf "u" sesudahnya dibaca "ü".',
  },
  'p-zh': {
    rowId: 'p-zh',
    label: 'zh/sh',
    title: 'Kontras zh, ch, sh',
    group: 'dakuten',
    script: 'pinyin',
    note: 'Bedakan "zhī" (tahu) dengan "zī" — zh menggulung lidah, z datar di belakang gigi.',
  },
  'p-zcs': {
    rowId: 'p-zcs',
    label: 'z/c/s',
    title: 'Kontras z, c, s',
    group: 'dakuten',
    script: 'pinyin',
    note: 'Latih hembusan "c" (ts) agar terdengar jelas berbeda dari "z" dan "s".',
  },
  'p-yi': {
    rowId: 'p-yi',
    label: 'yi',
    title: '4 Nada Seri "yi"',
    group: 'dakuten',
    script: 'pinyin',
    note: 'Perbedaan nada mengubah arti total: yī (satu), yí (pindah), yǐ (kursi), yì (arti).',
  },

  // ===== PINYIN FINAL LANJUT / YOON (5 rows x 3 = 15) =====
  'f-ia': {
    rowId: 'f-ia',
    label: 'ia/ie',
    title: 'Final ia, ie, iao',
    group: 'yoon',
    script: 'pinyin',
    note: 'Final diawali "i" meluncur cepat ke vokal utama: xià, xiě, xiào.',
  },
  'f-ua': {
    rowId: 'f-ua',
    label: 'ua/uo',
    title: 'Final ua, uo, uai',
    group: 'yoon',
    script: 'pinyin',
    note: 'Final diawali "u" dimulai dengan bibir membulat: huā, duō, kuài.',
  },
  'f-ue': {
    rowId: 'f-ue',
    label: 'ü',
    title: 'Final ü, üe, ün',
    group: 'yoon',
    script: 'pinyin',
    note: 'Setelah y, j, q, x, titik dua pada "ü" dihilangkan (yuè tetap dibaca üe).',
  },
  'f-an': {
    rowId: 'f-an',
    label: 'ian',
    title: 'Final ian, uan, üan',
    group: 'yoon',
    script: 'pinyin',
    note: 'Pada "ian", vokal "a" terdengar sedikit mirip "e" lembut (tiān ≈ tyen).',
  },
  'f-ng': {
    rowId: 'f-ng',
    label: 'iang',
    title: 'Final iang, uang, iong',
    group: 'yoon',
    script: 'pinyin',
    note: 'Akhiran sengau "-ng" membuat bunyi terasa penuh dan bergema.',
  },
};

const RAW_ITEMS: KanaItem[] = [
  // ===== HANZI BASIC (50) =====
  // angka1
  { id: 'hanzi:angka1:一', char: '一', romaji: 'yī', meaning: 'satu', tone: 1, script: 'hanzi', group: 'basic', rowId: 'angka1', colIndex: 0, exampleWord: '一个', exampleReading: 'yí gè', exampleMeaning: 'satu buah', tip: 'Satu garis mendatar saja — melambangkan angka 1.' },
  { id: 'hanzi:angka1:二', char: '二', romaji: 'èr', meaning: 'dua', tone: 4, script: 'hanzi', group: 'basic', rowId: 'angka1', colIndex: 1, exampleWord: '二月', exampleReading: 'èr yuè', exampleMeaning: 'bulan Februari', tip: 'Dua garis mendatar; garis atas sedikit lebih pendek dari bawah.' },
  { id: 'hanzi:angka1:三', char: '三', romaji: 'sān', meaning: 'tiga', tone: 1, script: 'hanzi', group: 'basic', rowId: 'angka1', colIndex: 2, exampleWord: '三天', exampleReading: 'sān tiān', exampleMeaning: 'tiga hari', tip: 'Tiga garis mendatar, garis tengah paling pendek.' },
  { id: 'hanzi:angka1:四', char: '四', romaji: 'sì', meaning: 'empat', tone: 4, script: 'hanzi', group: 'basic', rowId: 'angka1', colIndex: 3, exampleWord: '四个', exampleReading: 'sì gè', exampleMeaning: 'empat buah', tip: 'Kotak tertutup seperti jendela dengan dua tirai di dalamnya.' },
  { id: 'hanzi:angka1:五', char: '五', romaji: 'wǔ', meaning: 'lima', tone: 3, script: 'hanzi', group: 'basic', rowId: 'angka1', colIndex: 4, exampleWord: '五月', exampleReading: 'wǔ yuè', exampleMeaning: 'bulan Mei', tip: 'Bayangkan siluet angka 5 bersudut tegas dengan garis atas dan bawah.' },

  // angka2
  { id: 'hanzi:angka2:六', char: '六', romaji: 'liù', meaning: 'enam', tone: 4, script: 'hanzi', group: 'basic', rowId: 'angka2', colIndex: 0, exampleWord: '六点', exampleReading: 'liù diǎn', exampleMeaning: 'jam enam', tip: 'Titik di atas atap datar dengan dua kaki terbuka.' },
  { id: 'hanzi:angka2:七', char: '七', romaji: 'qī', meaning: 'tujuh', tone: 1, script: 'hanzi', group: 'basic', rowId: 'angka2', colIndex: 1, exampleWord: '七天', exampleReading: 'qī tiān', exampleMeaning: 'tujuh hari', tip: 'Mirip angka 7 terbalik yang ujung bawahnya melengkung ke kanan.' },
  { id: 'hanzi:angka2:八', char: '八', romaji: 'bā', meaning: 'delapan', tone: 1, script: 'hanzi', group: 'basic', rowId: 'angka2', colIndex: 2, exampleWord: '八月', exampleReading: 'bā yuè', exampleMeaning: 'bulan Agustus', tip: 'Dua goresan miring terbuka seperti kumis atau atap tenda.' },
  { id: 'hanzi:angka2:九', char: '九', romaji: 'jiǔ', meaning: 'sembilan', tone: 3, script: 'hanzi', group: 'basic', rowId: 'angka2', colIndex: 3, exampleWord: '九点', exampleReading: 'jiǔ diǎn', exampleMeaning: 'jam sembilan', tip: 'Mirip huruf "n" kecil yang ekornya mengait ke atas.' },
  { id: 'hanzi:angka2:十', char: '十', romaji: 'shí', meaning: 'sepuluh', tone: 2, script: 'hanzi', group: 'basic', rowId: 'angka2', colIndex: 4, exampleWord: '十月', exampleReading: 'shí yuè', exampleMeaning: 'bulan Oktober', tip: 'Persis tanda tambah (+) — garis mendatar lalu garis tegak.' },

  // alam
  { id: 'hanzi:alam:日', char: '日', romaji: 'rì', meaning: 'matahari / hari', tone: 4, script: 'hanzi', group: 'basic', rowId: 'alam', colIndex: 0, exampleWord: '生日', exampleReading: 'shēng rì', exampleMeaning: 'ulang tahun', tip: 'Bentuk jendela bercahaya tempat sinar matahari masuk.' },
  { id: 'hanzi:alam:月', char: '月', romaji: 'yuè', meaning: 'bulan', tone: 4, script: 'hanzi', group: 'basic', rowId: 'alam', colIndex: 1, exampleWord: '一月', exampleReading: 'yī yuè', exampleMeaning: 'bulan Januari', tip: 'Bentuk bulan sabit tinggi dengan dua garis tipis di dalamnya.' },
  { id: 'hanzi:alam:水', char: '水', romaji: 'shuǐ', meaning: 'air', tone: 3, script: 'hanzi', group: 'basic', rowId: 'alam', colIndex: 2, exampleWord: '喝水', exampleReading: 'hē shuǐ', exampleMeaning: 'minum air', tip: 'Satu aliran tegak di tengah dengan percikan air di kiri dan kanan.' },
  { id: 'hanzi:alam:火', char: '火', romaji: 'huǒ', meaning: 'api', tone: 3, script: 'hanzi', group: 'basic', rowId: 'alam', colIndex: 3, exampleWord: '火车', exampleReading: 'huǒ chē', exampleMeaning: 'kereta api', tip: 'Seperti orang (人) dengan dua percikan bara api di sampingnya.' },
  { id: 'hanzi:alam:山', char: '山', romaji: 'shān', meaning: 'gunung', tone: 1, script: 'hanzi', group: 'basic', rowId: 'alam', colIndex: 4, exampleWord: '爬山', exampleReading: 'pá shān', exampleMeaning: 'mendaki gunung', tip: 'Tiga puncak pegunungan berdiri berdampingan di atas tanah.' },

  // elemen
  { id: 'hanzi:elemen:木', char: '木', romaji: 'mù', meaning: 'pohon / kayu', tone: 4, script: 'hanzi', group: 'basic', rowId: 'elemen', colIndex: 0, exampleWord: '木头', exampleReading: 'mù tou', exampleMeaning: 'kayu', tip: 'Batang tegak, dahan mendatar, dan akar menjuntai ke kiri-kanan.' },
  { id: 'hanzi:elemen:土', char: '土', romaji: 'tǔ', meaning: 'tanah', tone: 3, script: 'hanzi', group: 'basic', rowId: 'elemen', colIndex: 1, exampleWord: '土豆', exampleReading: 'tǔ dòu', exampleMeaning: 'kentang', tip: 'Tunas kecil tumbuh di atas garis tanah yang lebar.' },
  { id: 'hanzi:elemen:天', char: '天', romaji: 'tiān', meaning: 'langit / hari', tone: 1, script: 'hanzi', group: 'basic', rowId: 'elemen', colIndex: 2, exampleWord: '今天', exampleReading: 'jīn tiān', exampleMeaning: 'hari ini', tip: 'Aksara 大 (besar/orang) dengan garis langit luas di atas kepalanya.' },
  { id: 'hanzi:elemen:雨', char: '雨', romaji: 'yǔ', meaning: 'hujan', tone: 3, script: 'hanzi', group: 'basic', rowId: 'elemen', colIndex: 3, exampleWord: '下雨', exampleReading: 'xià yǔ', exampleMeaning: 'turun hujan', tip: 'Bingkai jendela dengan 4 titik tetesan air hujan di dalamnya.' },
  { id: 'hanzi:elemen:风', char: '风', romaji: 'fēng', meaning: 'angin', tone: 1, script: 'hanzi', group: 'basic', rowId: 'elemen', colIndex: 4, exampleWord: '大风', exampleReading: 'dà fēng', exampleMeaning: 'angin kencang', tip: 'Bingkai berhembus ke kanan dengan tanda silang seperti pusaran angin.' },

  // orang
  { id: 'hanzi:orang:人', char: '人', romaji: 'rén', meaning: 'orang', tone: 2, script: 'hanzi', group: 'basic', rowId: 'orang', colIndex: 0, exampleWord: '中国人', exampleReading: 'zhōng guó rén', exampleMeaning: 'orang Tiongkok', tip: 'Seperti dua kaki manusia sedang melangkah berjalan.' },
  { id: 'hanzi:orang:大', char: '大', romaji: 'dà', meaning: 'besar', tone: 4, script: 'hanzi', group: 'basic', rowId: 'orang', colIndex: 1, exampleWord: '大学', exampleReading: 'dà xué', exampleMeaning: 'universitas', tip: 'Orang (人) yang merentangkan kedua tangannya selebar mungkin.' },
  { id: 'hanzi:orang:小', char: '小', romaji: 'xiǎo', meaning: 'kecil', tone: 3, script: 'hanzi', group: 'basic', rowId: 'orang', colIndex: 2, exampleWord: '小学', exampleReading: 'xiǎo xué', exampleMeaning: 'SD', tip: 'Satu garis kecil di tengah diapit dua titik mungil.' },
  { id: 'hanzi:orang:女', char: '女', romaji: 'nǚ', meaning: 'perempuan', tone: 3, script: 'hanzi', group: 'basic', rowId: 'orang', colIndex: 3, exampleWord: '女儿', exampleReading: 'nǚ ér', exampleMeaning: 'anak perempuan', tip: 'Siluet sosok perempuan yang anggun dengan garis bahu lebar.' },
  { id: 'hanzi:orang:子', char: '子', romaji: 'zǐ', meaning: 'anak', tone: 3, script: 'hanzi', group: 'basic', rowId: 'orang', colIndex: 4, exampleWord: '儿子', exampleReading: 'ér zi', exampleMeaning: 'anak laki-laki', tip: 'Bayangkan bayi dibedong dengan kedua tangan terbuka.' },

  // tubuh
  { id: 'hanzi:tubuh:口', char: '口', romaji: 'kǒu', meaning: 'mulut', tone: 3, script: 'hanzi', group: 'basic', rowId: 'tubuh', colIndex: 0, exampleWord: '入口', exampleReading: 'rù kǒu', exampleMeaning: 'pintu masuk', tip: 'Bentuk kotak terbuka seperti mulut saat mengucapkan "O".' },
  { id: 'hanzi:tubuh:手', char: '手', romaji: 'shǒu', meaning: 'tangan', tone: 3, script: 'hanzi', group: 'basic', rowId: 'tubuh', colIndex: 1, exampleWord: '手机', exampleReading: 'shǒu jī', exampleMeaning: 'ponsel / HP', tip: 'Tiga garis melintang seperti jari-jari tangan yang terbuka.' },
  { id: 'hanzi:tubuh:目', char: '目', romaji: 'mù', meaning: 'mata', tone: 4, script: 'hanzi', group: 'basic', rowId: 'tubuh', colIndex: 2, exampleWord: '目的', exampleReading: 'mù dì', exampleMeaning: 'tujuan', tip: 'Bentuk mata yang diputar berdiri dengan dua garis pupil di dalam.' },
  { id: 'hanzi:tubuh:耳', char: '耳', romaji: 'ěr', meaning: 'telinga', tone: 3, script: 'hanzi', group: 'basic', rowId: 'tubuh', colIndex: 3, exampleWord: '耳朵', exampleReading: 'ěr duo', exampleMeaning: 'telinga', tip: 'Terlihat seperti garis lekuk daun telinga dilihat dari samping.' },
  { id: 'hanzi:tubuh:心', char: '心', romaji: 'xīn', meaning: 'hati / jantung', tone: 1, script: 'hanzi', group: 'basic', rowId: 'tubuh', colIndex: 4, exampleWord: '开心', exampleReading: 'kāi xīn', exampleMeaning: 'senang / gembira', tip: 'Satu lengkungan seperti mangkuk hati dengan tiga titik detak.' },

  // arah
  { id: 'hanzi:arah:上', char: '上', romaji: 'shàng', meaning: 'atas', tone: 4, script: 'hanzi', group: 'basic', rowId: 'arah', colIndex: 0, exampleWord: '上午', exampleReading: 'shàng wǔ', exampleMeaning: 'pagi hari', tip: 'Tanda penunjuk berdiri DI ATAS garis dasar.' },
  { id: 'hanzi:arah:下', char: '下', romaji: 'xià', meaning: 'bawah', tone: 4, script: 'hanzi', group: 'basic', rowId: 'arah', colIndex: 1, exampleWord: '下午', exampleReading: 'xià wǔ', exampleMeaning: 'sore hari', tip: 'Tanda penunjuk menggantung DI BAWAH garis dasar.' },
  { id: 'hanzi:arah:左', char: '左', romaji: 'zuǒ', meaning: 'kiri', tone: 3, script: 'hanzi', group: 'basic', rowId: 'arah', colIndex: 2, exampleWord: '左边', exampleReading: 'zuǒ bian', exampleMeaning: 'sebelah kiri', tip: 'Di bagian bawahnya ada bentuk huruf 工 (pekerjaan).' },
  { id: 'hanzi:arah:右', char: '右', romaji: 'yòu', meaning: 'kanan', tone: 4, script: 'hanzi', group: 'basic', rowId: 'arah', colIndex: 3, exampleWord: '右边', exampleReading: 'yòu bian', exampleMeaning: 'sebelah kanan', tip: 'Di bawahnya ada 口 (mulut) — ingat tangan kanan untuk makan!' },
  { id: 'hanzi:arah:中', char: '中', romaji: 'zhōng', meaning: 'tengah', tone: 1, script: 'hanzi', group: 'basic', rowId: 'arah', colIndex: 4, exampleWord: '中国', exampleReading: 'zhōng guó', exampleMeaning: 'Tiongkok', tip: 'Kotak yang dibelah tepat di TENGAH oleh satu garis tegak.' },

  // ganti
  { id: 'hanzi:ganti:我', char: '我', romaji: 'wǒ', meaning: 'saya', tone: 3, script: 'hanzi', group: 'basic', rowId: 'ganti', colIndex: 0, exampleWord: '我们', exampleReading: 'wǒ men', exampleMeaning: 'kami / kita', tip: 'Salah satu aksara paling sering muncul di percakapan Mandarin.' },
  { id: 'hanzi:ganti:你', char: '你', romaji: 'nǐ', meaning: 'kamu', tone: 3, script: 'hanzi', group: 'basic', rowId: 'ganti', colIndex: 1, exampleWord: '你好', exampleReading: 'nǐ hǎo', exampleMeaning: 'halo', tip: 'Memiliki radikal orang (亻) di sebelah kiri.' },
  { id: 'hanzi:ganti:他', char: '他', romaji: 'tā', meaning: 'dia (laki-laki)', tone: 1, script: 'hanzi', group: 'basic', rowId: 'ganti', colIndex: 2, exampleWord: '他们', exampleReading: 'tā men', exampleMeaning: 'mereka', tip: 'Radikal orang (亻) + 也 = dia laki-laki.' },
  { id: 'hanzi:ganti:她', char: '她', romaji: 'tā', meaning: 'dia (perempuan)', tone: 1, script: 'hanzi', group: 'basic', rowId: 'ganti', colIndex: 3, exampleWord: '她们', exampleReading: 'tā men', exampleMeaning: 'mereka (pr)', tip: 'Radikal perempuan (女) + 也 = dia perempuan.' },
  { id: 'hanzi:ganti:们', char: '们', romaji: 'men', meaning: 'penanda jamak', tone: 5, script: 'hanzi', group: 'basic', rowId: 'ganti', colIndex: 4, exampleWord: '朋友', exampleReading: 'péng you', exampleMeaning: 'teman', tip: 'Radikal orang (亻) + pintu (门) — banyak orang (jamak).' },

  // kerja
  { id: 'hanzi:kerja:去', char: '去', romaji: 'qù', meaning: 'pergi', tone: 4, script: 'hanzi', group: 'basic', rowId: 'kerja', colIndex: 0, exampleWord: '去学校', exampleReading: 'qù xué xiào', exampleMeaning: 'pergi ke sekolah', tip: 'Tanah (土) di atas segitiga kecil — melangkah pergi.' },
  { id: 'hanzi:kerja:来', char: '来', romaji: 'lái', meaning: 'datang', tone: 2, script: 'hanzi', group: 'basic', rowId: 'kerja', colIndex: 1, exampleWord: '回来', exampleReading: 'huí lái', exampleMeaning: 'kembali / pulang', tip: 'Mirip pohon (木) yang membawa dua butir biji datang.' },
  { id: 'hanzi:kerja:吃', char: '吃', romaji: 'chī', meaning: 'makan', tone: 1, script: 'hanzi', group: 'basic', rowId: 'kerja', colIndex: 2, exampleWord: '吃饭', exampleReading: 'chī fàn', exampleMeaning: 'makan nasi', tip: 'Radikal mulut (口) di kiri menandakan aktivitas makan.' },
  { id: 'hanzi:kerja:喝', char: '喝', romaji: 'hē', meaning: 'minum', tone: 1, script: 'hanzi', group: 'basic', rowId: 'kerja', colIndex: 3, exampleWord: '喝茶', exampleReading: 'hē chá', exampleMeaning: 'minum teh', tip: 'Juga memakai radikal mulut (口) di kiri, lebih kompleks dari 吃.' },
  { id: 'hanzi:kerja:看', char: '看', romaji: 'kàn', meaning: 'melihat', tone: 4, script: 'hanzi', group: 'basic', rowId: 'kerja', colIndex: 4, exampleWord: '看书', exampleReading: 'kàn shū', exampleMeaning: 'membaca buku', tip: 'Tangan (手) di atas mata (目) — seperti meneduhkan mata untuk melihat!' },

  // umum
  { id: 'hanzi:umum:好', char: '好', romaji: 'hǎo', meaning: 'baik / bagus', tone: 3, script: 'hanzi', group: 'basic', rowId: 'umum', colIndex: 0, exampleWord: '很好', exampleReading: 'hěn hǎo', exampleMeaning: 'sangat bagus', tip: 'Gabungan 女 (perempuan) dan 子 (anak) melambangkan hal baik.' },
  { id: 'hanzi:umum:不', char: '不', romaji: 'bù', meaning: 'tidak', tone: 4, script: 'hanzi', group: 'basic', rowId: 'umum', colIndex: 1, exampleWord: '不是', exampleReading: 'bú shì', exampleMeaning: 'bukan', tip: 'Satu garis mendatar dengan tiga cabang turun ke bawah.' },
  { id: 'hanzi:umum:是', char: '是', romaji: 'shì', meaning: 'adalah / ya', tone: 4, script: 'hanzi', group: 'basic', rowId: 'umum', colIndex: 2, exampleWord: '是的', exampleReading: 'shì de', exampleMeaning: 'ya, betul', tip: 'Matahari (日) di atas garis lurus — sesuatu yang jelas dan benar.' },
  { id: 'hanzi:umum:有', char: '有', romaji: 'yǒu', meaning: 'punya / ada', tone: 3, script: 'hanzi', group: 'basic', rowId: 'umum', colIndex: 3, exampleWord: '有钱', exampleReading: 'yǒu qián', exampleMeaning: 'punya uang', tip: 'Tangan memegang sepotong daging/bulan (月) = memiliki.' },
  { id: 'hanzi:umum:在', char: '在', romaji: 'zài', meaning: 'berada di', tone: 4, script: 'hanzi', group: 'basic', rowId: 'umum', colIndex: 4, exampleWord: '在家', exampleReading: 'zài jiā', exampleMeaning: 'di rumah', tip: 'Ada komponen 土 (tanah) di dalamnya — berada di suatu tempat.' },

  // ===== HANZI LANJUTAN / DAKUTEN (25) =====
  // waktu
  { id: 'hanzi:waktu:年', char: '年', romaji: 'nián', meaning: 'tahun', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'waktu', colIndex: 0, exampleWord: '今年', exampleReading: 'jīn nián', exampleMeaning: 'tahun ini', tip: 'Melambangkan hasil panen padi sekali dalam setahun.' },
  { id: 'hanzi:waktu:今', char: '今', romaji: 'jīn', meaning: 'sekarang / ini', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'waktu', colIndex: 1, exampleWord: '今天', exampleReading: 'jīn tiān', exampleMeaning: 'hari ini', tip: 'Atap segitiga lebar menaungi titik dan garis miring.' },
  { id: 'hanzi:waktu:明', char: '明', romaji: 'míng', meaning: 'terang / besok', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'waktu', colIndex: 2, exampleWord: '明天', exampleReading: 'míng tiān', exampleMeaning: 'besok', tip: 'Matahari (日) + Bulan (月) bersama-sama = sangat terang.' },
  { id: 'hanzi:waktu:早', char: '早', romaji: 'zǎo', meaning: 'pagi / awal', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'waktu', colIndex: 3, exampleWord: '早上', exampleReading: 'zǎo shang', exampleMeaning: 'pagi hari', tip: 'Matahari (日) baru muncul tepat di atas angka sepuluh (十).' },
  { id: 'hanzi:waktu:晚', char: '晚', romaji: 'wǎn', meaning: 'malam / terlambat', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'waktu', colIndex: 4, exampleWord: '晚上', exampleReading: 'wǎn shang', exampleMeaning: 'malam hari', tip: 'Memiliki radikal matahari (日) di kiri saat hari mulai gelap.' },

  // tempat
  { id: 'hanzi:tempat:家', char: '家', romaji: 'jiā', meaning: 'rumah / keluarga', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'tempat', colIndex: 0, exampleWord: '回家', exampleReading: 'huí jiā', exampleMeaning: 'pulang ke rumah', tip: 'Atap rumah (宀) menaungi hewan ternak (豕) di bawahnya.' },
  { id: 'hanzi:tempat:国', char: '国', romaji: 'guó', meaning: 'negara', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'tempat', colIndex: 1, exampleWord: '中国', exampleReading: 'zhōng guó', exampleMeaning: 'Tiongkok', tip: 'Batas wilayah kotak (囗) yang menjaga harta giok (玉) di tengah.' },
  { id: 'hanzi:tempat:学', char: '学', romaji: 'xué', meaning: 'belajar', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'tempat', colIndex: 2, exampleWord: '学生', exampleReading: 'xué shēng', exampleMeaning: 'pelajar / siswa', tip: 'Anak (子) berada di bawah atap belajar dengan tiga titik.' },
  { id: 'hanzi:tempat:校', char: '校', romaji: 'xiào', meaning: 'sekolah', tone: 4, script: 'hanzi', group: 'dakuten', rowId: 'tempat', colIndex: 3, exampleWord: '学校', exampleReading: 'xué xiào', exampleMeaning: 'sekolah', tip: 'Memiliki radikal kayu (木) di kiri — bangunan sekolah zaman dulu.' },
  { id: 'hanzi:tempat:店', char: '店', romaji: 'diàn', meaning: 'toko / kedai', tone: 4, script: 'hanzi', group: 'dakuten', rowId: 'tempat', colIndex: 4, exampleWord: '饭店', exampleReading: 'fàn diàn', exampleMeaning: 'restoran / hotel', tip: 'Atap pelindung terbuka (广) tempat orang berdagang.' },

  // aksi
  { id: 'hanzi:aksi:说', char: '说', romaji: 'shuō', meaning: 'berbicara', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'aksi', colIndex: 0, exampleWord: '说话', exampleReading: 'shuō huà', exampleMeaning: 'berbicara', tip: 'Radikal bahasa/bicara (讠) di sebelah kiri.' },
  { id: 'hanzi:aksi:听', char: '听', romaji: 'tīng', meaning: 'mendengar', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'aksi', colIndex: 1, exampleWord: '听音乐', exampleReading: 'tīng yīn yuè', exampleMeaning: 'mendengar musik', tip: 'Mulut (口) dan kapak (斤) — aksara modern untuk mendengar.' },
  { id: 'hanzi:aksi:读', char: '读', romaji: 'dú', meaning: 'membaca', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'aksi', colIndex: 2, exampleWord: '读书', exampleReading: 'dú shū', exampleMeaning: 'membaca buku', tip: 'Radikal bicara (讠) + 卖 (menjual) — membaca nyaring.' },
  { id: 'hanzi:aksi:写', char: '写', romaji: 'xiě', meaning: 'menulis', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'aksi', colIndex: 3, exampleWord: '写字', exampleReading: 'xiě zì', exampleMeaning: 'menulis aksara', tip: 'Di atas ada penutup datar (冖) seperti meja tulis.' },
  { id: 'hanzi:aksi:买', char: '买', romaji: 'mǎi', meaning: 'membeli', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'aksi', colIndex: 4, exampleWord: '买东西', exampleReading: 'mǎi dōng xi', exampleMeaning: 'berbelanja', tip: 'Bedakan 买 (membeli, nada 3) dengan 卖 (menjual, punya 十 di atas).' },

  // sifat
  { id: 'hanzi:sifat:多', char: '多', romaji: 'duō', meaning: 'banyak', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'sifat', colIndex: 0, exampleWord: '多少', exampleReading: 'duō shao', exampleMeaning: 'berapa banyak', tip: 'Dua bentuk bulan sabit (夕) ditumpuk — jadi banyak!' },
  { id: 'hanzi:sifat:少', char: '少', romaji: 'shǎo', meaning: 'sedikit', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'sifat', colIndex: 1, exampleWord: '很少', exampleReading: 'hěn shǎo', exampleMeaning: 'sangat sedikit', tip: 'Mirip 小 (kecil) dengan satu garis miring memotong.' },
  { id: 'hanzi:sifat:冷', char: '冷', romaji: 'lěng', meaning: 'dingin', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'sifat', colIndex: 2, exampleWord: '很冷', exampleReading: 'hěn lěng', exampleMeaning: 'sangat dingin', tip: 'Dua titik es (冫) di sebelah kiri melambangkan suhu dingin.' },
  { id: 'hanzi:sifat:热', char: '热', romaji: 'rè', meaning: 'panas', tone: 4, script: 'hanzi', group: 'dakuten', rowId: 'sifat', colIndex: 3, exampleWord: '很热', exampleReading: 'hěn rè', exampleMeaning: 'sangat panas', tip: 'Empat titik api (灬) di bagian bawah memanaskan di atasnya.' },
  { id: 'hanzi:sifat:高', char: '高', romaji: 'gāo', meaning: 'tinggi', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'sifat', colIndex: 4, exampleWord: '高兴', exampleReading: 'gāo xìng', exampleMeaning: 'senang / gembira', tip: 'Bentuknya persis seperti menara tinggi bertingkat.' },

  // benda
  { id: 'hanzi:benda:书', char: '书', romaji: 'shū', meaning: 'buku', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'benda', colIndex: 0, exampleWord: '看书', exampleReading: 'kàn shū', exampleMeaning: 'membaca buku', tip: 'Tumpukan buku ringkas dengan garis tegak pengikat.' },
  { id: 'hanzi:benda:茶', char: '茶', romaji: 'chá', meaning: 'teh', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'benda', colIndex: 1, exampleWord: '喝茶', exampleReading: 'hē chá', exampleMeaning: 'minum teh', tip: 'Daun/rumput (艹) di atas orang (人) dan pohon (木).' },
  { id: 'hanzi:benda:米', char: '米', romaji: 'mǐ', meaning: 'beras / nasi', tone: 3, script: 'hanzi', group: 'dakuten', rowId: 'benda', colIndex: 2, exampleWord: '米饭', exampleReading: 'mǐ fàn', exampleMeaning: 'nasi putih', tip: 'Seperti butiran padi menyebar di sekeliling tanda plus.' },
  { id: 'hanzi:benda:车', char: '车', romaji: 'chē', meaning: 'kendaraan / mobil', tone: 1, script: 'hanzi', group: 'dakuten', rowId: 'benda', colIndex: 3, exampleWord: '出租车', exampleReading: 'chū zū chē', exampleMeaning: 'taksi', tip: 'Piktograf sederhana kereta roda zaman kuno.' },
  { id: 'hanzi:benda:门', char: '门', romaji: 'mén', meaning: 'pintu', tone: 2, script: 'hanzi', group: 'dakuten', rowId: 'benda', colIndex: 4, exampleWord: '开门', exampleReading: 'kāi mén', exampleMeaning: 'membuka pintu', tip: 'Bentuk bingkai pintu masuk lengkap dengan satu titik pegangan.' },

  // ===== HANZI RADIKAL / YOON (18) =====
  { id: 'hanzi:rad-alam:石', char: '石', romaji: 'shí', meaning: 'batu', tone: 2, script: 'hanzi', group: 'yoon', rowId: 'rad-alam', colIndex: 0, exampleWord: '石头', exampleReading: 'shí tou', exampleMeaning: 'batu', tip: 'Tebing miring dengan bongkahan batu (口) di bawahnya.' },
  { id: 'hanzi:rad-alam:田', char: '田', romaji: 'tián', meaning: 'sawah / ladang', tone: 2, script: 'hanzi', group: 'yoon', rowId: 'rad-alam', colIndex: 1, exampleWord: '水田', exampleReading: 'shuǐ tián', exampleMeaning: 'sawah basah', tip: 'Persis petak sawah yang terbagi empat kotak.' },
  { id: 'hanzi:rad-alam:禾', char: '禾', romaji: 'hé', meaning: 'padi / biji-bijian', tone: 2, script: 'hanzi', group: 'yoon', rowId: 'rad-alam', colIndex: 2, exampleWord: '禾苗', exampleReading: 'hé miáo', exampleMeaning: 'bibit padi', tip: 'Pohon (木) dengan bulir padi merunduk di puncaknya.' },

  { id: 'hanzi:rad-hewan:马', char: '马', romaji: 'mǎ', meaning: 'kuda', tone: 3, script: 'hanzi', group: 'yoon', rowId: 'rad-hewan', colIndex: 0, exampleWord: '马上', exampleReading: 'mǎ shàng', exampleMeaning: 'segera', tip: 'Bentuk punggung kuda yang melengkung dengan garis dasar.' },
  { id: 'hanzi:rad-hewan:牛', char: '牛', romaji: 'niú', meaning: 'sapi', tone: 2, script: 'hanzi', group: 'yoon', rowId: 'rad-hewan', colIndex: 1, exampleWord: '牛奶', exampleReading: 'niú nǎi', exampleMeaning: 'susu sapi', tip: 'Seperti wajah sapi bertanduk dilihat dari depan.' },
  { id: 'hanzi:rad-hewan:鱼', char: '鱼', romaji: 'yú', meaning: 'ikan', tone: 2, script: 'hanzi', group: 'yoon', rowId: 'rad-hewan', colIndex: 2, exampleWord: '吃鱼', exampleReading: 'chī yú', exampleMeaning: 'makan ikan', tip: 'Kepala, tubuh bersisik kotak (田), dan garis ekor di bawah.' },

  { id: 'hanzi:rad-langit:云', char: '云', romaji: 'yún', meaning: 'awan', tone: 2, script: 'hanzi', group: 'yoon', rowId: 'rad-langit', colIndex: 0, exampleWord: '白云', exampleReading: 'bái yún', exampleMeaning: 'awan putih', tip: 'Dua garis langit (二) dengan gulungan awan di bawahnya.' },
  { id: 'hanzi:rad-langit:电', char: '电', romaji: 'diàn', meaning: 'listrik', tone: 4, script: 'hanzi', group: 'yoon', rowId: 'rad-langit', colIndex: 1, exampleWord: '电话', exampleReading: 'diàn huà', exampleMeaning: 'telepon', tip: 'Mirip 日 dengan ekor petir melesat ke kanan bawah.' },
  { id: 'hanzi:rad-langit:气', char: '气', romaji: 'qì', meaning: 'udara / uap', tone: 4, script: 'hanzi', group: 'yoon', rowId: 'rad-langit', colIndex: 2, exampleWord: '天气', exampleReading: 'tiān qì', exampleMeaning: 'cuaca', tip: 'Garis-garis uap udara yang melayang naik ke atas.' },

  { id: 'hanzi:rad-gerak:走', char: '走', romaji: 'zǒu', meaning: 'berjalan', tone: 3, script: 'hanzi', group: 'yoon', rowId: 'rad-gerak', colIndex: 0, exampleWord: '走路', exampleReading: 'zǒu lù', exampleMeaning: 'berjalan kaki', tip: 'Tanah (土) di atas gambar kaki yang melangkah.' },
  { id: 'hanzi:rad-gerak:跑', char: '跑', romaji: 'pǎo', meaning: 'berlari', tone: 3, script: 'hanzi', group: 'yoon', rowId: 'rad-gerak', colIndex: 1, exampleWord: '跑步', exampleReading: 'pǎo bù', exampleMeaning: 'lari / joging', tip: 'Radikal kaki (足) di kiri menandakan gerak cepat.' },
  { id: 'hanzi:rad-gerak:坐', char: '坐', romaji: 'zuò', meaning: 'duduk', tone: 4, script: 'hanzi', group: 'yoon', rowId: 'rad-gerak', colIndex: 2, exampleWord: '请坐', exampleReading: 'qǐng zuò', exampleMeaning: 'silakan duduk', tip: 'Dua orang (人 人) sedang duduk bersama di atas tanah (土)!' },

  { id: 'hanzi:rad-rumah:开', char: '开', romaji: 'kāi', meaning: 'membuka', tone: 1, script: 'hanzi', group: 'yoon', rowId: 'rad-rumah', colIndex: 0, exampleWord: '开门', exampleReading: 'kāi mén', exampleMeaning: 'buka pintu', tip: 'Seperti dua tangan sedang membuka palang pintu.' },
  { id: 'hanzi:rad-rumah:关', char: '关', romaji: 'guān', meaning: 'menutup', tone: 1, script: 'hanzi', group: 'yoon', rowId: 'rad-rumah', colIndex: 1, exampleWord: '关门', exampleReading: 'guān mén', exampleMeaning: 'tutup pintu', tip: 'Dua titik di atas 天 — seperti palang yang menutup pintu.' },
  { id: 'hanzi:rad-rumah:住', char: '住', romaji: 'zhù', meaning: 'tinggal', tone: 4, script: 'hanzi', group: 'yoon', rowId: 'rad-rumah', colIndex: 2, exampleWord: '住在这儿', exampleReading: 'zhù zài zhèr', exampleMeaning: 'tinggal di sini', tip: 'Radikal orang (亻) + 主 (tuan rumah) = menetap/tinggal.' },

  { id: 'hanzi:rad-rasa:爱', char: '爱', romaji: 'ài', meaning: 'cinta / sayang', tone: 4, script: 'hanzi', group: 'yoon', rowId: 'rad-rasa', colIndex: 0, exampleWord: '爱你', exampleReading: 'ài nǐ', exampleMeaning: 'mencintaimu', tip: 'Di bawahnya ada 友 (teman) — rasa sayang dan kehangatan.' },
  { id: 'hanzi:rad-rasa:笑', char: '笑', romaji: 'xiào', meaning: 'tertawa', tone: 4, script: 'hanzi', group: 'yoon', rowId: 'rad-rasa', colIndex: 1, exampleWord: '笑声', exampleReading: 'xiào shēng', exampleMeaning: 'suara tawa', tip: 'Bagian atas seperti dua mata yang menyipit karena tertawa.' },
  { id: 'hanzi:rad-rasa:哭', char: '哭', romaji: 'kū', meaning: 'menangis', tone: 1, script: 'hanzi', group: 'yoon', rowId: 'rad-rasa', colIndex: 2, exampleWord: '哭了', exampleReading: 'kū le', exampleMeaning: 'sudah menangis', tip: 'Dua kotak (口 口) seperti dua mata sedang meneteskan air mata.' },

  // ===== PINYIN BASIC (50) =====
  // nada-ma
  { id: 'pinyin:nada-ma:mā', char: '妈', romaji: 'mā', meaning: 'ibu', tone: 1, script: 'pinyin', group: 'basic', rowId: 'nada-ma', colIndex: 0, exampleWord: '妈妈', exampleReading: 'mā ma', exampleMeaning: 'ibu / mama', tip: 'Nada 1 (ˉ): tinggi, datar, dan stabil seperti bernyanyi.' },
  { id: 'pinyin:nada-ma:má', char: '麻', romaji: 'má', meaning: 'kebas / rami', tone: 2, script: 'pinyin', group: 'basic', rowId: 'nada-ma', colIndex: 1, exampleWord: '麻烦', exampleReading: 'má fan', exampleMeaning: 'merepotkan', tip: 'Nada 2 (ˊ): naik dari tengah ke atas seperti bertanya "hah?".' },
  { id: 'pinyin:nada-ma:mǎ', char: '马', romaji: 'mǎ', meaning: 'kuda', tone: 3, script: 'pinyin', group: 'basic', rowId: 'nada-ma', colIndex: 2, exampleWord: '马上', exampleReading: 'mǎ shàng', exampleMeaning: 'segera', tip: 'Nada 3 (ˇ): turun rendah lalu sedikit naik kembali.' },
  { id: 'pinyin:nada-ma:mà', char: '骂', romaji: 'mà', meaning: 'memarahi', tone: 4, script: 'pinyin', group: 'basic', rowId: 'nada-ma', colIndex: 3, exampleWord: '骂人', exampleReading: 'mà rén', exampleMeaning: 'memarahi orang', tip: 'Nada 4 (ˋ): jatuh cepat dan tegas dari tinggi ke rendah.' },
  { id: 'pinyin:nada-ma:ma', char: '吗', romaji: 'ma', meaning: 'partikel tanya', tone: 5, script: 'pinyin', group: 'basic', rowId: 'nada-ma', colIndex: 4, exampleWord: '好吗', exampleReading: 'hǎo ma', exampleMeaning: 'bagus tidak?', tip: 'Nada netral: diucapkan singkat, ringan, tanpa penekanan nada.' },

  // bpmf
  { id: 'pinyin:bpmf:bā', char: '八', romaji: 'bā', meaning: 'delapan', tone: 1, script: 'pinyin', group: 'basic', rowId: 'bpmf', colIndex: 0, exampleWord: '八个', exampleReading: 'bā gè', exampleMeaning: 'delapan buah', tip: 'Inisial "b" diucapkan lembut tanpa letupan udara kuat.' },
  { id: 'pinyin:bpmf:pà', char: '怕', romaji: 'pà', meaning: 'takut', tone: 4, script: 'pinyin', group: 'basic', rowId: 'bpmf', colIndex: 1, exampleWord: '害怕', exampleReading: 'hài pà', exampleMeaning: 'merasa takut', tip: 'Inisial "p" selalu diikuti hembusan udara tegas (aspirasi).' },
  { id: 'pinyin:bpmf:mǐ', char: '米', romaji: 'mǐ', meaning: 'beras', tone: 3, script: 'pinyin', group: 'basic', rowId: 'bpmf', colIndex: 2, exampleWord: '米饭', exampleReading: 'mǐ fàn', exampleMeaning: 'nasi putih', tip: 'Inisial "m" sama persis dengan "m" bahasa Indonesia.' },
  { id: 'pinyin:bpmf:fù', char: '父', romaji: 'fù', meaning: 'ayah', tone: 4, script: 'pinyin', group: 'basic', rowId: 'bpmf', colIndex: 3, exampleWord: '父母', exampleReading: 'fù mǔ', exampleMeaning: 'orang tua', tip: 'Inisial "f" diucapkan dengan gigi atas menyentuh bibir bawah.' },
  { id: 'pinyin:bpmf:wǒ', char: '我', romaji: 'wǒ', meaning: 'saya', tone: 3, script: 'pinyin', group: 'basic', rowId: 'bpmf', colIndex: 4, exampleWord: '我们', exampleReading: 'wǒ men', exampleMeaning: 'kami / kita', tip: 'Bunyi "w" membulatkan bibir lembut seperti "w" pada "waktu".' },

  // dtnl
  { id: 'pinyin:dtnl:dà', char: '大', romaji: 'dà', meaning: 'besar', tone: 4, script: 'pinyin', group: 'basic', rowId: 'dtnl', colIndex: 0, exampleWord: '大家', exampleReading: 'dà jiā', exampleMeaning: 'semua orang', tip: 'Inisial "d" lembut tanpa hembusan kuat (mirip "t" halus).' },
  { id: 'pinyin:dtnl:tā', char: '他', romaji: 'tā', meaning: 'dia (lk)', tone: 1, script: 'pinyin', group: 'basic', rowId: 'dtnl', colIndex: 1, exampleWord: '他们', exampleReading: 'tā men', exampleMeaning: 'mereka', tip: 'Inisial "t" punya hembusan udara kuat yang terasa di telapak tangan.' },
  { id: 'pinyin:dtnl:nǐ', char: '你', romaji: 'nǐ', meaning: 'kamu', tone: 3, script: 'pinyin', group: 'basic', rowId: 'dtnl', colIndex: 2, exampleWord: '你好', exampleReading: 'nǐ hǎo', exampleMeaning: 'halo', tip: 'Inisial "n" diucapkan sama dengan bahasa Indonesia.' },
  { id: 'pinyin:dtnl:lái', char: '来', romaji: 'lái', meaning: 'datang', tone: 2, script: 'pinyin', group: 'basic', rowId: 'dtnl', colIndex: 3, exampleWord: '过来', exampleReading: 'guò lái', exampleMeaning: 'kemari', tip: 'Inisial "l" ringan dan jelas dengan ujung lidah menyentuh gusi.' },
  { id: 'pinyin:dtnl:le', char: '了', romaji: 'le', meaning: 'sudah (partikel)', tone: 5, script: 'pinyin', group: 'basic', rowId: 'dtnl', colIndex: 4, exampleWord: '好了', exampleReading: 'hǎo le', exampleMeaning: 'sudah oke', tip: 'Huruf "e" pada "le" dibaca ringan seperti "e" pada "segar".' },

  // gkh
  { id: 'pinyin:gkh:gē', char: '哥', romaji: 'gē', meaning: 'kakak lk', tone: 1, script: 'pinyin', group: 'basic', rowId: 'gkh', colIndex: 0, exampleWord: '哥哥', exampleReading: 'gē ge', exampleMeaning: 'kakak laki-laki', tip: 'Inisial "g" terdengar halus di antara "g" dan "k" tanpa udara.' },
  { id: 'pinyin:gkh:kǒu', char: '口', romaji: 'kǒu', meaning: 'mulut', tone: 3, script: 'pinyin', group: 'basic', rowId: 'gkh', colIndex: 1, exampleWord: '门口', exampleReading: 'mén kǒu', exampleMeaning: 'depan pintu', tip: 'Inisial "k" selalu disertai hembusan napas tegas.' },
  { id: 'pinyin:gkh:hǎo', char: '好', romaji: 'hǎo', meaning: 'baik', tone: 3, script: 'pinyin', group: 'basic', rowId: 'gkh', colIndex: 2, exampleWord: '你好', exampleReading: 'nǐ hǎo', exampleMeaning: 'halo', tip: 'Nada 3 turun rendah dulu lalu naik lembut saat mengucapkan "hǎo".' },
  { id: 'pinyin:gkh:hē', char: '喝', romaji: 'hē', meaning: 'minum', tone: 1, script: 'pinyin', group: 'basic', rowId: 'gkh', colIndex: 3, exampleWord: '喝水', exampleReading: 'hē shuǐ', exampleMeaning: 'minum air', tip: 'Bunyi "e" panjang diucapkan di belakang tenggorokan (mirip "eu").' },
  { id: 'pinyin:gkh:kàn', char: '看', romaji: 'kàn', meaning: 'melihat', tone: 4, script: 'pinyin', group: 'basic', rowId: 'gkh', colIndex: 4, exampleWord: '看见', exampleReading: 'kàn jiàn', exampleMeaning: 'terlihat', tip: 'Ucapkan "k" berhembus diikuti nada 4 jatuh tegas "kàn".' },

  // jqx
  { id: 'pinyin:jqx:jiā', char: '家', romaji: 'jiā', meaning: 'rumah', tone: 1, script: 'pinyin', group: 'basic', rowId: 'jqx', colIndex: 0, exampleWord: '大家', exampleReading: 'dà jiā', exampleMeaning: 'semua orang', tip: 'Inisial "j" diucapkan lembut dengan bibir tersenyum.' },
  { id: 'pinyin:jqx:qī', char: '七', romaji: 'qī', meaning: 'tujuh', tone: 1, script: 'pinyin', group: 'basic', rowId: 'jqx', colIndex: 1, exampleWord: '七点', exampleReading: 'qī diǎn', exampleMeaning: 'jam tujuh', tip: 'Inisial "q" mirip "c/ch" dengan desis udara kuat ke depan.' },
  { id: 'pinyin:jqx:xiǎo', char: '小', romaji: 'xiǎo', meaning: 'kecil', tone: 3, script: 'pinyin', group: 'basic', rowId: 'jqx', colIndex: 2, exampleWord: '小姐', exampleReading: 'xiǎo jie', exampleMeaning: 'nona / mbak', tip: 'Inisial "x" mirip "sy" yang sangat ringan dan tipis.' },
  { id: 'pinyin:jqx:jiào', char: '叫', romaji: 'jiào', meaning: 'bernama / panggil', tone: 4, script: 'pinyin', group: 'basic', rowId: 'jqx', colIndex: 3, exampleWord: '叫什么', exampleReading: 'jiào shén me', exampleMeaning: 'siapa namanya', tip: 'Vokal "iao" meluncur cepat dari i ke a ke o.' },
  { id: 'pinyin:jqx:xué', char: '学', romaji: 'xué', meaning: 'belajar', tone: 2, script: 'pinyin', group: 'basic', rowId: 'jqx', colIndex: 4, exampleWord: '学习', exampleReading: 'xué xí', exampleMeaning: 'belajar', tip: 'Huruf "u" setelah x selalu dibaca "ü" (bibir bulat).' },

  // zhchsh
  { id: 'pinyin:zhchsh:zhōng', char: '中', romaji: 'zhōng', meaning: 'tengah', tone: 1, script: 'pinyin', group: 'basic', rowId: 'zhchsh', colIndex: 0, exampleWord: '中午', exampleReading: 'zhōng wǔ', exampleMeaning: 'tengah hari', tip: 'Gulung ujung lidah ke atas untuk bunyi "zh" (mirip "j" tebal).' },
  { id: 'pinyin:zhchsh:chī', char: '吃', romaji: 'chī', meaning: 'makan', tone: 1, script: 'pinyin', group: 'basic', rowId: 'zhchsh', colIndex: 1, exampleWord: '吃饭', exampleReading: 'chī fàn', exampleMeaning: 'makan nasi', tip: '"ch" seperti "ch" tebal dengan lidah tergulung dan udara keluar.' },
  { id: 'pinyin:zhchsh:shū', char: '书', romaji: 'shū', meaning: 'buku', tone: 1, script: 'pinyin', group: 'basic', rowId: 'zhchsh', colIndex: 2, exampleWord: '书店', exampleReading: 'shū diàn', exampleMeaning: 'toko buku', tip: '"sh" diucapkan seperti "sy" dalam dengan lidah tergulung.' },
  { id: 'pinyin:zhchsh:rén', char: '人', romaji: 'rén', meaning: 'orang', tone: 2, script: 'pinyin', group: 'basic', rowId: 'zhchsh', colIndex: 3, exampleWord: '中国人', exampleReading: 'zhōng guó rén', exampleMeaning: 'orang Tiongkok', tip: '"r" Mandarin tidak bergetar — mirip "r" Inggris lembut.' },
  { id: 'pinyin:zhchsh:shì', char: '是', romaji: 'shì', meaning: 'adalah', tone: 4, script: 'pinyin', group: 'basic', rowId: 'zhchsh', colIndex: 4, exampleWord: '是的', exampleReading: 'shì de', exampleMeaning: 'ya, betul', tip: 'Huruf "i" setelah zh/ch/sh/r tidak berbunyi "ii" penuh, tapi berdengung.' },

  // zcs
  { id: 'pinyin:zcs:zì', char: '字', romaji: 'zì', meaning: 'aksara / huruf', tone: 4, script: 'pinyin', group: 'basic', rowId: 'zcs', colIndex: 0, exampleWord: '汉字', exampleReading: 'hàn zì', exampleMeaning: 'aksara Hanzi', tip: 'Lidah datar di belakang gigi untuk bunyi "z" (mirip "dz").' },
  { id: 'pinyin:zcs:chá', char: '茶', romaji: 'chá', meaning: 'teh', tone: 2, script: 'pinyin', group: 'basic', rowId: 'zcs', colIndex: 1, exampleWord: '绿茶', exampleReading: 'lǜ chá', exampleMeaning: 'teh hijau', tip: 'Ucapkan "chá" naik seperti sedang bertanya "teh?".' },
  { id: 'pinyin:zcs:sì', char: '四', romaji: 'sì', meaning: 'empat', tone: 4, script: 'pinyin', group: 'basic', rowId: 'zcs', colIndex: 2, exampleWord: '四月', exampleReading: 'sì yuè', exampleMeaning: 'bulan April', tip: 'Ucapkan "s" jelas dan datar tanpa menggulung lidah.' },
  { id: 'pinyin:zcs:cài', char: '菜', romaji: 'cài', meaning: 'sayur / masakan', tone: 4, script: 'pinyin', group: 'basic', rowId: 'zcs', colIndex: 3, exampleWord: '中国菜', exampleReading: 'zhōng guó cài', exampleMeaning: 'masakan Tiongkok', tip: 'Inisial "c" berbunyi "ts" tajam dengan hembusan udara.' },
  { id: 'pinyin:zcs:sān', char: '三', romaji: 'sān', meaning: 'tiga', tone: 1, script: 'pinyin', group: 'basic', rowId: 'zcs', colIndex: 4, exampleWord: '三点', exampleReading: 'sān diǎn', exampleMeaning: 'jam tiga', tip: 'Tahan nada datar tinggi pada "sān".' },

  // vokal
  { id: 'pinyin:vokal:ā', char: '啊', romaji: 'ā', meaning: 'ah (seruan)', tone: 1, script: 'pinyin', group: 'basic', rowId: 'vokal', colIndex: 0, exampleWord: '啊好', exampleReading: 'ā hǎo', exampleMeaning: 'oh baik', tip: 'Vokal "a" terbuka lebar seperti "a" pada "apa".' },
  { id: 'pinyin:vokal:ó', char: '哦', romaji: 'ó', meaning: 'oh (kaget)', tone: 2, script: 'pinyin', group: 'basic', rowId: 'vokal', colIndex: 1, exampleWord: '哦真的', exampleReading: 'ó zhēn de', exampleMeaning: 'oh benarkah', tip: 'Vokal "o" dibulatkan dengan bibir agak maju.' },
  { id: 'pinyin:vokal:é', char: '鹅', romaji: 'é', meaning: 'angsa', tone: 2, script: 'pinyin', group: 'basic', rowId: 'vokal', colIndex: 2, exampleWord: '白鹅', exampleReading: 'bái é', exampleMeaning: 'angsa putih', tip: 'Vokal "e" dibaca sedikit mundur mirip "eu".' },
  { id: 'pinyin:vokal:yī', char: '一', romaji: 'yī', meaning: 'satu', tone: 1, script: 'pinyin', group: 'basic', rowId: 'vokal', colIndex: 3, exampleWord: '一起', exampleReading: 'yì qǐ', exampleMeaning: 'bersama-sama', tip: 'Suku kata "i" berdiri sendiri ditulis "yi".' },
  { id: 'pinyin:vokal:wǔ', char: '五', romaji: 'wǔ', meaning: 'lima', tone: 3, script: 'pinyin', group: 'basic', rowId: 'vokal', colIndex: 4, exampleWord: '下午', exampleReading: 'xià wǔ', exampleMeaning: 'sore hari', tip: 'Suku kata "u" berdiri sendiri ditulis "wu".' },

  // majemuk
  { id: 'pinyin:majemuk:ài', char: '爱', romaji: 'ài', meaning: 'cinta', tone: 4, script: 'pinyin', group: 'basic', rowId: 'majemuk', colIndex: 0, exampleWord: '爱好', exampleReading: 'ài hào', exampleMeaning: 'hobi', tip: 'Diftong "ai" meluncur cepat dari "a" ke "i".' },
  { id: 'pinyin:majemuk:mèi', char: '妹', romaji: 'mèi', meaning: 'adik pr', tone: 4, script: 'pinyin', group: 'basic', rowId: 'majemuk', colIndex: 1, exampleWord: '妹妹', exampleReading: 'mèi mei', exampleMeaning: 'adik perempuan', tip: 'Diftong "ei" mirip bunyi "ei" pada "mei".' },
  { id: 'pinyin:majemuk:shuǐ', char: '水', romaji: 'shuǐ', meaning: 'air', tone: 3, script: 'pinyin', group: 'basic', rowId: 'majemuk', colIndex: 2, exampleWord: '水果', exampleReading: 'shuǐ guǒ', exampleMeaning: 'buah-buahan', tip: 'Pada "ui", bunyi aslinya adalah "uei" yang disingkat.' },
  { id: 'pinyin:majemuk:māo', char: '猫', romaji: 'māo', meaning: 'kucing', tone: 1, script: 'pinyin', group: 'basic', rowId: 'majemuk', colIndex: 3, exampleWord: '小猫', exampleReading: 'xiǎo māo', exampleMeaning: 'kucing kecil', tip: 'Diftong "ao" meluncur dari "a" ke "o" dalam satu nada datar.' },
  { id: 'pinyin:majemuk:gǒu', char: '狗', romaji: 'gǒu', meaning: 'anjing', tone: 3, script: 'pinyin', group: 'basic', rowId: 'majemuk', colIndex: 4, exampleWord: '小狗', exampleReading: 'xiǎo gǒu', exampleMeaning: 'anjing kecil', tip: 'Diftong "ou" meluncur lembut seperti "o" ke "u".' },

  // sengau
  { id: 'pinyin:sengau:ān', char: '安', romaji: 'ān', meaning: 'aman / tenang', tone: 1, script: 'pinyin', group: 'basic', rowId: 'sengau', colIndex: 0, exampleWord: '晚安', exampleReading: 'wǎn ān', exampleMeaning: 'selamat malam', tip: 'Akhiran "-n" menutup ringan di gigi atas.' },
  { id: 'pinyin:sengau:mén', char: '门', romaji: 'mén', meaning: 'pintu', tone: 2, script: 'pinyin', group: 'basic', rowId: 'sengau', colIndex: 1, exampleWord: '开门', exampleReading: 'kāi mén', exampleMeaning: 'buka pintu', tip: 'Ucapkan "en" naik dengan nada 2.' },
  { id: 'pinyin:sengau:xīn', char: '新', romaji: 'xīn', meaning: 'baru', tone: 1, script: 'pinyin', group: 'basic', rowId: 'sengau', colIndex: 2, exampleWord: '新年', exampleReading: 'xīn nián', exampleMeaning: 'tahun baru', tip: 'Inisial "x" tipis langsung menyambung ke "-in".' },
  { id: 'pinyin:sengau:shàng', char: '上', romaji: 'shàng', meaning: 'atas / naik', tone: 4, script: 'pinyin', group: 'basic', rowId: 'sengau', colIndex: 3, exampleWord: '上班', exampleReading: 'shàng bān', exampleMeaning: 'masuk kerja', tip: 'Akhiran "-ng" bergema di belakang langit-langit mulut.' },
  { id: 'pinyin:sengau:fēng', char: '风', romaji: 'fēng', meaning: 'angin', tone: 1, script: 'pinyin', group: 'basic', rowId: 'sengau', colIndex: 4, exampleWord: '刮风', exampleReading: 'guā fēng', exampleMeaning: 'berangin', tip: 'Bunyi "eng" setelah f sedikit membulat seperti "ong" lembut.' },

  // ===== PINYIN PASANGAN NADA / DAKUTEN (20) =====
  { id: 'pinyin:p-jqx:jǐ', char: '几', romaji: 'jǐ', meaning: 'berapa', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-jqx', colIndex: 0, exampleWord: '几点', exampleReading: 'jǐ diǎn', exampleMeaning: 'jam berapa', tip: 'Inisial "j" lembut tanpa hembusan udara.' },
  { id: 'pinyin:p-jqx:qì', char: '气', romaji: 'qì', meaning: 'udara / marah', tone: 4, script: 'pinyin', group: 'dakuten', rowId: 'p-jqx', colIndex: 1, exampleWord: '不客气', exampleReading: 'bú kè qi', exampleMeaning: 'sama-sama', tip: 'Inisial "q" keluar dengan udara tajam dan nada turun.' },
  { id: 'pinyin:p-jqx:xǐ', char: '洗', romaji: 'xǐ', meaning: 'mencuci', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-jqx', colIndex: 2, exampleWord: '洗手', exampleReading: 'xǐ shǒu', exampleMeaning: 'cuci tangan', tip: 'Desisan "x" selalu ringan dan jernih.' },
  { id: 'pinyin:p-jqx:jiǔ', char: '九', romaji: 'jiǔ', meaning: 'sembilan', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-jqx', colIndex: 3, exampleWord: '九月', exampleReading: 'jiǔ yuè', exampleMeaning: 'bulan September', tip: '"iu" sebenarnya adalah singkatan dari "iou".' },
  { id: 'pinyin:p-jqx:qù', char: '去', romaji: 'qù', meaning: 'pergi', tone: 4, script: 'pinyin', group: 'dakuten', rowId: 'p-jqx', colIndex: 4, exampleWord: '回去', exampleReading: 'huí qù', exampleMeaning: 'pulang kembali', tip: 'Pada "qù", bunyi vokalnya adalah "ü" (bibir membulat).' },

  { id: 'pinyin:p-zh:zhī', char: '知', romaji: 'zhī', meaning: 'tahu', tone: 1, script: 'pinyin', group: 'dakuten', rowId: 'p-zh', colIndex: 0, exampleWord: '知道', exampleReading: 'zhī dào', exampleMeaning: 'mengetahui', tip: 'Bedakan lidah tergulung pada "zhī" dari "zī".' },
  { id: 'pinyin:p-zh:chū', char: '出', romaji: 'chū', meaning: 'keluar', tone: 1, script: 'pinyin', group: 'dakuten', rowId: 'p-zh', colIndex: 1, exampleWord: '出去', exampleReading: 'chū qù', exampleMeaning: 'keluar', tip: 'Inisial "ch" berhembus kuat dengan bibir membulat.' },
  { id: 'pinyin:p-zh:shí', char: '十', romaji: 'shí', meaning: 'sepuluh', tone: 2, script: 'pinyin', group: 'dakuten', rowId: 'p-zh', colIndex: 2, exampleWord: '时间', exampleReading: 'shí jiān', exampleMeaning: 'waktu', tip: 'Nada 2 naik tegas — bedakan dengan 四 (sì, empat).' },
  { id: 'pinyin:p-zh:shān', char: '山', romaji: 'shān', meaning: 'gunung', tone: 1, script: 'pinyin', group: 'dakuten', rowId: 'p-zh', colIndex: 3, exampleWord: '山上', exampleReading: 'shān shàng', exampleMeaning: 'di atas gunung', tip: 'Gabungkan "sh" retrofleks dengan nada 1 panjang.' },
  { id: 'pinyin:p-zh:zhàn', char: '站', romaji: 'zhàn', meaning: 'stasiun / berdiri', tone: 4, script: 'pinyin', group: 'dakuten', rowId: 'p-zh', colIndex: 4, exampleWord: '火车站', exampleReading: 'huǒ chē zhàn', exampleMeaning: 'stasiun kereta', tip: 'Nada 4 tegas untuk kata penting saat bepergian.' },

  { id: 'pinyin:p-zcs:zuò', char: '做', romaji: 'zuò', meaning: 'membuat / melakukan', tone: 4, script: 'pinyin', group: 'dakuten', rowId: 'p-zcs', colIndex: 0, exampleWord: '做饭', exampleReading: 'zuò fàn', exampleMeaning: 'memasak', tip: 'Bunyi "z" datar diikuti "uo" cepat.' },
  { id: 'pinyin:p-zcs:cǎo', char: '草', romaji: 'cǎo', meaning: 'rumput', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-zcs', colIndex: 1, exampleWord: '草莓', exampleReading: 'cǎo méi', exampleMeaning: 'stroberi', tip: 'Inisial "c" berbunyi "ts" tajam berhembus.' },
  { id: 'pinyin:p-zcs:sòng', char: '送', romaji: 'sòng', meaning: 'mengirim / memberi', tone: 4, script: 'pinyin', group: 'dakuten', rowId: 'p-zcs', colIndex: 2, exampleWord: '送给', exampleReading: 'sòng gěi', exampleMeaning: 'memberikan ke', tip: 'Akhiran "-ong" diucapkan bulat dan jelas.' },
  { id: 'pinyin:p-zcs:zǒu', char: '走', romaji: 'zǒu', meaning: 'berjalan', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-zcs', colIndex: 3, exampleWord: '走吧', exampleReading: 'zǒu ba', exampleMeaning: 'ayo berangkat', tip: 'Diftong "ou" meluncur halus dengan nada 3.' },
  { id: 'pinyin:p-zcs:zǎo', char: '早', romaji: 'zǎo', meaning: 'pagi', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-zcs', colIndex: 4, exampleWord: '早上好', exampleReading: 'zǎo shang hǎo', exampleMeaning: 'selamat pagi', tip: 'Sapaan pagi paling akrab cukup dengan berkata "zǎo!".' },

  { id: 'pinyin:p-yi:yī2', char: '衣', romaji: 'yī', meaning: 'pakaian', tone: 1, script: 'pinyin', group: 'dakuten', rowId: 'p-yi', colIndex: 0, exampleWord: '衣服', exampleReading: 'yī fu', exampleMeaning: 'baju / pakaian', tip: 'Nada 1 datar tinggi: yī.' },
  { id: 'pinyin:p-yi:yí', char: '移', romaji: 'yí', meaning: 'pindah', tone: 2, script: 'pinyin', group: 'dakuten', rowId: 'p-yi', colIndex: 1, exampleWord: '移动', exampleReading: 'yí dòng', exampleMeaning: 'bergerak / pindah', tip: 'Nada 2 menanjak naik: yí.' },
  { id: 'pinyin:p-yi:yǐ', char: '椅', romaji: 'yǐ', meaning: 'kursi', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-yi', colIndex: 2, exampleWord: '椅子', exampleReading: 'yǐ zi', exampleMeaning: 'kursi', tip: 'Nada 3 turun lalu naik lembut: yǐ.' },
  { id: 'pinyin:p-yi:yì', char: '意', romaji: 'yì', meaning: 'arti / maksud', tone: 4, script: 'pinyin', group: 'dakuten', rowId: 'p-yi', colIndex: 3, exampleWord: '意思', exampleReading: 'yì si', exampleMeaning: 'makna / arti', tip: 'Nada 4 jatuh tegas dan pendek: yì.' },
  { id: 'pinyin:p-yi:yě', char: '也', romaji: 'yě', meaning: 'juga', tone: 3, script: 'pinyin', group: 'dakuten', rowId: 'p-yi', colIndex: 4, exampleWord: '我也是', exampleReading: 'wǒ yě shì', exampleMeaning: 'saya juga', tip: 'Salah satu kata sambung paling sering dipakai di Mandarin.' },

  // ===== PINYIN FINAL LANJUT / YOON (15) =====
  { id: 'pinyin:f-ia:xià', char: '下', romaji: 'xià', meaning: 'bawah / turun', tone: 4, script: 'pinyin', group: 'yoon', rowId: 'f-ia', colIndex: 0, exampleWord: '下面', exampleReading: 'xià miàn', exampleMeaning: 'di bawah', tip: '"ia" meluncur cepat seperti "ya".' },
  { id: 'pinyin:f-ia:xiě', char: '写', romaji: 'xiě', meaning: 'menulis', tone: 3, script: 'pinyin', group: 'yoon', rowId: 'f-ia', colIndex: 1, exampleWord: '写字', exampleReading: 'xiě zì', exampleMeaning: 'menulis huruf', tip: '"ie" diucapkan seperti "ye" halus.' },
  { id: 'pinyin:f-ia:xiào', char: '笑', romaji: 'xiào', meaning: 'tertawa', tone: 4, script: 'pinyin', group: 'yoon', rowId: 'f-ia', colIndex: 2, exampleWord: '微笑', exampleReading: 'wēi xiào', exampleMeaning: 'tersenyum', tip: '"iao" diucapkan satu ketukan seperti "yao".' },

  { id: 'pinyin:f-ua:huā', char: '花', romaji: 'huā', meaning: 'bunga', tone: 1, script: 'pinyin', group: 'yoon', rowId: 'f-ua', colIndex: 0, exampleWord: '开花', exampleReading: 'kāi huā', exampleMeaning: 'berbunga', tip: '"ua" dimulai bibir bulat lalu terbuka lebar ke "a".' },
  { id: 'pinyin:f-ua:duō', char: '多', romaji: 'duō', meaning: 'banyak', tone: 1, script: 'pinyin', group: 'yoon', rowId: 'f-ua', colIndex: 1, exampleWord: '很多', exampleReading: 'hěn duō', exampleMeaning: 'sangat banyak', tip: '"uo" meluncur lembut seperti "wo".' },
  { id: 'pinyin:f-ua:kuài', char: '快', romaji: 'kuài', meaning: 'cepat', tone: 4, script: 'pinyin', group: 'yoon', rowId: 'f-ua', colIndex: 2, exampleWord: '快乐', exampleReading: 'kuài lè', exampleMeaning: 'bahagia', tip: '"uai" mirip ucapan "wai" dalam satu napas.' },

  { id: 'pinyin:f-ue:yuè', char: '月', romaji: 'yuè', meaning: 'bulan', tone: 4, script: 'pinyin', group: 'yoon', rowId: 'f-ue', colIndex: 0, exampleWord: '月亮', exampleReading: 'yuè liang', exampleMeaning: 'bulan di langit', tip: 'Tetap bulatkan bibir saat memulai "yue".' },
  { id: 'pinyin:f-ue:yún', char: '云', romaji: 'yún', meaning: 'awan', tone: 2, script: 'pinyin', group: 'yoon', rowId: 'f-ue', colIndex: 1, exampleWord: '白云', exampleReading: 'bái yún', exampleMeaning: 'awan putih', tip: '"yun" menggunakan vokal bulat ü + n.' },
  { id: 'pinyin:f-ue:yú', char: '鱼', romaji: 'yú', meaning: 'ikan', tone: 2, script: 'pinyin', group: 'yoon', rowId: 'f-ue', colIndex: 2, exampleWord: '金鱼', exampleReading: 'jīn yú', exampleMeaning: 'ikan mas', tip: 'Tahan bentuk bibir "u" sambil mencoba mengucapkan "i".' },

  { id: 'pinyin:f-an:tiān', char: '天', romaji: 'tiān', meaning: 'hari / langit', tone: 1, script: 'pinyin', group: 'yoon', rowId: 'f-an', colIndex: 0, exampleWord: '明天', exampleReading: 'míng tiān', exampleMeaning: 'besok', tip: 'Pada "ian", huruf "a" terdengar sedikit seperti "e".' },
  { id: 'pinyin:f-an:wǎn', char: '晚', romaji: 'wǎn', meaning: 'malam', tone: 3, script: 'pinyin', group: 'yoon', rowId: 'f-an', colIndex: 1, exampleWord: '晚饭', exampleReading: 'wǎn fàn', exampleMeaning: 'makan malam', tip: '"uan" / "wan" terdengar terbuka dan jelas.' },
  { id: 'pinyin:f-an:yuǎn', char: '远', romaji: 'yuǎn', meaning: 'jauh', tone: 3, script: 'pinyin', group: 'yoon', rowId: 'f-an', colIndex: 2, exampleWord: '很远', exampleReading: 'hěn yuǎn', exampleMeaning: 'sangat jauh', tip: 'Mulai dengan bibir membulat "ü" lalu meluncur ke "an".' },

  { id: 'pinyin:f-ng:xiǎng', char: '想', romaji: 'xiǎng', meaning: 'ingin / rindu', tone: 3, script: 'pinyin', group: 'yoon', rowId: 'f-ng', colIndex: 0, exampleWord: '我想去', exampleReading: 'wǒ xiǎng qù', exampleMeaning: 'saya ingin pergi', tip: 'Sangat sering dipakai untuk menyatakan keinginan sopan.' },
  { id: 'pinyin:f-ng:huáng', char: '黄', romaji: 'huáng', meaning: 'kuning', tone: 2, script: 'pinyin', group: 'yoon', rowId: 'f-ng', colIndex: 1, exampleWord: '黄色', exampleReading: 'huáng sè', exampleMeaning: 'warna kuning', tip: 'Naikkan suara dengan mantap di akhir "-ang".' },
  { id: 'pinyin:f-ng:yòng', char: '用', romaji: 'yòng', meaning: 'memakai', tone: 4, script: 'pinyin', group: 'yoon', rowId: 'f-ng', colIndex: 2, exampleWord: '不用', exampleReading: 'bú yòng', exampleMeaning: 'tidak perlu', tip: '"iong" berbunyi mirip "yung" dengan nada jatuh.' },
];

export const ALL_KANA: KanaItem[] = RAW_ITEMS;

export function getKanaByScript(script: KanaScript): KanaItem[] {
  return ALL_KANA.filter((k) => k.script === script);
}

export function getKanaByRow(script: KanaScript, rowId: string): KanaItem[] {
  return ALL_KANA.filter((k) => k.script === script && k.rowId === rowId);
}

export function getKanaByGroup(script: KanaScript, group: KanaGroup): KanaItem[] {
  return ALL_KANA.filter((k) => k.script === script && k.group === group);
}

export function getRowOrderForGroup(group: KanaGroup, script: KanaScript = 'hanzi'): string[] {
  if (script === 'pinyin') {
    if (group === 'basic') return PINYIN_BASIC_ROWS;
    if (group === 'dakuten') return PINYIN_DAKUTEN_ROWS;
    return PINYIN_YOON_ROWS;
  }
  if (group === 'basic') return HANZI_BASIC_ROWS;
  if (group === 'dakuten') return HANZI_DAKUTEN_ROWS;
  return HANZI_YOON_ROWS;
}

function buildLessons(): LessonDef[] {
  const lessons: LessonDef[] = [];
  const scripts: KanaScript[] = ['hanzi', 'pinyin'];

  scripts.forEach((script) => {
    let order = 1;
    const allRows = [
      ...getRowOrderForGroup('basic', script),
      ...getRowOrderForGroup('dakuten', script),
      ...getRowOrderForGroup('yoon', script),
    ];
    allRows.forEach((rowId) => {
      const meta = ROW_META[rowId];
      if (!meta) return;
      lessons.push({
        id: `${script}:${meta.group}:${rowId}`,
        script,
        group: meta.group,
        rowId,
        order: order++,
        title: meta.title,
        shortLabel: meta.label,
        questionCount: meta.group === 'basic' ? 17 : 12,
        note: meta.note,
      });
    });
  });

  return lessons;
}

export const LESSONS: LessonDef[] = buildLessons();

export function getLessonById(lessonId: string): LessonDef {
  return LESSONS.find((l) => l.id === lessonId) || LESSONS[0];
}

export function getLessonsByScriptAndGroup(
  script: KanaScript,
  group: KanaGroup
): LessonDef[] {
  return LESSONS.filter((l) => l.script === script && l.group === group);
}

// Confusable pairs for sharper multiple-choice drills
export const CONFUSABLE_ROMAJI: Record<string, string[]> = {
  mā: ['má', 'mǎ', 'mà'],
  má: ['mā', 'mǎ', 'mà'],
  mǎ: ['mā', 'má', 'mà'],
  mà: ['mā', 'má', 'mǎ'],
  ma: ['mā', 'má', 'mǎ'],
  yī: ['yí', 'yǐ', 'yì'],
  yí: ['yī', 'yǐ', 'yì'],
  yǐ: ['yī', 'yí', 'yì'],
  yì: ['yī', 'yí', 'yǐ'],
  zhī: ['zì', 'chī', 'shí'],
  chī: ['zhī', 'shī', 'cài'],
  shí: ['sì', 'shì', 'zhī'],
  sì: ['shí', 'shì', 'zì'],
  jǐ: ['qī', 'xǐ', 'jiǔ'],
  qī: ['jǐ', 'xǐ', 'qù'],
  xǐ: ['qī', 'jǐ', 'xiǎo'],
};

export const PRAISE_CORRECT = [
  { jp: '太棒了！', id: 'Hebat sekali!' },
  { jp: '很好！', id: 'Bagus sekali!' },
  { jp: '完美！', id: 'Sempurna!' },
  { jp: '对！', id: 'Tepat sekali!' },
  { jp: '真聪明！', id: 'Pintar banget!' },
  { jp: '加油！', id: 'Pertahankan!' },
];

export const PRAISE_WRONG = [
  { jp: '差不多！', id: 'Hampir tepat!' },
  { jp: '再试一次！', id: 'Kita coba lagi nanti.' },
  { jp: '没关系！', id: 'Tidak apa-apa, pelan-pelan saja.' },
];

export const UPCOMING_STAGES = [
  {
    id: 'stage-grammar',
    number: 6,
    title: 'Pola Kalimat & Tata Bahasa',
    subtitle: 'Memahami 是, 的, 了, 吗, 不, 没 dan kalimat dasar sehari-hari',
    itemCount: '20 pola',
  },
  {
    id: 'stage-hsk2',
    number: 7,
    title: 'Kosakata & Dialog HSK 2',
    subtitle: '150 kata lanjutan lengkap dengan audio dan contoh percakapan',
    itemCount: '150 kata',
  },
];
