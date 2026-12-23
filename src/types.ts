export type KanaScript = 'hanzi' | 'pinyin';

export type KanaGroup = 'basic' | 'dakuten' | 'yoon';

export interface KanaItem {
  id: string; // e.g., 'hanzi:angka:一', 'pinyin:nada:mā'
  char: string; // Simplified Chinese character (Hanzi)
  romaji: string; // Pinyin with tone mark (e.g., 'yī', 'mǎ')
  meaning?: string; // Indonesian meaning for Hanzi/Pinyin anchor
  tone?: 1 | 2 | 3 | 4 | 5; // Mandarin tone (5 = neutral)
  script: KanaScript;
  group: KanaGroup;
  rowId: string;
  colIndex: number;
  exampleWord: string;
  exampleReading: string;
  exampleMeaning: string;
  tip: string;
}

export interface KanaRow {
  rowId: string;
  label: string;
  title: string;
  group: KanaGroup;
  note: string;
  chars: (string | null)[];
}

export interface LessonDef {
  id: string; // e.g., 'hanzi:basic:angka'
  script: KanaScript;
  group: KanaGroup;
  rowId: string;
  order: number;
  title: string;
  shortLabel: string;
  questionCount: number;
  note: string;
}

export type KanaDeliveryMode = 'choice' | 'listening' | 'typing' | 'writing';

export type VocabDeliveryMode = 'choice' | 'listening' | 'typing';

export type DrillMode = 'reading' | 'listening' | 'reverse' | 'typing' | 'writing';

export interface DrillQuestion {
  id: string;
  target: KanaItem;
  mode: DrillMode;
  options: KanaItem[];
  isReview?: boolean;
  isRetry?: boolean;
  hideGuide?: boolean;
}

export interface DrillAnswerRecord {
  question: DrillQuestion;
  selectedId: string;
  correct: boolean;
  xpEarned: number;
  timeMs: number;
  writingScore?: number;
}

export type TimerLimit = 0 | 10 | 5;

export interface ActiveDrillConfig {
  id: string;
  title: string;
  subtitle: string;
  kind: 'lesson' | 'custom' | 'testout' | 'retry' | 'writing-test';
  script: KanaScript | 'mixed';
  rowKeys?: string[];
  lessonId?: string;
  questions: DrillQuestion[];
  timerLimit: TimerLimit;
  passThreshold?: number;
  introItems?: KanaItem[];
  scope?: string;
}

export interface CharStat {
  correct: number;
  wrong: number;
}

export interface DailyActivity {
  xp: number;
  answers: number;
  correct: number;
  sessions: number;
}

export type SessionKind =
  | 'lesson'
  | 'custom'
  | 'testout'
  | 'retry'
  | 'writing-test'
  | 'speed-typing'
  | 'vocab-quiz';

export interface SessionRecord {
  id: string;
  kind: SessionKind;
  title: string;
  subtitle?: string;
  timestamp: number;
  score: number;
  total: number;
  accuracy: number;
  passed: boolean;
  xpEarned: number;
  durationMs: number;
  kpm?: number;
  avgWritingScore?: number;
  scope?: string;
}

export interface TestBestRecord {
  key: string;
  kind: SessionKind;
  scope: string;
  title: string;
  bestAccuracy: number;
  bestScore: number;
  total: number;
  bestKpm?: number;
  bestAvgWritingScore?: number;
  bestDurationMs?: number;
  attempts: number;
  passedCount: number;
  lastTimestamp: number;
}

export interface UserProgress {
  xp: number;
  dailyXp: number;
  streak: number;
  bestStreak: number;
  dayStreak: number;
  bestDayStreak: number;
  lastPracticeDate: string | null;
  masteredRows: Record<string, boolean>; // key: `${script}:${rowId}`
  completedLessons: string[];
  charStats: Record<string, CharStat>; // key: `${script}:${char}`
  vocabStats: Record<string, CharStat>; // key: vocab item id
  dailyHistory: Record<string, DailyActivity>; // key: YYYY-MM-DD
  sessionHistory: SessionRecord[];
  testRecords: Record<string, TestBestRecord>;
  selectedScript: KanaScript;
  activeLessonId: string;
  soundEnabled: boolean;
  timerLimit: TimerLimit;
  questionCountPref: 10 | 17 | 25;
  bestKpm: number;
  masteredVocab: string[];
  showVocabRomaji: boolean; // Pinyin visibility toggle
  showVocabKanji: boolean; // Hanzi visibility toggle
  kanaDeliveryModes: KanaDeliveryMode[];
  vocabDeliveryModes: VocabDeliveryMode[];
}

export type AppView = 'learn' | 'pronunciation' | 'vocab' | 'chart' | 'path' | 'progress' | 'testout';

export interface VocabCategory {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  sampleJp: string; // sample Chinese characters displayed on card
}

export interface VocabItem {
  id: string;
  categoryId: string;
  kana: string; // Hanzi (Simplified Chinese) or Pinyin fallback for TTS
  kanji?: string; // Simplified Hanzi
  romaji: string; // Pinyin with tone marks
  meaning: string; // Indonesian meaning
  pos: string; // Part of speech in Indonesian
  exampleJp: string; // Example sentence in Chinese
  examplePinyin?: string; // Example sentence in Pinyin
  exampleId: string; // Indonesian translation
}

export type VocabQuizMode = 'jp-to-id' | 'id-to-jp' | 'listening' | 'typing';

export interface VocabQuizQuestion {
  id: string;
  target: VocabItem;
  mode: VocabQuizMode;
  options: VocabItem[];
}

export interface VocabQuizConfig {
  title: string;
  subtitle: string;
  items: VocabItem[];
  questions: VocabQuizQuestion[];
  introItems?: VocabItem[];
}

export type SpeedTypingScope =
  | 'hanzi-basic'
  | 'pinyin-basic'
  | 'advanced'
  | 'hanzi-all'
  | 'pinyin-all'
  | 'mixed';

export type SpeedTypingDuration = 30 | 60 | 90 | 0;

export interface SpeedTypingConfig {
  scope: SpeedTypingScope;
  duration: SpeedTypingDuration;
  speakOnCorrect: boolean;
  customItems?: KanaItem[];
}
