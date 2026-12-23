import { KanaItem } from '../types';

const TONE_MAP: Record<string, string> = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü',
};

export function stripPinyinTones(input: string): string {
  return input
    .toLowerCase()
    .split('')
    .map((ch) => TONE_MAP[ch] ?? ch)
    .join('');
}

function normalizePinyinCompact(input: string): string {
  return stripPinyinTones(input)
    .replace(/[1-5]/g, '')
    .replace(/['’\-_\s·.,!?()，。！？]/g, '')
    .replace(/ü/g, 'u');
}

function normalizePinyinWithV(input: string): string {
  return stripPinyinTones(input)
    .replace(/[1-5]/g, '')
    .replace(/['’\-_\s·.,!?()，。！？]/g, '')
    .replace(/ü/g, 'v');
}

export function getAcceptedRomaji(item: KanaItem): string[] {
  const raw = item.romaji.toLowerCase().trim();
  const baseNoTone = stripPinyinTones(raw);
  const uForm = baseNoTone.replace(/ü/g, 'u');
  const vForm = baseNoTone.replace(/ü/g, 'v');
  const set = new Set<string>([raw, baseNoTone, uForm, vForm]);
  if (item.tone && item.tone >= 1 && item.tone <= 4) {
    set.add(`${uForm}${item.tone}`);
    set.add(`${vForm}${item.tone}`);
  }
  return Array.from(set).filter(Boolean);
}

export function evaluateTypingInput(
  rawInput: string,
  item: KanaItem
): 'exact' | 'prefix' | 'wrong' {
  const cleaned = rawInput.trim().toLowerCase();
  if (!cleaned) return 'prefix';

  // Direct Hanzi input check
  if (cleaned === item.char) {
    return 'exact';
  }

  const accepted = getAcceptedRomaji(item);
  // Accept immediately if user finishes typing the tone-less or exact syllable
  const compactUser = normalizePinyinCompact(cleaned);
  const vUser = normalizePinyinWithV(cleaned);

  if (
    accepted.includes(cleaned) ||
    accepted.includes(compactUser) ||
    accepted.includes(vUser)
  ) {
    return 'exact';
  }

  if (
    accepted.some(
      (a) => a.startsWith(cleaned) || a.startsWith(compactUser) || a.startsWith(vUser)
    )
  ) {
    return 'prefix';
  }
  return 'wrong';
}

function buildVocabPinyinCandidates(rawPinyin: string): string[] {
  const candidates = new Set<string>();
  const parts = rawPinyin.split('/').map((s) => s.trim());

  for (const part of parts) {
    if (!part) continue;
    const rawClean = part.toLowerCase().replace(/['’\-_\s·.,!?()，。！？]/g, '');
    const uClean = normalizePinyinCompact(part);
    const vClean = normalizePinyinWithV(part);
    if (rawClean) candidates.add(rawClean);
    if (uClean) candidates.add(uClean);
    if (vClean) candidates.add(vClean);
  }
  return Array.from(candidates);
}

export function evaluateVocabTyping(
  rawInput: string,
  item: { romaji: string; kana: string; kanji?: string }
): boolean {
  const cleaned = rawInput.trim();
  if (!cleaned) return false;

  const zhClean = cleaned.replace(/[\s・，。！？]/g, '');
  if (zhClean === item.kana.replace(/[\s・，。！？]/g, '')) return true;
  if (item.kanji && zhClean === item.kanji.replace(/[\s・，。！？]/g, '')) return true;

  const uUser = normalizePinyinCompact(cleaned);
  const vUser = normalizePinyinWithV(cleaned);
  const candidates = buildVocabPinyinCandidates(item.romaji);

  return candidates.includes(uUser) || candidates.includes(vUser);
}

export function evaluateVocabTypingPrefix(
  rawInput: string,
  item: { romaji: string; kana: string; kanji?: string }
): 'exact' | 'prefix' | 'wrong' {
  const cleaned = rawInput.trim();
  if (!cleaned) return 'prefix';

  // Direct Hanzi IME input detection
  const zhClean = cleaned.replace(/[\s・，。！？]/g, '');
  if (/[\u4e00-\u9fff]/.test(zhClean)) {
    const kanaClean = item.kana.replace(/[\s・，。！？]/g, '');
    const kanjiClean = item.kanji ? item.kanji.replace(/[\s・，。！？]/g, '') : '';
    if (zhClean === kanaClean || (kanjiClean && zhClean === kanjiClean)) {
      return 'exact';
    }
    if (kanaClean.startsWith(zhClean) || (kanjiClean && kanjiClean.startsWith(zhClean))) {
      return 'prefix';
    }
    return 'wrong';
  }

  const uUser = normalizePinyinCompact(cleaned);
  const vUser = normalizePinyinWithV(cleaned);
  if (!uUser && !vUser) return 'prefix';

  const targets = buildVocabPinyinCandidates(item.romaji);
  if (targets.includes(uUser) || targets.includes(vUser)) {
    return 'exact';
  }
  if (targets.some((t) => t.startsWith(uUser) || t.startsWith(vUser))) {
    return 'prefix';
  }
  return 'wrong';
}
