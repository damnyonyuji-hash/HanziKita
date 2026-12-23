import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookA,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Keyboard,
  PenTool,
  RotateCcw,
  Target,
  Trash2,
  Trophy,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { ALL_KANA, getKanaByGroup } from '../data/kana';
import { ALL_VOCAB_N5, VOCAB_CATEGORIES, getVocabByCategory } from '../data/vocabN5';
import {
  AppView,
  KanaItem,
  SessionKind,
  SpeedTypingConfig,
  TestBestRecord,
  UserProgress,
} from '../types';
import { playTapSound, speakChinese } from '../utils/audio';
import {
  getLevelInfo,
  getRecentDayKeys,
  getTodayKey,
  getWeakKanaItems,
} from '../utils/storage';
import { TestScope, WritingTestScope } from './TestOutView';

interface ProgressViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onStartTest: (scope: TestScope) => void;
  onStartSpeedTyping: (config: SpeedTypingConfig) => void;
  onStartWritingTest: (scope: WritingTestScope, hideGuide: boolean) => void;
  onRetryWeakKana: (items: KanaItem[]) => void;
  onResetProgress: () => void;
}

type RecordFilter = 'all' | 'testout' | 'speed-typing' | 'writing-test' | 'vocab-quiz';

const FILTER_TABS: { id: RecordFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'testout', label: 'Tes Pilihan' },
  { id: 'speed-typing', label: 'Ketik Cepat' },
  { id: 'writing-test', label: 'Menulis' },
  { id: 'vocab-quiz', label: 'Kuis HSK 1' },
];

const SHORT_DAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const SHORT_MONTHS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function formatDuration(ms: number): string {
  if (!ms || ms <= 0) return '—';
  const totalSec = Math.max(1, Math.round(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins === 0) return `${secs} dtk`;
  return `${mins}m ${String(secs).padStart(2, '0')}d`;
}

function formatDayLabel(dayKey: string): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  return `${SHORT_DAYS_ID[date.getDay()]}, ${d} ${SHORT_MONTHS_ID[(m || 1) - 1]}`;
}

function formatRelativeTime(ts: number): string {
  const diffMin = Math.floor((Date.now() - ts) / 60000);
  if (diffMin < 1) return 'Baru saja';
  if (diffMin < 60) return `${diffMin} mnt lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  const d = new Date(ts);
  return `${d.getDate()} ${SHORT_MONTHS_ID[d.getMonth()]} · ${String(
    d.getHours()
  ).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function getKindMeta(kind: SessionKind): {
  label: string;
  icon: typeof BookOpen;
  badgeClass: string;
} {
  switch (kind) {
    case 'testout':
      return {
        label: 'Tes Pilihan',
        icon: Trophy,
        badgeClass: 'bg-[#FEF3DC] text-[#A66200]',
      };
    case 'speed-typing':
      return {
        label: 'Ketik Cepat',
        icon: Keyboard,
        badgeClass: 'bg-[#EAF2FA] text-[#1A446E]',
      };
    case 'writing-test':
      return {
        label: 'Tes Menulis',
        icon: PenTool,
        badgeClass: 'bg-[#EEF2FF] text-[#3730A3]',
      };
    case 'vocab-quiz':
      return {
        label: 'Kuis HSK 1',
        icon: BookA,
        badgeClass: 'bg-[#FCE7F3] text-[#9D174D]',
      };
    case 'retry':
      return {
        label: 'Ulangi',
        icon: RotateCcw,
        badgeClass: 'bg-[#FDECE9] text-[#A5281F]',
      };
    case 'custom':
      return {
        label: 'Tabel Aksara',
        icon: Target,
        badgeClass: 'bg-[#EAF2FA] text-[#1A446E]',
      };
    default:
      return {
        label: 'Materi',
        icon: BookOpen,
        badgeClass: 'bg-[#EBEEF4] text-[#4E5D6C]',
      };
  }
}

export function ProgressView({
  progress,
  onNavigate,
  onStartTest,
  onStartSpeedTyping,
  onStartWritingTest,
  onRetryWeakKana,
  onResetProgress,
}: ProgressViewProps) {
  const [recordFilter, setRecordFilter] = useState<RecordFilter>('all');
  const [selectedDay, setSelectedDay] = useState<string>(() => getTodayKey());
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const today = getTodayKey();
  const levelInfo = getLevelInfo(progress.xp);

  // Aggregate overall accuracy across Mandarin characters and HSK 1 Vocab
  const overallStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    Object.values(progress.charStats || {}).forEach((s) => {
      correct += s.correct;
      wrong += s.wrong;
    });
    Object.values(progress.vocabStats || {}).forEach((s) => {
      correct += s.correct;
      wrong += s.wrong;
    });
    const total = correct + wrong;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;
    return { correct, wrong, total, accuracy };
  }, [progress.charStats, progress.vocabStats]);

  // Script & HSK 1 mastery breakdowns
  const masteryBreakdown = useMemo(() => {
    const countMastered = (script: 'hanzi' | 'pinyin', group: 'basic' | 'dakuten' | 'yoon') => {
      const items = getKanaByGroup(script, group);
      const done = items.filter((item) => progress.masteredRows[`${script}:${item.rowId}`]).length;
      return { done, total: items.length, pct: Math.round((done / Math.max(items.length, 1)) * 100) };
    };

    const hanziBasic = countMastered('hanzi', 'basic');
    const hanziDakuten = countMastered('hanzi', 'dakuten');
    const hanziYoon = countMastered('hanzi', 'yoon');

    const pinyinBasic = countMastered('pinyin', 'basic');
    const pinyinDakuten = countMastered('pinyin', 'dakuten');
    const pinyinYoon = countMastered('pinyin', 'yoon');

    const hanziAllDone = hanziBasic.done + hanziDakuten.done + hanziYoon.done;
    const hanziAllTotal = hanziBasic.total + hanziDakuten.total + hanziYoon.total;
    const pinyinAllDone = pinyinBasic.done + pinyinDakuten.done + pinyinYoon.done;
    const pinyinAllTotal = pinyinBasic.total + pinyinDakuten.total + pinyinYoon.total;

    const masteredVocabSet = new Set(progress.masteredVocab || []);
    const vocabDone = ALL_VOCAB_N5.filter((w) => masteredVocabSet.has(w.id)).length;
    const vocabTotal = ALL_VOCAB_N5.length;
    const categoriesCompleted = VOCAB_CATEGORIES.filter((cat) => {
      const words = getVocabByCategory(cat.id);
      return words.length > 0 && words.every((w) => masteredVocabSet.has(w.id));
    }).length;

    return {
      hanzi: {
        allDone: hanziAllDone,
        allTotal: hanziAllTotal,
        allPct: Math.round((hanziAllDone / Math.max(hanziAllTotal, 1)) * 100),
        groups: [
          { label: 'Dasar', ...hanziBasic },
          { label: 'Lanjutan', ...hanziDakuten },
          { label: 'Radikal', ...hanziYoon },
        ],
      },
      pinyin: {
        allDone: pinyinAllDone,
        allTotal: pinyinAllTotal,
        allPct: Math.round((pinyinAllDone / Math.max(pinyinAllTotal, 1)) * 100),
        groups: [
          { label: 'Dasar', ...pinyinBasic },
          { label: 'Pasangan Nada', ...pinyinDakuten },
          { label: 'Final Lanjut', ...pinyinYoon },
        ],
      },
      vocab: {
        done: vocabDone,
        total: vocabTotal,
        pct: Math.round((vocabDone / Math.max(vocabTotal, 1)) * 100),
        categoriesCompleted,
        categoriesTotal: VOCAB_CATEGORIES.length,
      },
    };
  }, [progress.masteredRows, progress.masteredVocab]);

  // Last 14 days activity data
  const recentDays = useMemo(() => {
    const keys = getRecentDayKeys(14);
    const items = keys.map((key) => {
      const data = progress.dailyHistory?.[key] || {
        xp: 0,
        answers: 0,
        correct: 0,
        sessions: 0,
      };
      const [, , dd] = key.split('-');
      const d = new Date(`${key}T12:00:00`);
      return {
        key,
        dayNum: Number(dd),
        dayShort: SHORT_DAYS_ID[d.getDay()][0],
        ...data,
        accuracy: data.answers > 0 ? Math.round((data.correct / data.answers) * 100) : null,
      };
    });
    const maxXp = Math.max(50, ...items.map((i) => i.xp));
    const activeDays = items.filter((i) => i.xp > 0 || i.answers > 0).length;
    const totalSessions14 = items.reduce((acc, i) => acc + i.sessions, 0);
    return { items, maxXp, activeDays, totalSessions14 };
  }, [progress.dailyHistory]);

  const activeDayInfo =
    recentDays.items.find((d) => d.key === selectedDay) ||
    recentDays.items[recentDays.items.length - 1];

  // Saved test records list
  const testRecordList = useMemo(() => {
    const all = Object.values(progress.testRecords || {}) as TestBestRecord[];
    const filtered =
      recordFilter === 'all' ? all : all.filter((r) => r.kind === recordFilter);
    return filtered.sort((a, b) => b.lastTimestamp - a.lastTimestamp);
  }, [progress.testRecords, recordFilter]);

  const weakKana = useMemo(
    () => getWeakKanaItems(progress, ALL_KANA, 10),
    [progress]
  );

  const historyList = progress.sessionHistory || [];
  const visibleHistory = showAllHistory ? historyList : historyList.slice(0, 8);

  const totalMasteredAll =
    masteryBreakdown.hanzi.allDone + masteryBreakdown.pinyin.allDone;
  const totalKanaAll =
    masteryBreakdown.hanzi.allTotal + masteryBreakdown.pinyin.allTotal;

  // Quick starter challenges for untried exams
  const quickChallenges = useMemo(() => {
    const recs = progress.testRecords || {};
    const list: {
      id: string;
      title: string;
      meta: string;
      icon: typeof Trophy;
      action: () => void;
    }[] = [];
    if (!recs['testout:hanzi-basic']) {
      list.push({
        id: 'tc-hanzi',
        title: 'Tes Hanzi Dasar',
        meta: '20 soal · Target 80%',
        icon: Trophy,
        action: () => onStartTest('hanzi-basic'),
      });
    }
    if (!recs['speed-typing:hanzi-basic:60']) {
      list.push({
        id: 'tc-speed',
        title: 'Tes Ketik Cepat 60 dtk',
        meta: 'Cetak rekor aksara/menit',
        icon: Keyboard,
        action: () =>
          onStartSpeedTyping({
            scope: 'hanzi-basic',
            duration: 60,
            speakOnCorrect: true,
          }),
      });
    }
    if (!recs['writing-test:hanzi-basic:guided']) {
      list.push({
        id: 'tc-write',
        title: 'Tes Menulis Hanzi',
        meta: '10 aksara dengan panduan',
        icon: PenTool,
        action: () => onStartWritingTest('hanzi-basic', false),
      });
    }
    return list;
  }, [progress.testRecords, onStartTest, onStartSpeedTyping, onStartWritingTest]);

  return (
    <main className="mx-auto w-full max-w-5xl px-3.5 pb-24 pt-5 sm:px-6 sm:pt-9 lg:px-8 lg:pb-24">
      {/* Header & Level Summary */}
      <div className="flex flex-col gap-4 border-b border-[#DFE5ED] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#16202A] sm:text-3xl">
            Progres &amp; Rekor
          </h1>
          <p className="mt-1 text-xs text-[#4E5D6C] sm:text-sm">
            Pantau perkembangan belajarmu, konsistensi harian, dan rekor tes terbaik.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#DFE5ED] bg-white px-4 py-3 sm:min-w-[270px]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E4D7B] text-sm font-extrabold tabular-nums text-white">
            Lv.{levelInfo.level}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-xs font-extrabold text-[#16202A]">
                {levelInfo.title}
              </p>
              <span className="shrink-0 text-[10px] font-semibold tabular-nums text-[#697888]">
                {levelInfo.currentXp}/{levelInfo.nextLevelXp} XP
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E6EBF1]">
              <div
                className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
                style={{ width: `${levelInfo.pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4 Compact KPI Tiles */}
      <section className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#DFE5ED] bg-white p-3.5 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-[#697888]">Total XP</p>
            <Zap className="h-4 w-4 text-[#A66200]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#16202A] sm:text-3xl">
            {progress.xp.toLocaleString('id-ID')}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#1E4D7B]">
            +{progress.dailyXp} XP hari ini
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFE5ED] bg-white p-3.5 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-[#697888]">Streak Harian</p>
            <Flame className="h-4 w-4 text-[#C9372C]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#16202A] sm:text-3xl">
            {progress.dayStreak || 0}{' '}
            <span className="text-xs font-bold text-[#697888] sm:text-sm">hari</span>
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#4E5D6C]">
            Rekor terbaik: {progress.bestDayStreak || 0} hari
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFE5ED] bg-white p-3.5 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-[#697888]">Akurasi Total</p>
            <Target className="h-4 w-4 text-[#1E4D7B]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#16202A] sm:text-3xl">
            {overallStats.accuracy !== null ? `${overallStats.accuracy}%` : '—'}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#4E5D6C]">
            {overallStats.total > 0
              ? `${overallStats.correct}/${overallStats.total} benar`
              : 'Belum ada jawaban'}
          </p>
        </div>

        <div className="rounded-2xl border border-[#DFE5ED] bg-white p-3.5 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-[#697888]">Rekor Ketik</p>
            <Trophy className="h-4 w-4 text-[#A66200]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#16202A] sm:text-3xl">
            {progress.bestKpm > 0 ? progress.bestKpm : '—'}{' '}
            {progress.bestKpm > 0 && (
              <span className="text-xs font-bold text-[#697888] sm:text-sm">a/m</span>
            )}
          </p>
          <button
            type="button"
            onClick={() =>
              onStartSpeedTyping({
                scope: 'hanzi-basic',
                duration: 60,
                speakOnCorrect: true,
              })
            }
            className="mt-1 text-[11px] font-semibold text-[#1E4D7B] hover:underline"
          >
            {progress.bestKpm > 0 ? 'Pecahkan rekor →' : 'Mulai tes ketik →'}
          </button>
        </div>
      </section>

      {/* Mastery Breakdown */}
      <section className="mt-5 rounded-[24px] border border-[#DFE5ED] bg-white p-4 sm:mt-6 sm:rounded-[28px] sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-base font-extrabold text-[#16202A] sm:text-lg">
            Penguasaan Materi
          </h2>
          <p className="text-xs font-medium text-[#697888] tabular-nums">
            {totalMasteredAll}/{totalKanaAll} aksara · {masteryBreakdown.vocab.done}/
            {masteryBreakdown.vocab.total} kosakata HSK 1
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Hanzi */}
          <div className="rounded-2xl border border-[#E6EBF1] bg-[#F5F7FA] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-zh flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FA] text-base font-bold text-[#1E4D7B]">
                  字
                </span>
                <p className="text-sm font-extrabold text-[#16202A]">Hanzi</p>
              </div>
              <span className="text-sm font-extrabold tabular-nums text-[#1E4D7B]">
                {masteryBreakdown.hanzi.allPct}%
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {masteryBreakdown.hanzi.groups.map((g) => (
                <div key={g.label}>
                  <div className="flex justify-between text-[11px] font-medium text-[#4E5D6C] tabular-nums">
                    <span>{g.label}</span>
                    <span>
                      {g.done}/{g.total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#DCE2EB]">
                    <div
                      className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
                      style={{ width: `${g.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pinyin */}
          <div className="rounded-2xl border border-[#E6EBF1] bg-[#F5F7FA] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-zh flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FA] text-base font-bold text-[#1E4D7B]">
                  声
                </span>
                <p className="text-sm font-extrabold text-[#16202A]">Pinyin</p>
              </div>
              <span className="text-sm font-extrabold tabular-nums text-[#1E4D7B]">
                {masteryBreakdown.pinyin.allPct}%
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {masteryBreakdown.pinyin.groups.map((g) => (
                <div key={g.label}>
                  <div className="flex justify-between text-[11px] font-medium text-[#4E5D6C] tabular-nums">
                    <span>{g.label}</span>
                    <span>
                      {g.done}/{g.total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#DCE2EB]">
                    <div
                      className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
                      style={{ width: `${g.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kosakata HSK 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6EBF1] bg-[#F5F7FA] p-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF3DC] text-[#A66200]">
                    <BookA className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-extrabold text-[#16202A]">Kosakata HSK 1</p>
                </div>
                <span className="text-sm font-extrabold tabular-nums text-[#A66200]">
                  {masteryBreakdown.vocab.pct}%
                </span>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-[11px] font-medium text-[#4E5D6C] tabular-nums">
                  <span>Kata dikuasai</span>
                  <span>
                    {masteryBreakdown.vocab.done}/{masteryBreakdown.vocab.total}
                  </span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#DCE2EB]">
                  <div
                    className="h-full rounded-full bg-[#F59E0B] transition-all duration-300"
                    style={{ width: `${masteryBreakdown.vocab.pct}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[11px] text-[#4E5D6C]">
                  {masteryBreakdown.vocab.categoriesCompleted} dari{' '}
                  {masteryBreakdown.vocab.categoriesTotal} tema selesai penuh.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('vocab')}
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#1E4D7B] hover:underline"
            >
              Buka kosakata HSK 1
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 14-Day Activity Chart */}
      <section className="mt-5 rounded-[24px] border border-[#DFE5ED] bg-white p-4 sm:mt-6 sm:rounded-[28px] sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#16202A] sm:text-lg">
              <Calendar className="h-4 w-4 text-[#1E4D7B]" />
              Aktivitas 14 Hari Terakhir
            </h2>
            <p className="mt-0.5 text-xs text-[#697888]">
              {recentDays.activeDays} hari aktif · {recentDays.totalSessions14} sesi selesai
            </p>
          </div>

          {activeDayInfo && (
            <div className="rounded-xl bg-[#F5F7FA] px-3 py-2 text-xs tabular-nums">
              <span className="font-bold text-[#16202A]">
                {activeDayInfo.key === today ? 'Hari ini' : formatDayLabel(activeDayInfo.key)}
              </span>
              <span className="mx-1.5 text-[#B4BFCD]">·</span>
              <span className="font-bold text-[#1E4D7B]">{activeDayInfo.xp} XP</span>
              {activeDayInfo.answers > 0 && (
                <>
                  <span className="mx-1.5 text-[#B4BFCD]">·</span>
                  <span className="text-[#4E5D6C]">
                    {activeDayInfo.answers} soal ({activeDayInfo.accuracy}%)
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 grid h-32 grid-cols-[repeat(14,minmax(0,1fr))] items-end gap-1 sm:gap-2">
          {recentDays.items.map((day) => {
            const isSelected = day.key === activeDayInfo?.key;
            const isToday = day.key === today;
            const heightPct =
              day.xp > 0 ? Math.max(14, Math.round((day.xp / recentDays.maxXp) * 100)) : 6;
            return (
              <button
                key={day.key}
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  setSelectedDay(day.key);
                }}
                aria-label={`${formatDayLabel(day.key)}: ${day.xp} XP`}
                className="group flex h-full flex-col items-center justify-end gap-1.5 focus:outline-none"
              >
                <div className="flex w-full flex-1 items-end justify-center">
                  <span
                    className={`w-full max-w-[26px] rounded-t-md transition-all duration-200 ${
                      day.xp > 0
                        ? isToday
                          ? 'bg-[#1E4D7B]'
                          : isSelected
                          ? 'bg-[#143659]'
                          : 'bg-[#5B8FC0] group-hover:bg-[#1E4D7B]'
                        : isSelected
                        ? 'bg-[#C6CFD9]'
                        : 'bg-[#E6EBF1] group-hover:bg-[#D5DCE6]'
                    } ${isSelected ? 'ring-2 ring-[#1E4D7B]/30 ring-offset-1' : ''}`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span
                  className={`text-[9.5px] font-semibold tabular-nums sm:text-[10px] ${
                    isToday
                      ? 'font-extrabold text-[#1E4D7B]'
                      : isSelected
                      ? 'text-[#16202A]'
                      : 'text-[#7E8C9A]'
                  }`}
                >
                  {day.dayNum}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Best Test Records */}
      <section className="mt-5 rounded-[24px] border border-[#DFE5ED] bg-white p-4 sm:mt-6 sm:rounded-[28px] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#16202A] sm:text-lg">
              <Trophy className="h-4 w-4 text-[#A66200]" />
              Rekor Terbaik per Tes
            </h2>
            <p className="mt-0.5 text-xs text-[#697888]">
              Skor tertinggimu untuk setiap jenis tes dan kuis HSK 1.
            </p>
          </div>
          <span className="text-xs font-semibold tabular-nums text-[#4E5D6C]">
            Combo benar terbaik: {progress.bestStreak}x
          </span>
        </div>

        {/* Filter pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playTapSound(progress.soundEnabled);
                setRecordFilter(tab.id);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                recordFilter === tab.id
                  ? 'bg-[#1E4D7B] text-white'
                  : 'bg-[#EBEEF4] text-[#4E5D6C] hover:bg-[#DCE2EB] hover:text-[#16202A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {testRecordList.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {testRecordList.map((rec) => {
              const meta = getKindMeta(rec.kind);
              const Icon = meta.icon;
              return (
                <div
                  key={rec.key}
                  className="rounded-2xl border border-[#E6EBF1] bg-[#F5F7FA] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.badgeClass}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-[#16202A]">
                          {rec.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#697888]">
                          {meta.label} · {rec.attempts}x dicoba
                        </p>
                      </div>
                    </div>
                    {rec.passedCount > 0 && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EAF2FA] px-2 py-0.5 text-[10px] font-bold text-[#1A446E]">
                        <CheckCircle2 className="h-3 w-3" />
                        Lulus
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#DCE2EB] pt-2.5 text-xs tabular-nums">
                    {rec.kind === 'speed-typing' ? (
                      <>
                        <span className="font-extrabold text-[#1E4D7B]">
                          {rec.bestKpm ?? 0} aksara/mnt
                        </span>
                        <span className="text-[#4E5D6C]">
                          Terbaik {rec.bestScore} benar
                        </span>
                        <span className="text-[#4E5D6C]">
                          Akurasi {rec.bestAccuracy}%
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-extrabold text-[#1E4D7B]">
                          Akurasi {rec.bestAccuracy}%
                        </span>
                        <span className="text-[#4E5D6C]">
                          Skor {rec.bestScore}/{rec.total}
                        </span>
                        {rec.bestAvgWritingScore !== undefined && (
                          <span className="text-[#3730A3] font-semibold">
                            Kemiripan {rec.bestAvgWritingScore}%
                          </span>
                        )}
                        {rec.bestDurationMs && (
                          <span className="inline-flex items-center gap-1 text-[#697888]">
                            <Clock className="h-3 w-3" />
                            {formatDuration(rec.bestDurationMs)}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-[#CFD7E2] bg-[#F5F7FA] px-4 py-6 text-center">
            <p className="text-sm font-bold text-[#16202A]">
              Belum ada rekor untuk kategori ini
            </p>
            <p className="mt-1 text-xs text-[#697888]">
              Selesaikan satu tes untuk mulai menyimpan rekor terbaikmu di sini.
            </p>
          </div>
        )}

        {/* Quick starter tests not taken yet */}
        {recordFilter === 'all' && quickChallenges.length > 0 && (
          <div className="mt-4 border-t border-[#E6EBF1] pt-4">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#697888]">
              Belum dicoba
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {quickChallenges.map((ch) => {
                const Icon = ch.icon;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={ch.action}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#DFE5ED] bg-white px-3 py-2.5 text-left transition-colors hover:border-[#1E4D7B]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-[#1E4D7B]" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#16202A]">
                          {ch.title}
                        </p>
                        <p className="truncate text-[10px] text-[#697888]">{ch.meta}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#1E4D7B]" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Weak Character Practice */}
      {weakKana.length > 0 && (
        <section className="mt-5 rounded-[24px] border border-[#DFE5ED] bg-white p-4 sm:mt-6 sm:rounded-[28px] sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-extrabold text-[#16202A] sm:text-lg">
                Aksara yang Perlu Dilatih
              </h2>
              <p className="mt-0.5 text-xs text-[#697888]">
                Ketuk aksara untuk mendengar pelafalannya, atau ulangi semuanya sekaligus.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRetryWeakKana(weakKana.map((w) => w.item))}
              className="btn-primary-tactile inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1E4D7B] px-4 py-2 text-xs font-bold text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Latih {weakKana.length} aksara ini
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-2.5">
            {weakKana.map(({ item, correct, wrong, accuracy }) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  speakChinese(item.char, { enabled: progress.soundEnabled, rate: 0.85 })
                }
                className="flex items-center justify-between gap-2 rounded-2xl border border-[#F5D6D2] bg-[#FFF9F8] px-3 py-2.5 text-left transition-colors hover:border-[#D1382D]"
              >
                <div>
                  <p className="font-zh text-2xl font-medium leading-none text-[#16202A]">
                    {item.char}
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-[#4E5D6C]">
                    {item.romaji}
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-xs font-extrabold text-[#C9372C]">{accuracy}%</p>
                  <p className="text-[10px] text-[#697888]">
                    {correct}✓ {wrong}✗
                  </p>
                  <Volume2 className="ml-auto mt-0.5 h-3 w-3 text-[#697888]" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Session History */}
      <section className="mt-5 rounded-[24px] border border-[#DFE5ED] bg-white p-4 sm:mt-6 sm:rounded-[28px] sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-[#16202A] sm:text-lg">
              Riwayat Sesi Terbaru
            </h2>
            <p className="mt-0.5 text-xs text-[#697888]">
              {historyList.length > 0
                ? `${historyList.length} sesi tersimpan di perangkat ini`
                : 'Setiap latihan dan tes yang selesai akan tercatat otomatis.'}
            </p>
          </div>
        </div>

        {visibleHistory.length > 0 ? (
          <div className="mt-4 divide-y divide-[#E6EBF1]">
            {visibleHistory.map((item) => {
              const meta = getKindMeta(item.kind);
              const Icon = meta.icon;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.badgeClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#16202A]">
                        {item.title}
                      </p>
                      <p className="truncate text-[11px] text-[#697888]">
                        {meta.label} · {formatRelativeTime(item.timestamp)}
                        {item.durationMs > 0 ? ` · ${formatDuration(item.durationMs)}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right tabular-nums">
                    <p
                      className={`text-xs font-extrabold sm:text-sm ${
                        item.passed ? 'text-[#1E4D7B]' : 'text-[#C9372C]'
                      }`}
                    >
                      {item.kind === 'speed-typing'
                        ? `${item.kpm ?? 0} a/m`
                        : `${item.accuracy}%`}
                    </p>
                    <p className="text-[10px] font-medium text-[#697888] sm:text-[11px]">
                      {item.score}/{item.total}
                      {item.xpEarned > 0 ? ` · +${item.xpEarned} XP` : ''}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-[#CFD7E2] bg-[#F5F7FA] px-4 py-7 text-center">
            <p className="text-sm font-bold text-[#16202A]">Riwayat masih kosong</p>
            <p className="mt-1 text-xs text-[#697888]">
              Mulai materi pertama atau tes singkat untuk melihat catatan belajarmu di sini.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="btn-primary-tactile mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1E4D7B] px-4 py-2 text-xs font-bold text-white"
            >
              Mulai belajar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {historyList.length > 8 && (
          <button
            type="button"
            onClick={() => {
              playTapSound(progress.soundEnabled);
              setShowAllHistory((prev) => !prev);
            }}
            className="mt-3 w-full rounded-xl border border-[#DFE5ED] bg-[#F5F7FA] py-2 text-xs font-semibold text-[#4E5D6C] transition-colors hover:border-[#BEC8D5] hover:text-[#16202A]"
          >
            {showAllHistory
              ? 'Tampilkan lebih sedikit'
              : `Lihat semua (${historyList.length} sesi)`}
          </button>
        )}
      </section>

      {/* Subtle data management footer */}
      <div className="mt-6 flex flex-col items-start justify-between gap-2 rounded-2xl border border-[#DFE5ED] bg-[#F5F7FA] px-4 py-3 sm:flex-row sm:items-center">
        <p className="text-[11px] text-[#697888]">
          Semua progres dan rekor disimpan otomatis di browser perangkat ini.
        </p>
        <button
          type="button"
          onClick={() => {
            playTapSound(progress.soundEnabled);
            setConfirmResetOpen(true);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#C9372C] transition-colors hover:bg-[#FDECE9]"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Reset progres
        </button>
      </div>

      {/* In-app reset confirmation modal (no window.confirm) */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="animate-card-enter w-full max-w-sm rounded-[24px] border border-[#DFE5ED] bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FDECE9] text-[#C9372C]">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                aria-label="Tutup"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#697888] hover:bg-[#EBEEF4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <h3 id="reset-modal-title" className="mt-3 text-base font-extrabold text-[#16202A]">
              Reset semua progres?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4E5D6C]">
              XP, streak harian, penguasaan aksara, kosakata HSK 1, riwayat sesi, dan seluruh rekor tes di perangkat ini akan dihapus permanen.
            </p>
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="flex-1 rounded-xl border border-[#D5DCE6] bg-white py-2.5 text-xs font-bold text-[#4E5D6C] hover:bg-[#F5F7FA]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmResetOpen(false);
                }}
                className="btn-wrong-tactile flex-1 rounded-xl bg-[#D1382D] py-2.5 text-xs font-bold text-white"
              >
                Ya, reset
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
