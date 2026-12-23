import { MandarinTone } from '../utils/phonetics';

export interface ToneProfile {
  tone: MandarinTone;
  chao: string;
  label: string;
  shortLabel: string;
  analogy: string;
  tip: string;
  svgPath: string;
  startDot: { x: number; y: number };
  endDot: { x: number; y: number };
}

export const TONE_PROFILES: ToneProfile[] = [
  {
    tone: 1,
    chao: '5–5',
    label: 'Nada 1 · Datar Tinggi',
    shortLabel: 'Datar tinggi',
    analogy: 'Seperti bersenandung nada tinggi yang stabil: "aaa—"',
    tip: 'Jaga tinggi suara tetap rata dari awal sampai akhir, jangan meluncur turun.',
    svgPath: 'M 10 10 L 90 10',
    startDot: { x: 10, y: 10 },
    endDot: { x: 90, y: 10 },
  },
  {
    tone: 2,
    chao: '3–5',
    label: 'Nada 2 · Naik',
    shortLabel: 'Naik',
    analogy: 'Seperti bertanya terkejut: "Apa?", "Hah?"',
    tip: 'Mulai dari tengah lalu naik mulus ke atas sampai akhir suku kata.',
    svgPath: 'M 12 29 Q 50 22 88 9',
    startDot: { x: 12, y: 29 },
    endDot: { x: 88, y: 9 },
  },
  {
    tone: 3,
    chao: '2–1–4',
    label: 'Nada 3 · Turun–Naik',
    shortLabel: 'Turun–naik',
    analogy: 'Seperti mengangguk ragu: "Emm... ya"',
    tip: 'Turun dulu ke nada paling rendah yang agak bergetar, baru naik sedikit.',
    svgPath: 'M 10 30 Q 34 45 50 42 Q 70 38 90 17',
    startDot: { x: 10, y: 30 },
    endDot: { x: 90, y: 17 },
  },
  {
    tone: 4,
    chao: '5–1',
    label: 'Nada 4 · Jatuh Tegas',
    shortLabel: 'Jatuh tegas',
    analogy: 'Seperti menjawab cepat dan tegas: "Tidak!", "Ayo!"',
    tip: 'Mulai tinggi lalu jatuhkan cepat dan pendek ke bawah.',
    svgPath: 'M 12 9 Q 52 24 88 42',
    startDot: { x: 12, y: 9 },
    endDot: { x: 88, y: 42 },
  },
  {
    tone: 5,
    chao: 'netral',
    label: 'Nada Netral · Ringan',
    shortLabel: 'Ringan pendek',
    analogy: 'Seperti partikel akhir santai yang pendek: "ya", "kan"',
    tip: 'Ucapkan pendek, ringan, dan tidak ditekan.',
    svgPath: 'M 36 25 L 64 25',
    startDot: { x: 50, y: 25 },
    endDot: { x: 50, y: 25 },
  },
];

export interface ToneFamilyItem {
  char: string;
  pinyin: string;
  tone: MandarinTone;
  meaning: string;
}

export interface ToneFamilySet {
  id: string;
  syllable: string;
  title: string;
  subtitle: string;
  items: ToneFamilyItem[];
}

export const TONE_FAMILY_SETS: ToneFamilySet[] = [
  {
    id: 'ma',
    syllable: 'ma',
    title: 'Keluarga "ma"',
    subtitle: 'Contoh klasik — satu suku kata, 5 arti berbeda!',
    items: [
      { char: '妈', pinyin: 'mā', tone: 1, meaning: 'ibu' },
      { char: '麻', pinyin: 'má', tone: 2, meaning: 'rami / kebas' },
      { char: '马', pinyin: 'mǎ', tone: 3, meaning: 'kuda' },
      { char: '骂', pinyin: 'mà', tone: 4, meaning: 'memarahi' },
      { char: '吗', pinyin: 'ma', tone: 5, meaning: 'partikel tanya' },
    ],
  },
  {
    id: 'ba',
    syllable: 'ba',
    title: 'Keluarga "ba"',
    subtitle: 'Bunyi "p" lembut tanpa angin dengan 5 nada lengkap.',
    items: [
      { char: '八', pinyin: 'bā', tone: 1, meaning: 'delapan' },
      { char: '拔', pinyin: 'bá', tone: 2, meaning: 'mencabut' },
      { char: '把', pinyin: 'bǎ', tone: 3, meaning: 'memegang' },
      { char: '爸', pinyin: 'bà', tone: 4, meaning: 'ayah' },
      { char: '吧', pinyin: 'ba', tone: 5, meaning: 'yuk / lah' },
    ],
  },
  {
    id: 'tang',
    syllable: 'tang',
    title: 'Keluarga "tang"',
    subtitle: 'Perhatikan hembusan angin kuat "t" + perubahan nada.',
    items: [
      { char: '汤', pinyin: 'tāng', tone: 1, meaning: 'sup' },
      { char: '糖', pinyin: 'táng', tone: 2, meaning: 'gula / permen' },
      { char: '躺', pinyin: 'tǎng', tone: 3, meaning: 'berbaring' },
      { char: '烫', pinyin: 'tàng', tone: 4, meaning: 'panas sekali' },
    ],
  },
  {
    id: 'wu',
    syllable: 'wu',
    title: 'Keluarga "wu"',
    subtitle: 'Latih vokal bulat "u" agar pergeseran nadanya jelas.',
    items: [
      { char: '屋', pinyin: 'wū', tone: 1, meaning: 'ruangan' },
      { char: '无', pinyin: 'wú', tone: 2, meaning: 'tidak ada' },
      { char: '五', pinyin: 'wǔ', tone: 3, meaning: 'lima' },
      { char: '雾', pinyin: 'wù', tone: 4, meaning: 'kabut' },
    ],
  },
  {
    id: 'yi',
    syllable: 'yi',
    title: 'Keluarga "yi"',
    subtitle: 'Kata-kata paling sering muncul di percakapan harian.',
    items: [
      { char: '一', pinyin: 'yī', tone: 1, meaning: 'satu' },
      { char: '姨', pinyin: 'yí', tone: 2, meaning: 'bibi' },
      { char: '椅', pinyin: 'yǐ', tone: 3, meaning: 'kursi' },
      { char: '意', pinyin: 'yì', tone: 4, meaning: 'arti / maksud' },
    ],
  },
];

export interface MinimalPairItem {
  sound: string;
  char: string;
  pinyin: string;
  tone: MandarinTone;
  meaning: string;
  approxId: string;
  mouthTip: string;
  tag: string;
}

export interface MinimalPairGroup {
  id: string;
  category: 'Aspirasi (Angin)' | 'Posisi Lidah' | 'Vokal & Akhir';
  title: string;
  summary: string;
  listenFor: string;
  items: MinimalPairItem[];
}

export const MINIMAL_PAIR_GROUPS: MinimalPairGroup[] = [
  {
    id: 'bp',
    category: 'Aspirasi (Angin)',
    title: 'b vs p',
    summary: 'Bukan beda "b" dan "p" Indonesia, tapi tanpa angin vs berhembus kuat.',
    listenFor: 'Dekatkan telapak tangan ke mulut: "p" meniup angin kencang, "b" hampir tidak ada angin.',
    items: [
      {
        sound: 'b',
        char: '八',
        pinyin: 'bā',
        tone: 1,
        meaning: 'delapan',
        approxId: 'pa (tanpa angin)',
        mouthTip: 'Lepas bibir lembut, tahan napas.',
        tag: 'Tanpa angin',
      },
      {
        sound: 'p',
        char: '趴',
        pinyin: 'pā',
        tone: 1,
        meaning: 'tengkurap',
        approxId: 'pha (angin kuat)',
        mouthTip: 'Dorong ledakan udara kencang saat membuka bibir.',
        tag: 'Berhembus kuat',
      },
    ],
  },
  {
    id: 'dt',
    category: 'Aspirasi (Angin)',
    title: 'd vs t',
    summary: 'Keduanya terdengar seperti "t" di telinga Indonesia — bedanya ada di angin.',
    listenFor: 'Pada "t", dengarkan bunyi "h / hembusan" tipis tepat sesudah ketukan lidah.',
    items: [
      {
        sound: 'd',
        char: '大',
        pinyin: 'dà',
        tone: 4,
        meaning: 'besar',
        approxId: 'ta (tanpa angin)',
        mouthTip: 'Ketuk belakang gigi lembut tanpa dorongan napas.',
        tag: 'Tanpa angin',
      },
      {
        sound: 't',
        char: '他',
        pinyin: 'tā',
        tone: 1,
        meaning: 'dia',
        approxId: 'tha (angin kuat)',
        mouthTip: 'Lepaskan ujung lidah disertai semburan udara kuat.',
        tag: 'Berhembus kuat',
      },
    ],
  },
  {
    id: 'gk',
    category: 'Aspirasi (Angin)',
    title: 'g vs k',
    summary: '"g" Mandarin lebih mirip "k" tipis Indonesia, sedangkan "k" ada hembusan "kh".',
    listenFor: 'Uji pakai tisu di depan mulut: "gē" diam, "kē" bergoyang.',
    items: [
      {
        sound: 'g',
        char: '哥',
        pinyin: 'gē',
        tone: 1,
        meaning: 'kakak laki-laki',
        approxId: 'kê (tanpa angin)',
        mouthTip: 'Pangkal lidah membuka halus tanpa angin.',
        tag: 'Tanpa angin',
      },
      {
        sound: 'k',
        char: '科',
        pinyin: 'kē',
        tone: 1,
        meaning: 'bidang / ilmu',
        approxId: 'khê (angin kuat)',
        mouthTip: 'Hembuskan angin tajam dari pangkal tenggorokan.',
        tag: 'Berhembus kuat',
      },
    ],
  },
  {
    id: 'zh-z-j',
    category: 'Posisi Lidah',
    title: 'zh vs z vs j',
    summary: 'Tiga bunyi yang paling sering terdengar sama ("c/j") — bedanya posisi lidah.',
    listenFor: 'zh terdengar tebal/dalam, z terdengar tajam di gigi, j terdengar tipis & cerah.',
    items: [
      {
        sound: 'zh',
        char: '知',
        pinyin: 'zhī',
        tone: 1,
        meaning: 'tahu',
        approxId: 'ce (tebal)',
        mouthTip: 'Gulung ujung lidah ke atas langit-langit.',
        tag: 'Lidah gulung',
      },
      {
        sound: 'z',
        char: '资',
        pinyin: 'zī',
        tone: 1,
        meaning: 'modal / dana',
        approxId: 'dze (gigi)',
        mouthTip: 'Lidah lurus menempel tepat di belakang gigi depan.',
        tag: 'Gigi depan',
      },
      {
        sound: 'j',
        char: '鸡',
        pinyin: 'jī',
        tone: 1,
        meaning: 'ayam',
        approxId: 'ci (senyum)',
        mouthTip: 'Lidah datar, bibir ditarik sedikit tersenyum.',
        tag: 'Lidah datar',
      },
    ],
  },
  {
    id: 'ch-c-q',
    category: 'Posisi Lidah',
    title: 'ch vs c vs q',
    summary: 'Sama seperti zh/z/j, namun KETIGANYA wajib pakai hembusan angin kuat.',
    listenFor: 'Dengarkan warna anginnya: ch berat & dalam, c mendesis gigi "ts", q tajam & tipis.',
    items: [
      {
        sound: 'ch',
        char: '吃',
        pinyin: 'chī',
        tone: 1,
        meaning: 'makan',
        approxId: 'che (gulung)',
        mouthTip: 'Gulung lidah ke atas lalu semburkan angin.',
        tag: 'Gulung + angin',
      },
      {
        sound: 'c',
        char: '词',
        pinyin: 'cí',
        tone: 2,
        meaning: 'kata',
        approxId: 'tsê (gigi)',
        mouthTip: 'Ujung lidah di gigi, bunyi "ts" berhembus tajam.',
        tag: 'Gigi + angin',
      },
      {
        sound: 'q',
        char: '七',
        pinyin: 'qī',
        tone: 1,
        meaning: 'tujuh',
        approxId: 'chi (senyum)',
        mouthTip: 'Bibir tersenyum, angin keluar tipis & tajam.',
        tag: 'Datar + angin',
      },
    ],
  },
  {
    id: 'sh-s-x',
    category: 'Posisi Lidah',
    title: 'sh vs s vs x',
    summary: 'Tiga jenis desis: gulung ("sy" berat), biasa ("s"), dan senyum ("sy" tipis).',
    listenFor: 'x paling cerah dan tinggi, sh paling bulat/tebal, s paling mendesis tajam.',
    items: [
      {
        sound: 'sh',
        char: '十',
        pinyin: 'shí',
        tone: 2,
        meaning: 'sepuluh',
        approxId: 'sye (gulung)',
        mouthTip: 'Gulung ujung lidah ke atas, desis dalam.',
        tag: 'Lidah gulung',
      },
      {
        sound: 's',
        char: '四',
        pinyin: 'sì',
        tone: 4,
        meaning: 'empat',
        approxId: 'sê (tajam)',
        mouthTip: 'Lidah rata di gigi depan seperti "s" Indonesia.',
        tag: 'Gigi depan',
      },
      {
        sound: 'x',
        char: '西',
        pinyin: 'xī',
        tone: 1,
        meaning: 'barat',
        approxId: 'syi (senyum)',
        mouthTip: 'Tarik bibir tersenyum, desis tipis lembut.',
        tag: 'Desis senyum',
      },
    ],
  },
  {
    id: 'u-umlaut',
    category: 'Vokal & Akhir',
    title: 'u vs ü (yū/yú)',
    summary: 'Dua vokal yang sering tertukar karena sama-sama memakai bibir bulat.',
    listenFor: '"u" terdengar berat ke belakang, "ü" terdengar jernih seperti "i" tapi bibir tetap bulat.',
    items: [
      {
        sound: 'u',
        char: '乌',
        pinyin: 'wū',
        tone: 1,
        meaning: 'gagak / hitam',
        approxId: 'u (moncong)',
        mouthTip: 'Bibir membulat, lidah ditarik ke belakang.',
        tag: 'Vokal biasa',
      },
      {
        sound: 'ü',
        char: '鱼',
        pinyin: 'yú',
        tone: 2,
        meaning: 'ikan',
        approxId: 'i (bibir u)',
        mouthTip: 'Bentuk bibir tetap "u", tapi ucapkan "i" di depan!',
        tag: 'Bibir bulat ü',
      },
    ],
  },
  {
    id: 'n-ng',
    category: 'Vokal & Akhir',
    title: 'n vs ng (-an/-ang)',
    summary: 'Perbedaan akhiran hidung depan dan pangkal tenggorokan mengubah arti kata.',
    listenFor: 'Pada "-ang" mulut terbuka lebih lebar & bergema di belakang, "-an" berhenti di ujung lidah.',
    items: [
      {
        sound: 'n',
        char: '饭',
        pinyin: 'fàn',
        tone: 4,
        meaning: 'nasi / makan',
        approxId: 'fan (lidah naik)',
        mouthTip: 'Akhiri dengan ujung lidah menyentuh gigi atas.',
        tag: 'Hidung depan',
      },
      {
        sound: 'ng',
        char: '房',
        pinyin: 'fáng',
        tone: 2,
        meaning: 'rumah / kamar',
        approxId: 'fang (gema)',
        mouthTip: 'Akhiri dengan pangkal lidah & rongga terbuka lebar.',
        tag: 'Pangkal lidah',
      },
    ],
  },
  {
    id: 'r-l',
    category: 'Posisi Lidah',
    title: 'r Mandarin vs l',
    summary: '"r" Mandarin sama sekali tidak bergetar seperti "r" Indonesia!',
    listenFor: '"r" terdengar lembut dan berdengung halus, "l" terdengar jernih mengetuk gigi.',
    items: [
      {
        sound: 'r',
        char: '热',
        pinyin: 'rè',
        tone: 4,
        meaning: 'panas',
        approxId: 'rê (tanpa getar)',
        mouthTip: 'Gulung ujung lidah ke atas tanpa menyentuh langit-langit.',
        tag: 'Lidah gulung',
      },
      {
        sound: 'l',
        char: '乐',
        pinyin: 'lè',
        tone: 4,
        meaning: 'bahagia / gembira',
        approxId: 'lê (ketuk gigi)',
        mouthTip: 'Sentuh belakang gigi atas ringan lalu lepas.',
        tag: 'Gigi depan',
      },
    ],
  },
];
