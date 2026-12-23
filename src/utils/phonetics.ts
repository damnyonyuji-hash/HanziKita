// Mandarin Pinyin phonetic parser tailored for Indonesian learners

export type MandarinTone = 1 | 2 | 3 | 4 | 5;

export interface SyllablePhonetics {
  raw: string;
  plain: string;
  tone: MandarinTone;
  initial: string;
  final: string;
  approxId: string;
  mouthTip: string;
  breathTag: string | null;
}

const TONE_CHAR_MAP: Record<string, { base: string; tone: MandarinTone }> = {
  ā: { base: 'a', tone: 1 },
  á: { base: 'a', tone: 2 },
  ǎ: { base: 'a', tone: 3 },
  à: { base: 'a', tone: 4 },
  ē: { base: 'e', tone: 1 },
  é: { base: 'e', tone: 2 },
  ě: { base: 'e', tone: 3 },
  è: { base: 'e', tone: 4 },
  ī: { base: 'i', tone: 1 },
  í: { base: 'i', tone: 2 },
  ǐ: { base: 'i', tone: 3 },
  ì: { base: 'i', tone: 4 },
  ō: { base: 'o', tone: 1 },
  ó: { base: 'o', tone: 2 },
  ǒ: { base: 'o', tone: 3 },
  ò: { base: 'o', tone: 4 },
  ū: { base: 'u', tone: 1 },
  ú: { base: 'u', tone: 2 },
  ǔ: { base: 'u', tone: 3 },
  ù: { base: 'u', tone: 4 },
  ǖ: { base: 'ü', tone: 1 },
  ǘ: { base: 'ü', tone: 2 },
  ǚ: { base: 'ü', tone: 3 },
  ǜ: { base: 'ü', tone: 4 },
};

const INITIALS = [
  'zh',
  'ch',
  'sh',
  'b',
  'p',
  'm',
  'f',
  'd',
  't',
  'n',
  'l',
  'g',
  'k',
  'h',
  'j',
  'q',
  'x',
  'z',
  'c',
  's',
  'r',
  'y',
  'w',
];

const INITIAL_HINTS: Record<
  string,
  { approx: string; tip: string; tag: string | null }
> = {
  b: {
    approx: 'p (lembut)',
    tip: 'Seperti "p" tanpa hembusan udara — tahan napas lembut, bukan "b" bergetar.',
    tag: 'Tanpa angin',
  },
  p: {
    approx: 'ph (hembus)',
    tip: 'Seperti "p" diikuti hembusan angin kuat (kertas di depan mulut harus bergerak!).',
    tag: 'Berhembus kuat',
  },
  m: {
    approx: 'm',
    tip: 'Sama seperti "m" bahasa Indonesia, bibir rapat lembut.',
    tag: null,
  },
  f: {
    approx: 'f',
    tip: 'Gigi atas menyentuh ringan bibir bawah, hembuskan udara halus.',
    tag: null,
  },
  d: {
    approx: 't (lembut)',
    tip: 'Seperti "t" halus tanpa hembusan udara — lebih ringan dari "t" biasa.',
    tag: 'Tanpa angin',
  },
  t: {
    approx: 'th (hembus)',
    tip: 'Seperti "t" dengan ledakan udara kuat keluar dari ujung lidah.',
    tag: 'Berhembus kuat',
  },
  n: {
    approx: 'n',
    tip: 'Ujung lidah menempel di belakang gigi atas, sama seperti "n" Indonesia.',
    tag: null,
  },
  l: {
    approx: 'l',
    tip: 'Sama seperti "l" bahasa Indonesia, ringan dan jelas.',
    tag: null,
  },
  g: {
    approx: 'k (lembut)',
    tip: 'Seperti "k" halus tanpa hembusan udara dari pangkal tenggorokan.',
    tag: 'Tanpa angin',
  },
  k: {
    approx: 'kh (hembus)',
    tip: 'Seperti "k" disertai dorongan angin kuat dari belakang lidah.',
    tag: 'Berhembus kuat',
  },
  h: {
    approx: 'h (kerongkongan)',
    tip: 'Lebih gesek di tenggorokan dari "h" Indonesia, mirip "kh" tipis.',
    tag: 'Gesek halus',
  },
  j: {
    approx: 'c (senyum)',
    tip: 'Lidah datar menempel di langit-langit depan sambil bibir sedikit tersenyum, tanpa angin.',
    tag: 'Lidah datar',
  },
  q: {
    approx: 'ch (senyum)',
    tip: 'Posisi seperti "j" (bibir senyum), tetapi hembuskan udara tajam keluar.',
    tag: 'Berhembus kuat',
  },
  x: {
    approx: 'sy (senyum)',
    tip: 'Desis lembut mirip "sy" saat bibir ditarik sedikit tersenyum.',
    tag: 'Desis senyum',
  },
  zh: {
    approx: 'c (gulung)',
    tip: 'Ujung lidah menggulung ke atas ke langit-langit, bunyi "c/j" tebal tanpa angin.',
    tag: 'Lidah gulung',
  },
  ch: {
    approx: 'ch (gulung)',
    tip: 'Lidah menggulung ke atas lalu keluarkan hembusan udara kuat.',
    tag: 'Gulung + angin',
  },
  sh: {
    approx: 'sy (gulung)',
    tip: 'Seperti "sy" berat sambil ujung lidah menggulung ke belakang langit-langit.',
    tag: 'Lidah gulung',
  },
  r: {
    approx: 'r/z (halus)',
    tip: 'Jangan digetarkan! Gulung ujung lidah ke atas, bunyi di antara "r" Inggris dan "z" lembut.',
    tag: 'Lidah gulung',
  },
  z: {
    approx: 'dz / c (gigi)',
    tip: 'Ujung lidah di belakang gigi depan, bunyi seperti "dz/ts" pendek tanpa angin.',
    tag: 'Gigi depan',
  },
  c: {
    approx: 'ts (hembus)',
    tip: 'Ujung lidah di gigi depan, lepaskan bunyi "ts" tajam disertai hembusan angin.',
    tag: 'Berhembus kuat',
  },
  s: {
    approx: 's (tajam)',
    tip: 'Seperti "s" biasa dengan lidah lurus tepat di belakang gigi depan.',
    tag: 'Gigi depan',
  },
  y: {
    approx: 'y',
    tip: 'Seperti "y" halus. Khusus "yu/yue/yuan/yun", vokal "u" diucapkan bulat seperti "ü".',
    tag: null,
  },
  w: {
    approx: 'w',
    tip: 'Bibir membulat lembut seperti "w" pada "waktu".',
    tag: null,
  },
};

const FINAL_APPROX: Record<string, { approx: string; tip?: string }> = {
  a: { approx: 'a' },
  o: { approx: 'o (bulat)', tip: 'Bibir membulat ringan, mirip "uo" halus.' },
  e: {
    approx: 'ê (kerongkongan)',
    tip: 'Bukan "e" di "enak", melainkan mirip "ê" dalam "enam" yang dibuka di belakang.',
  },
  i: { approx: 'i' },
  u: { approx: 'u (moncong)', tip: 'Majukan bibir membulat penuh seperti meniup lilin.' },
  ü: {
    approx: 'i (bibir u)',
    tip: 'Bulatkan bibir seperti "u", lalu coba ucapkan huruf "i" tanpa mengubah bentuk bibir!',
  },
  ai: { approx: 'ai' },
  ei: { approx: 'ei' },
  ao: { approx: 'au' },
  ou: { approx: 'ou' },
  an: { approx: 'an' },
  en: { approx: 'ên' },
  ang: { approx: 'ang' },
  eng: { approx: 'êng' },
  ong: { approx: 'ung' },
  er: { approx: 'êr (gulung)', tip: 'Ucapkan "ê" sambil menggulung ujung lidah ke atas.' },
  ia: { approx: 'ya' },
  ie: { approx: 'ye' },
  iao: { approx: 'yau' },
  iu: { approx: 'you' },
  ian: { approx: 'yen' },
  in: { approx: 'in' },
  iang: { approx: 'yang' },
  ing: { approx: 'ing' },
  iong: { approx: 'yung' },
  ua: { approx: 'wa' },
  uo: { approx: 'wo' },
  uai: { approx: 'wai' },
  ui: { approx: 'wei' },
  uan: { approx: 'wan' },
  un: { approx: 'wen' },
  uang: { approx: 'wang' },
  ueng: { approx: 'weng' },
  üe: { approx: 'yüe', tip: 'Mulai dengan bibir bulat "ü" lalu buka ke "e".' },
  ue: { approx: 'yüe', tip: 'Setelah j/q/x/y, "u" tetap dibaca bulat "ü".' },
  üan: { approx: 'yüen', tip: 'Mulai dengan bibir bulat "ü" lalu meluncur ke "en".' },
  ün: { approx: 'yün', tip: 'Vokal bulat "ü" diikuti bunyi hidung "n".' },
};

const INITIAL_PLAIN_MAP: Record<string, string> = {
  b: 'p',
  p: 'ph',
  m: 'm',
  f: 'f',
  d: 't',
  t: 'th',
  n: 'n',
  l: 'l',
  g: 'k',
  k: 'kh',
  h: 'h',
  j: 'c',
  q: 'ch',
  x: 'sy',
  zh: 'c',
  ch: 'ch',
  sh: 'sy',
  r: 'r',
  z: 'dz',
  c: 'ts',
  s: 's',
  y: 'y',
  w: 'w',
};

export function detectMandarinTone(pinyin: string): MandarinTone {
  const lower = pinyin.trim().toLowerCase();
  for (const ch of lower) {
    const mapped = TONE_CHAR_MAP[ch];
    if (mapped) return mapped.tone;
  }
  const numMatch = lower.match(/([1-5])\s*$/);
  if (numMatch) {
    return Number(numMatch[1]) as MandarinTone;
  }
  return 5;
}

export function stripToneMarks(pinyin: string): string {
  let out = '';
  for (const ch of pinyin.trim().toLowerCase()) {
    const mapped = TONE_CHAR_MAP[ch];
    out += mapped ? mapped.base : ch;
  }
  return out.replace(/[1-5]$/, '');
}

export function parseSyllable(rawSyllable: string): SyllablePhonetics {
  const cleanRaw = rawSyllable.trim().replace(/[,.!?。，！？]/g, '');
  const tone = detectMandarinTone(cleanRaw);
  const plain = stripToneMarks(cleanRaw);

  let initial = '';
  let final = plain;

  for (const candidate of INITIALS) {
    if (plain.startsWith(candidate)) {
      initial = candidate;
      final = plain.slice(candidate.length);
      break;
    }
  }

  // Handle j/q/x/y + u spelling rule (pronounced ü!)
  const isUmlaut =
    (initial === 'j' || initial === 'q' || initial === 'x' || initial === 'y') &&
    final.startsWith('u');

  // Special syllabic vowel after z/c/s/zh/ch/sh/r ("i" sounds buzzy/dull, not like "ee")
  const isApicalI =
    final === 'i' &&
    (initial === 'zh' ||
      initial === 'ch' ||
      initial === 'sh' ||
      initial === 'r' ||
      initial === 'z' ||
      initial === 'c' ||
      initial === 's');

  const initInfo = initial ? INITIAL_HINTS[initial] : undefined;
  let finalInfo = FINAL_APPROX[final];

  if (isUmlaut) {
    if (final === 'u') {
      finalInfo = FINAL_APPROX['ü'];
    } else if (final === 'ue') {
      finalInfo = FINAL_APPROX['üe'];
    } else if (final === 'uan') {
      finalInfo = FINAL_APPROX['üan'];
    } else if (final === 'un') {
      finalInfo = FINAL_APPROX['ün'];
    }
  } else if (isApicalI) {
    finalInfo = {
      approx: 'ê/i (tumpul)',
      tip: 'Huruf "i" setelah zh/ch/sh/r/z/c/s TIDAK dibaca "ii", melainkan bunyi tumpul datar ("êr/zz").',
    };
  }

  const initSound = initial ? INITIAL_PLAIN_MAP[initial] ?? initial : '';
  const finalSound = finalInfo ? finalInfo.approx.split(' ')[0] : final;

  let approxId = '';
  if (isApicalI) {
    approxId = `${initSound}-e (bukan "${initSound}i")`;
  } else if (initial === 'y' && final.startsWith('u')) {
    approxId = finalSound;
  } else if (initial === 'y' && final === 'i') {
    approxId = 'i';
  } else if (initial === 'w' && final === 'u') {
    approxId = 'u';
  } else if (initial === 'y' && final === 'in') {
    approxId = 'in';
  } else if (initial === 'y' && final === 'ing') {
    approxId = 'ing';
  } else {
    approxId = `${initSound}${finalSound}`;
  }

  const tipParts: string[] = [];
  if (initInfo) tipParts.push(initInfo.tip);
  if (finalInfo?.tip) tipParts.push(finalInfo.tip);

  const breathTag = isUmlaut
    ? 'Bibir bulat ü'
    : initInfo?.tag ?? (final.includes('ü') ? 'Bibir bulat ü' : null);

  return {
    raw: cleanRaw,
    plain,
    tone,
    initial,
    final,
    approxId,
    mouthTip:
      tipParts.join(' ') ||
      'Ucapkan dengan rileks dan ikuti naik-turun nada Mandarinnya.',
    breathTag,
  };
}

export function getPhoneticBreakdown(pinyin: string): SyllablePhonetics[] {
  const parts = pinyin
    .trim()
    .split(/\s+/)
    .map((p) => p.replace(/[()[\],.!?。，！？]/g, ''))
    .filter((p) => p.length > 0 && /[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/i.test(p));
  return parts.map(parseSyllable);
}

export const TONE_SHORT_LABELS: Record<MandarinTone, string> = {
  1: 'Nada 1 · Datar tinggi',
  2: 'Nada 2 · Naik',
  3: 'Nada 3 · Turun–naik',
  4: 'Nada 4 · Jatuh tegas',
  5: 'Nada netral · Ringan',
};

export const TONE_COLORS: Record<
  MandarinTone,
  { stroke: string; bg: string; text: string; border: string }
> = {
  1: {
    stroke: '#1E4D7B',
    bg: '#EAF2FA',
    text: '#143659',
    border: '#B4CFE9',
  },
  2: {
    stroke: '#B45309',
    bg: '#FEF3DC',
    text: '#92400E',
    border: '#F3D28F',
  },
  3: {
    stroke: '#6D28D9',
    bg: '#F3EFFE',
    text: '#5B21B6',
    border: '#D6C8FA',
  },
  4: {
    stroke: '#C9372C',
    bg: '#FDECE9',
    text: '#9F241B',
    border: '#F2BDB7',
  },
  5: {
    stroke: '#4E5D6C',
    bg: '#E9EDF3',
    text: '#445363',
    border: '#CBD4E0',
  },
};
