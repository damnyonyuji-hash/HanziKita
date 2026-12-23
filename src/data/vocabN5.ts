import {
  VocabCategory,
  VocabDeliveryMode,
  VocabItem,
  VocabQuizConfig,
  VocabQuizMode,
  VocabQuizQuestion,
} from '../types';
import { VOCAB_PART_1 } from './vocabN5Part1';
import { VOCAB_PART_2 } from './vocabN5Part2';

export const VOCAB_CATEGORIES: VocabCategory[] = [
  { id: 'salam', order: 1, title: 'Salam & Ungkapan', subtitle: 'Sapaan dan frasa sopan sehari-hari', sampleJp: '你好' },
  { id: 'angka', order: 2, title: 'Angka & Jumlah', subtitle: 'Bilangan dasar 0 sampai ratusan', sampleJp: '一·二·三' },
  { id: 'waktu', order: 3, title: 'Waktu & Hari', subtitle: 'Hari, bulan, tahun, dan bagian waktu', sampleJp: '今天' },
  { id: 'orang', order: 4, title: 'Orang & Keluarga', subtitle: 'Kata ganti, keluarga, dan profesi', sampleJp: '家人' },
  { id: 'benda', order: 5, title: 'Benda Sehari-hari', subtitle: 'Barang rumah, kantor, dan elektronik', sampleJp: '书·手机' },
  { id: 'makanan', order: 6, title: 'Makanan & Minuman', subtitle: 'Menu makan, buah, dan minuman umum', sampleJp: '米饭·茶' },
  { id: 'tempat', order: 7, title: 'Tempat & Transportasi', subtitle: 'Lokasi kota, negara, dan transportasi', sampleJp: '学校·车' },
  { id: 'kerja-1', order: 8, title: 'Kata Kerja Utama', subtitle: 'Aktivitas inti yang paling sering dipakai', sampleJp: '吃·喝' },
  { id: 'kerja-2', order: 9, title: 'Kata Kerja Harian', subtitle: 'Kerja, belajar, belanja, dan perasaan', sampleJp: '工作' },
  { id: 'sifat', order: 10, title: 'Kata Sifat Dasar', subtitle: 'Ukuran, suhu, rasa, harga, dan kualitas', sampleJp: '大·小' },
  { id: 'emosi', order: 11, title: 'Emosi & Kondisi', subtitle: 'Perasaan, kondisi fisik, dan jarak', sampleJp: '高兴' },
  { id: 'tanya', order: 12, title: 'Arah, Tanya & Tunjuk', subtitle: 'Posisi, kata tunjuk, dan kata tanya', sampleJp: '什么' },
];

export const ALL_VOCAB_N5: VocabItem[] = [...VOCAB_PART_1, ...VOCAB_PART_2];

export function getVocabByCategory(categoryId: string): VocabItem[] {
  return ALL_VOCAB_N5.filter((v) => v.categoryId === categoryId);
}

export function getCategoryById(categoryId: string): VocabCategory | undefined {
  return VOCAB_CATEGORIES.find((c) => c.id === categoryId);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function resolveVocabModes(deliveryModes?: VocabDeliveryMode[]): VocabQuizMode[] {
  const chosen =
    deliveryModes && deliveryModes.length > 0
      ? deliveryModes
      : (['choice', 'listening', 'typing'] as VocabDeliveryMode[]);
  const modes: VocabQuizMode[] = [];
  if (chosen.includes('choice')) modes.push('jp-to-id');
  if (chosen.includes('listening')) modes.push('listening');
  if (chosen.includes('typing')) modes.push('typing');
  if (chosen.includes('choice')) modes.push('id-to-jp');
  return modes.length > 0 ? modes : ['jp-to-id', 'id-to-jp'];
}

export function createVocabQuiz(
  title: string,
  subtitle: string,
  items: VocabItem[],
  questionCount = 12,
  deliveryModes?: VocabDeliveryMode[]
): VocabQuizConfig {
  const source = items.length >= 4 ? items : ALL_VOCAB_N5;
  const picked = shuffle(source).slice(0, Math.min(questionCount, source.length));
  const modes = resolveVocabModes(deliveryModes);

  const questions: VocabQuizQuestion[] = picked.map((target, idx) => {
    const distractors: VocabItem[] = [];
    const usedIds = new Set<string>([target.id]);
    const usedMeanings = new Set<string>([target.meaning]);

    const sameCat = shuffle(source.filter((v) => v.categoryId === target.categoryId));
    for (const cand of sameCat) {
      if (distractors.length >= 3) break;
      if (usedIds.has(cand.id) || usedMeanings.has(cand.meaning)) continue;
      distractors.push(cand);
      usedIds.add(cand.id);
      usedMeanings.add(cand.meaning);
    }

    if (distractors.length < 3) {
      const others = shuffle(ALL_VOCAB_N5);
      for (const cand of others) {
        if (distractors.length >= 3) break;
        if (usedIds.has(cand.id) || usedMeanings.has(cand.meaning)) continue;
        distractors.push(cand);
        usedIds.add(cand.id);
        usedMeanings.add(cand.meaning);
      }
    }

    return {
      id: `vq-${target.id}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      target,
      mode: modes[idx % modes.length],
      options: shuffle([target, ...distractors]),
    };
  });

  const introMap = new Map<string, VocabItem>();
  questions.forEach((q) => {
    introMap.set(q.target.id, q.target);
  });

  return {
    title,
    subtitle,
    items: source,
    questions,
    introItems: Array.from(introMap.values()),
  };
}
