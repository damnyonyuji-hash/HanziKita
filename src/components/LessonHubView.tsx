import { useState } from 'react';
import { Flame, Volume2, VolumeX, Clock, CheckCircle2, PenTool, Snail, Ear } from 'lucide-react';
import {
  ROW_META,
  getKanaByRow,
  getLessonById,
  getLessonsByScriptAndGroup,
  getRowOrderForGroup,
} from '../data/kana';
import {
  KanaDeliveryMode,
  KanaItem,
  KanaScript,
  LessonDef,
  TimerLimit,
  UserProgress,
} from '../types';
import { playTapSound, speakChinese } from '../utils/audio';
import { KanaChartGrid } from './KanaChartGrid';
import { WritingPracticeModal } from './WritingPracticeModal';
import { KANA_MODE_OPTIONS, ModeSelector } from './ModeSelector';
import { PhoneticBreakdownStrip } from './ToneContourBadge';

interface LessonHubViewProps {
  progress: UserProgress;
  onSelectScript: (script: KanaScript) => void;
  onSelectLesson: (lesson: LessonDef) => void;
  onCycleQuestionCount: () => void;
  onCycleTimerLimit: () => void;
  onToggleSound: () => void;
  onToggleKanaMode: (mode: KanaDeliveryMode) => void;
  onStartLesson: (lesson: LessonDef) => void;
  onOpenTestOut: () => void;
  onOpenFullChart: () => void;
  onOpenPronunciation: () => void;
}

const TIMER_LABELS: Record<TimerLimit, string> = {
  0: 'Tanpa batas',
  10: '10 detik',
  5: '5 detik',
};

const TONE_LABELS: Record<number, string> = {
  1: 'Nada 1 (datar)',
  2: 'Nada 2 (naik)',
  3: 'Nada 3 (turun-naik)',
  4: 'Nada 4 (turun)',
  5: 'Nada netral',
};

export function LessonHubView({
  progress,
  onSelectScript,
  onSelectLesson,
  onCycleQuestionCount,
  onCycleTimerLimit,
  onToggleSound,
  onToggleKanaMode,
  onStartLesson,
  onOpenTestOut,
  onOpenFullChart,
  onOpenPronunciation,
}: LessonHubViewProps) {
  const [pulsingChar, setPulsingChar] = useState<string | null>(null);
  const [inspectedItem, setInspectedItem] = useState<KanaItem | null>(null);
  const [writingStartIdx, setWritingStartIdx] = useState<number | null>(null);

  const activeLesson = getLessonById(progress.activeLessonId);
  const currentScript = progress.selectedScript;
  const displayLesson =
    activeLesson.script === currentScript
      ? activeLesson
      : getLessonsByScriptAndGroup(currentScript, 'basic')[0];

  const todayLetters = getKanaByRow(currentScript, displayLesson.rowId);
  const isCurrentMastered =
    !!progress.masteredRows[`${currentScript}:${displayLesson.rowId}`];

  const basicRowOrder = getRowOrderForGroup('basic', currentScript);
  const dakutenRowOrder = getRowOrderForGroup('dakuten', currentScript);
  const yoonRowOrder = getRowOrderForGroup('yoon', currentScript);

  const basicMasteredCount = basicRowOrder.filter(
    (rid) => progress.masteredRows[`${currentScript}:${rid}`]
  ).length;
  const scriptLabel = currentScript === 'hanzi' ? 'Hanzi' : 'Pinyin';

  const handleTapLetter = (item: KanaItem) => {
    setPulsingChar(item.id);
    setInspectedItem(item);
    speakChinese(item.char, { enabled: progress.soundEnabled });
    window.setTimeout(() => {
      setPulsingChar((prev) => (prev === item.id ? null : prev));
    }, 380);
  };

  const handleChartSelectRow = (rowId: string) => {
    const meta = ROW_META[rowId];
    if (!meta) return;
    const found = getLessonById(`${currentScript}:${meta.group}:${rowId}`);
    onSelectLesson(found);
    setInspectedItem(null);
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-3.5 pb-24 pt-4 sm:px-6 sm:pt-10 lg:px-8 lg:pb-24">
      {/* Clean top workspace strip: script toggle + quiet progress summary */}
      <div className="mb-5 flex flex-col gap-3 border-b border-[#DFE5ED] pb-3.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-4 lg:mb-8">
        <div
          role="tablist"
          aria-label="Pilih materi aksara"
          className="grid w-full grid-cols-2 items-center gap-1 rounded-xl bg-[#E6EBF1] p-1 sm:inline-flex sm:w-auto"
        >
          {(['hanzi', 'pinyin'] as KanaScript[]).map((script) => {
            const active = currentScript === script;
            return (
              <button
                key={script}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  onSelectScript(script);
                  setInspectedItem(null);
                }}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-white text-[#1E4D7B] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                {script === 'hanzi' ? 'Hanzi · 字' : 'Pinyin · 声'}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 text-sm tabular-nums sm:justify-end sm:gap-4">
          <div className="flex items-center gap-2.5">
            {progress.streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFEAE6] px-2.5 py-0.5 text-xs font-bold text-[#C9372C]">
                <Flame className="h-3.5 w-3.5 fill-current" />
                {progress.streak}
              </span>
            )}
            <span className="whitespace-nowrap text-sm font-bold text-[#A66200]">
              {progress.xp} <span className="text-xs font-semibold">XP</span>
            </span>
            <span className="text-xs text-[#697888]">
              {basicMasteredCount}/{basicRowOrder.length} kelompok
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onToggleSound();
            }}
            aria-label={progress.soundEnabled ? 'Bisukan suara' : 'Aktifkan suara'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DFE5ED] bg-white text-[#4E5D6C] transition-colors hover:border-[#C8D1DD] hover:text-[#16202A] sm:h-9 sm:w-9"
          >
            {progress.soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#C9372C]" />
            )}
          </button>
        </div>
      </div>

      {/* Main 2-column layout on desktop, clean mobile stack */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Today's Drill card */}
        <section className="flex flex-col items-center lg:col-span-5">
          <div className="w-full max-w-md">
            <div className="text-center">
              <p className="text-sm font-medium text-[#4E5D6C]">
                {scriptLabel}
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                Pelajaran {displayLesson.order}
                {isCurrentMastered && (
                  <>
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1E4D7B]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Dikuasai
                    </span>
                  </>
                )}
              </p>
              <h1
                className="mt-1.5 text-[26px] font-extrabold tracking-tight text-[#16202A] sm:mt-2 sm:text-[34px]"
                style={{ textWrap: 'balance' }}
              >
                Latihan hari ini
              </h1>
            </div>

            {/* Split stats box: Questions | Per question */}
            <div className="mt-5 grid grid-cols-2 divide-x divide-[#DFE5ED] overflow-hidden rounded-2xl border border-[#DFE5ED] bg-white sm:mt-6">
              <button
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  onCycleQuestionCount();
                }}
                className="group flex flex-col items-center justify-center px-2.5 py-3.5 transition-colors hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E4D7B] sm:px-4 sm:py-4"
                title="Ketuk untuk mengubah jumlah pertanyaan"
              >
                <span className="text-[11px] font-medium text-[#697888] sm:text-xs">Pertanyaan</span>
                <span className="mt-0.5 text-xl font-extrabold tabular-nums text-[#16202A] transition-colors group-hover:text-[#1E4D7B] sm:mt-1 sm:text-2xl">
                  {progress.questionCountPref}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  onCycleTimerLimit();
                }}
                className="group flex flex-col items-center justify-center px-2.5 py-3.5 transition-colors hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E4D7B] sm:px-4 sm:py-4"
                title="Ketuk untuk mengatur batas waktu per soal"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#697888] sm:text-xs">
                  <Clock className="h-3 w-3" />
                  Per soal
                </span>
                <span className="mt-0.5 whitespace-nowrap text-base font-extrabold text-[#16202A] transition-colors group-hover:text-[#1E4D7B] sm:mt-1 sm:text-xl">
                  {TIMER_LABELS[progress.timerLimit]}
                </span>
              </button>
            </div>

            {/* Today's characters — tap to hear */}
            <div className="mt-4 rounded-3xl border border-dashed border-[#D0D8E3] bg-[#FFFFFF]/80 px-2.5 py-4 sm:mt-5 sm:px-5 sm:py-5">
              <p className="text-center text-[11px] font-medium text-[#4E5D6C] sm:text-xs">
                {displayLesson.title} — ketuk untuk dengar
              </p>

              <div
                className={`mt-3.5 grid gap-1.5 sm:mt-4 sm:gap-2.5 ${
                  todayLetters.length === 5
                    ? 'grid-cols-5'
                    : todayLetters.length === 4
                    ? 'grid-cols-4'
                    : 'grid-cols-3'
                }`}
              >
                {todayLetters.map((item) => {
                  const isPulsing = pulsingChar === item.id;
                  const isActiveTip = inspectedItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTapLetter(item)}
                      className={`btn-tactile relative flex min-w-0 flex-col items-center justify-center rounded-xl border bg-white py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] sm:rounded-2xl sm:py-3 ${
                        isActiveTip
                          ? 'border-[#1E4D7B] bg-[#F0F6FC]'
                          : 'border-[#DFE5ED] hover:border-[#B8C2D0]'
                      }`}
                    >
                      {isPulsing && (
                        <span
                          aria-hidden="true"
                          className="animate-ripple pointer-events-none absolute inset-0 rounded-xl border-2 border-[#1E4D7B] sm:rounded-2xl"
                        />
                      )}
                      <span className="font-zh text-[22px] font-medium leading-none text-[#16202A] sm:text-[28px]">
                        {item.char}
                      </span>
                      <span className="mt-1.5 text-[11px] font-semibold text-[#1E4D7B] sm:mt-2 sm:text-xs">
                        {item.romaji}
                      </span>
                      {item.meaning && (
                        <span className="mt-0.5 max-w-full truncate px-1 text-[9.5px] font-medium text-[#697888]">
                          {item.meaning}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Helpful mnemonic tip or selected character detail */}
              <div className="mt-3.5 min-h-[40px] px-1 text-center text-[11px] leading-relaxed text-[#4E5D6C] sm:mt-4 sm:min-h-[46px] sm:text-xs">
                {inspectedItem ? (
                  <div className="animate-card-enter space-y-2">
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      <PhoneticBreakdownStrip
                        pinyin={inspectedItem.romaji}
                        soundEnabled={progress.soundEnabled}
                        showTip={false}
                        compact
                      />
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(inspectedItem.char, {
                            rate: 0.56,
                            enabled: progress.soundEnabled,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#DFE5ED] bg-white px-2.5 py-1 text-[10.5px] font-semibold text-[#16202A] hover:border-[#1E4D7B]"
                      >
                        <Snail className="h-3 w-3 text-[#1E4D7B]" />
                        Pelan
                      </button>
                    </div>
                    <p>
                      <span className="font-zh font-semibold text-[#16202A]">
                        {inspectedItem.char}
                      </span>{' '}
                      (<strong className="text-[#1E4D7B]">{inspectedItem.romaji}</strong>
                      {inspectedItem.meaning ? ` · ${inspectedItem.meaning}` : ''}
                      {inspectedItem.tone ? ` · ${TONE_LABELS[inspectedItem.tone]}` : ''}) —{' '}
                      {inspectedItem.tip}
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(inspectedItem.exampleWord, {
                            rate: 0.72,
                            enabled: progress.soundEnabled,
                          })
                        }
                        className="inline-flex items-center gap-1 font-medium text-[#1E4D7B] underline decoration-[#1E4D7B]/40 underline-offset-2 hover:decoration-[#1E4D7B]"
                      >
                        Contoh: <span className="font-zh">{inspectedItem.exampleWord}</span>{' '}
                        ({inspectedItem.exampleReading} · {inspectedItem.exampleMeaning})
                      </button>
                    </div>
                  </div>
                ) : (
                  <p>{displayLesson.note}</p>
                )}
              </div>

              {/* Direct writing & pronunciation practice triggers */}
              <div className="mt-3 flex flex-wrap justify-center gap-2 border-t border-[#E6EBF1] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playTapSound(progress.soundEnabled);
                    const startAt = inspectedItem
                      ? Math.max(0, todayLetters.findIndex((k) => k.id === inspectedItem.id))
                      : 0;
                    setWritingStartIdx(startAt);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FA] px-3.5 py-1.5 text-xs font-semibold text-[#1A446E] transition-colors hover:bg-[#D6E6F5]"
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Latihan menulis
                </button>
                <button
                  type="button"
                  onClick={onOpenPronunciation}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE5ED] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#16202A] transition-colors hover:border-[#1E4D7B] hover:text-[#1E4D7B]"
                >
                  <Ear className="h-3.5 w-3.5 text-[#1E4D7B]" />
                  Bandingkan nada &amp; bunyi
                </button>
              </div>
            </div>

            {/* Mobile-only chart placement right below characters */}
            <div className="mt-5 lg:hidden">
              <div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
                <p className="text-[11px] font-medium text-[#4E5D6C] sm:text-xs">
                  Posisimu di tabel {scriptLabel.toLowerCase()} (biru = hari ini)
                </p>
                <button
                  type="button"
                  onClick={onOpenFullChart}
                  className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-[#1E4D7B]"
                >
                  {currentScript === 'hanzi' ? 'Radikal & lain' : 'Final lanjut'}
                </button>
              </div>
              <KanaChartGrid
                script={currentScript}
                activeRowId={displayLesson.rowId}
                masteredRows={progress.masteredRows}
                soundEnabled={progress.soundEnabled}
                onSelectRow={handleChartSelectRow}
                onInspectChar={handleTapLetter}
                compact
              />
            </div>

            {/* Delivery mode picker + test-out link + big emerald Start CTA */}
            <div className="mt-5 flex flex-col items-stretch gap-3.5 sm:mt-6 sm:gap-4">
              <ModeSelector
                options={KANA_MODE_OPTIONS}
                selected={progress.kanaDeliveryModes}
                onToggle={onToggleKanaMode}
                soundEnabled={progress.soundEnabled}
                label="Cara penyampaian materi & latihan"
              />

              <button
                type="button"
                onClick={onOpenTestOut}
                className="self-center text-center text-xs font-semibold text-[#1E4D7B] underline decoration-[#1E4D7B]/60 underline-offset-4 transition-colors hover:text-[#143659] sm:text-sm"
              >
                Sudah hafal {scriptLabel.toLowerCase()}? Ikut tes langsung
              </button>

              <button
                type="button"
                onClick={() => onStartLesson(displayLesson)}
                className="btn-primary-tactile w-full rounded-2xl bg-[#1E4D7B] py-3.5 text-base font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7FA] sm:py-4"
              >
                Mulai belajar
              </button>
              <p className="text-center text-[11px] text-[#697888]">
                Dimulai dari pengenalan aksara &amp; cara mengingat, lalu latihan sesuai opsi yang dipilih.
              </p>
            </div>
          </div>
        </section>

        {/* Right column (desktop): Interactive Mandarin Chart & Quick Group Picker */}
        <section className="hidden lg:col-span-7 lg:block">
          <div className="rounded-3xl border border-[#DFE5ED] bg-white p-6 xl:p-8">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#16202A]">
                  Posisimu di tabel {scriptLabel.toLowerCase()}
                </h2>
                <p className="mt-1 text-xs text-[#4E5D6C]">
                  Klik kelompok atau aksara mana saja untuk langsung mendengar dan mengganti pelajaran.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenFullChart}
                className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#1E4D7B] hover:underline"
              >
                Pilih banyak kelompok
              </button>
            </div>

            <KanaChartGrid
              script={currentScript}
              activeRowId={displayLesson.rowId}
              masteredRows={progress.masteredRows}
              soundEnabled={progress.soundEnabled}
              onSelectRow={handleChartSelectRow}
              onInspectChar={handleTapLetter}
            />

            {/* Legend */}
            <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#E7ECF2] pt-4 text-xs text-[#4E5D6C]">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-[#1E4D7B]" />
                Sedang dipelajari
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-[#E4EEF8]" />
                Dikuasai
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-[#D2DAE5] bg-transparent" />
                Belum dipelajari
              </span>
            </div>

            {/* Quick group jump for Advanced & Radicals / Finals */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold text-[#4E5D6C]">
                  {currentScript === 'hanzi' ? 'Hanzi Lanjutan' : 'Pasangan Nada'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {dakutenRowOrder.map((rid) => {
                    const active = displayLesson.rowId === rid;
                    const mastered = !!progress.masteredRows[`${currentScript}:${rid}`];
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => handleChartSelectRow(rid)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#1E4D7B] text-white'
                            : mastered
                            ? 'bg-[#E4EEF8] text-[#1A446E] hover:bg-[#D0E2F2]'
                            : 'bg-[#ECEFF4] text-[#4E5D6C] hover:bg-[#DFE5ED] hover:text-[#16202A]'
                        }`}
                      >
                        {ROW_META[rid]?.label || rid}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-[#4E5D6C]">
                  {currentScript === 'hanzi' ? 'Radikal Umum' : 'Final Majemuk'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {yoonRowOrder.map((rid) => {
                    const active = displayLesson.rowId === rid;
                    const mastered = !!progress.masteredRows[`${currentScript}:${rid}`];
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => handleChartSelectRow(rid)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#1E4D7B] text-white'
                            : mastered
                            ? 'bg-[#E4EEF8] text-[#1A446E] hover:bg-[#D0E2F2]'
                            : 'bg-[#ECEFF4] text-[#4E5D6C] hover:bg-[#DFE5ED] hover:text-[#16202A]'
                        }`}
                      >
                        {ROW_META[rid]?.label || rid}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {writingStartIdx !== null && (
        <WritingPracticeModal
          items={todayLetters}
          initialIndex={writingStartIdx}
          soundEnabled={progress.soundEnabled}
          onClose={() => setWritingStartIdx(null)}
        />
      )}
    </main>
  );
}
