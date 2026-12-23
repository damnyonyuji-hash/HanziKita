import { useEffect, useState } from 'react';
import { Check, PenTool, Play, Snail, Volume2, X } from 'lucide-react';
import { ROW_META, getKanaByRow, getRowOrderForGroup } from '../data/kana';
import { KanaDeliveryMode, KanaGroup, KanaItem, KanaScript, UserProgress } from '../types';
import { playTapSound, speakChinese } from '../utils/audio';
import { getRowAccuracy } from '../utils/storage';
import { WritingPracticeModal } from './WritingPracticeModal';
import { KANA_MODE_OPTIONS, ModeSelector } from './ModeSelector';
import { PhoneticBreakdownStrip } from './ToneContourBadge';

interface ChartExplorerViewProps {
  progress: UserProgress;
  onSelectScript: (script: KanaScript) => void;
  onToggleKanaMode: (mode: KanaDeliveryMode) => void;
  onStartCustomDrill: (script: KanaScript, rowIds: string[]) => void;
}

const TONE_LABELS: Record<number, string> = {
  1: 'Nada 1 (datar)',
  2: 'Nada 2 (naik)',
  3: 'Nada 3 (turun-naik)',
  4: 'Nada 4 (turun)',
  5: 'Nada netral',
};

function getGroupsForScript(script: KanaScript): { id: KanaGroup; label: string; count: string }[] {
  if (script === 'pinyin') {
    return [
      { id: 'basic', label: 'Dasar', count: '50' },
      { id: 'dakuten', label: 'Pasangan Nada', count: '20' },
      { id: 'yoon', label: 'Final Lanjut', count: '15' },
    ];
  }
  return [
    { id: 'basic', label: 'Dasar', count: '50' },
    { id: 'dakuten', label: 'Lanjutan', count: '25' },
    { id: 'yoon', label: 'Radikal', count: '18' },
  ];
}

export function ChartExplorerView({
  progress,
  onSelectScript,
  onToggleKanaMode,
  onStartCustomDrill,
}: ChartExplorerViewProps) {
  const script = progress.selectedScript;
  const [group, setGroup] = useState<KanaGroup>('basic');
  const [selectedRows, setSelectedRows] = useState<string[]>(() =>
    getRowOrderForGroup('basic', progress.selectedScript).slice(0, 2)
  );
  const [inspected, setInspected] = useState<KanaItem | null>(() => {
    const firstRow = getRowOrderForGroup('basic', progress.selectedScript)[0];
    return getKanaByRow(progress.selectedScript, firstRow)[0] || null;
  });
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [writingModalOpen, setWritingModalOpen] = useState(false);

  const groups = getGroupsForScript(script);
  const rowIds = getRowOrderForGroup(group, script);

  // Keep selectedRows and inspected aligned whenever script changes externally
  useEffect(() => {
    const validForScript = getRowOrderForGroup(group, script);
    setSelectedRows((prev) => {
      const kept = prev.filter((r) => ROW_META[r]?.script === script);
      return kept.length > 0 ? kept : validForScript.slice(0, 2);
    });
    setInspected((prev) => {
      if (prev && prev.script === script) return prev;
      return getKanaByRow(script, validForScript[0])[0] || null;
    });
  }, [script, group]);

  const toggleRow = (rowId: string) => {
    playTapSound(progress.soundEnabled);
    setSelectedRows((prev) =>
      prev.includes(rowId) ? prev.filter((r) => r !== rowId) : [...prev, rowId]
    );
  };

  const selectAllInGroup = () => {
    playTapSound(progress.soundEnabled);
    setSelectedRows((prev) => {
      const merged = new Set([...prev, ...rowIds]);
      return Array.from(merged);
    });
  };

  const clearSelection = () => {
    playTapSound(progress.soundEnabled);
    setSelectedRows([]);
  };

  const handleInspect = (item: KanaItem) => {
    setInspected(item);
    setMobileDrawerOpen(true);
    speakChinese(item.char, { enabled: progress.soundEnabled });
  };

  const selectedCharCount = selectedRows.reduce(
    (sum, rid) => sum + getKanaByRow(script, rid).length,
    0
  );

  const inspectedStat = inspected
    ? progress.charStats[`${inspected.script}:${inspected.char}`]
    : undefined;
  const inspectedTotal = inspectedStat
    ? inspectedStat.correct + inspectedStat.wrong
    : 0;
  const inspectedAcc =
    inspectedTotal > 0
      ? Math.round(((inspectedStat?.correct || 0) / inspectedTotal) * 100)
      : null;

  const renderInspectorContent = (isDrawer = false) => {
    if (!inspected) return null;
    return (
      <>
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-semibold text-[#697888]">
            {inspected.script === 'hanzi' ? 'Hanzi' : 'Pinyin'} ·{' '}
            {ROW_META[inspected.rowId]?.title}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                speakChinese(inspected.char, {
                  rate: 0.56,
                  enabled: progress.soundEnabled,
                })
              }
              aria-label="Putar pelan"
              title="Putar pelan (0.55×)"
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#DFE5ED] bg-[#F5F7FA] px-2.5 text-[11px] font-semibold text-[#16202A] transition-colors hover:border-[#1E4D7B] sm:h-10"
            >
              <Snail className="h-3.5 w-3.5 text-[#1E4D7B]" />
              Pelan
            </button>
            <button
              type="button"
              onClick={() =>
                speakChinese(inspected.char, {
                  enabled: progress.soundEnabled,
                })
              }
              aria-label="Putar pelafalan aksara"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF2FA] text-[#1A446E] transition-colors hover:bg-[#D2E3F3] sm:h-10 sm:w-10"
            >
              <Volume2 className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            {isDrawer && (
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Tutup detail aksara"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFE5ED] bg-white text-[#4E5D6C]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className={isDrawer ? 'my-3 flex items-center gap-5' : 'my-6 flex flex-col items-center'}>
          <span
            className={`font-zh font-medium leading-none text-[#16202A] ${
              isDrawer ? 'text-6xl' : 'text-8xl'
            }`}
          >
            {inspected.char}
          </span>
          <div className={isDrawer ? '' : 'mt-3 text-center'}>
            <span className="text-2xl font-extrabold text-[#1E4D7B]">
              {inspected.romaji}
            </span>
            {inspected.meaning && (
              <p className="mt-0.5 text-sm font-bold text-[#16202A]">
                {inspected.meaning}
              </p>
            )}
            {inspected.tone && (
              <p className="mt-0.5 text-[11px] font-semibold text-[#697888]">
                {TONE_LABELS[inspected.tone]}
              </p>
            )}
            {isDrawer && (
              <p className="mt-1 text-xs leading-relaxed text-[#334150]">
                {inspected.tip}
              </p>
            )}
          </div>
        </div>

        <div className="mb-4">
          <PhoneticBreakdownStrip
            pinyin={inspected.romaji}
            soundEnabled={progress.soundEnabled}
            showTip={!isDrawer}
          />
        </div>

        <div className="space-y-3.5 border-t border-[#E6EBF1] pt-4 text-sm sm:space-y-4 sm:pt-5">
          {!isDrawer && (
            <div>
              <p className="text-xs font-semibold text-[#697888]">Cara mengingat</p>
              <p className="mt-1 leading-relaxed text-[#334150]">
                {inspected.tip}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F5F7FA] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#697888]">Contoh kata</p>
              <p className="font-zh mt-0.5 truncate text-lg font-semibold text-[#16202A]">
                {inspected.exampleWord}
              </p>
              <p className="truncate text-xs text-[#4E5D6C]">
                {inspected.exampleReading} · {inspected.exampleMeaning}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakChinese(inspected.exampleWord, {
                  enabled: progress.soundEnabled,
                })
              }
              aria-label="Dengar contoh kata"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1E4D7B] shadow-sm hover:bg-[#EAF2FA]"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>

          {inspectedAcc !== null && (
            <div className="flex items-center justify-between text-xs tabular-nums">
              <span className="text-[#697888]">Statistik aksara ini</span>
              <span className="font-bold text-[#16202A]">
                {inspectedAcc}% tepat ({inspectedStat?.correct}/{inspectedTotal})
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                playTapSound(progress.soundEnabled);
                setMobileDrawerOpen(false);
                setWritingModalOpen(true);
              }}
              className="btn-tactile inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1E4D7B] bg-[#EAF2FA] py-3 text-xs font-bold text-[#1A446E] sm:text-sm"
            >
              <PenTool className="h-3.5 w-3.5" />
              Latih tulis
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileDrawerOpen(false);
                onStartCustomDrill(script, [inspected.rowId]);
              }}
              className="btn-primary-tactile rounded-xl bg-[#1E4D7B] py-3 text-xs font-bold text-white sm:text-sm"
            >
              Latih kelompok
            </button>
          </div>
        </div>
      </>
    );
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-3.5 pb-28 pt-5 sm:px-6 sm:pt-9 lg:px-8 lg:pb-24">
      <div className="flex flex-col gap-4 border-b border-[#DFE5ED] pb-4 lg:flex-row lg:items-end lg:justify-between lg:pb-5">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#16202A] sm:text-3xl">
            Tabel Hanzi &amp; Pinyin
          </h1>
          <p className="mt-1 text-xs text-[#4E5D6C] sm:text-sm">
            Ketuk aksara untuk mendengar pelafalan Mandarin, atau centang beberapa kelompok untuk latihan khusus.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          {/* Script switch */}
          <div className="grid grid-cols-2 rounded-xl bg-[#E6EBF1] p-1 sm:inline-flex">
            {(['hanzi', 'pinyin'] as KanaScript[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  onSelectScript(s);
                  const nextRows = getRowOrderForGroup(group, s);
                  setSelectedRows(nextRows.slice(0, 2));
                  setInspected(getKanaByRow(s, nextRows[0])[0] || null);
                }}
                className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  script === s
                    ? 'bg-white text-[#1E4D7B] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                {s === 'hanzi' ? 'Hanzi' : 'Pinyin'}
              </button>
            ))}
          </div>

          {/* Group switch */}
          <div className="grid grid-cols-3 rounded-xl bg-[#E6EBF1] p-1 sm:inline-flex">
            {groups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  setGroup(g.id);
                  const firstRow = getRowOrderForGroup(g.id, script)[0];
                  setInspected(getKanaByRow(script, firstRow)[0] || null);
                }}
                className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all sm:px-3 sm:text-xs ${
                  group === g.id
                    ? 'bg-white text-[#16202A] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                {g.label} <span className="text-[#7E8C9A]">{g.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick selection actions */}
      <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
          <button
            type="button"
            onClick={selectAllInGroup}
            className="text-[#1E4D7B] hover:underline"
          >
            Pilih semua {groups.find((g) => g.id === group)?.label.toLowerCase()}
          </button>
          {selectedRows.length > 0 && (
            <>
              <span aria-hidden="true" className="text-[#BEC8D5]">
                ·
              </span>
              <button
                type="button"
                onClick={clearSelection}
                className="inline-flex items-center gap-1 text-[#4E5D6C] hover:text-[#16202A]"
              >
                <X className="h-3.5 w-3.5" />
                Bersihkan ({selectedRows.length} kelompok)
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          disabled={selectedRows.length === 0}
          onClick={() => onStartCustomDrill(script, selectedRows)}
          className="btn-primary-tactile inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E4D7B] px-5 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none sm:w-auto"
        >
          <Play className="h-4 w-4 fill-current" />
          Latih pilihan ({selectedCharCount} aksara)
        </button>
      </div>

      <div className="mt-3.5 max-w-xl">
        <ModeSelector
          options={KANA_MODE_OPTIONS}
          selected={progress.kanaDeliveryModes}
          onToggle={onToggleKanaMode}
          soundEnabled={progress.soundEnabled}
          label="Cara penyampaian latihan pilihan"
        />
      </div>

      {/* Main layout: rows table on left, sticky inspector on desktop */}
      <div className="mt-5 grid grid-cols-1 items-start gap-7 lg:mt-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-8">
          {rowIds.map((rid) => {
            const meta = ROW_META[rid];
            const items = getKanaByRow(script, rid);
            const isSelected = selectedRows.includes(rid);
            const isMastered = !!progress.masteredRows[`${script}:${rid}`];
            const acc = getRowAccuracy(
              progress,
              script,
              items.map((k) => k.char)
            );

            return (
              <div
                key={rid}
                className={`flex flex-col gap-2.5 rounded-2xl border bg-white p-3 transition-colors sm:flex-row sm:items-center sm:gap-3 sm:p-4 ${
                  isSelected
                    ? 'border-[#1E4D7B] bg-[#F3F7FC]'
                    : 'border-[#DFE5ED] hover:border-[#C4CDD9]'
                }`}
              >
                {/* Row checkbox selector */}
                <button
                  type="button"
                  onClick={() => toggleRow(rid)}
                  className="flex shrink-0 items-center gap-2.5 text-left sm:w-40 sm:gap-3"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-[#1E4D7B] bg-[#1E4D7B] text-white'
                        : 'border-[#BEC8D5] bg-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <div className="flex min-w-0 flex-1 items-baseline justify-between gap-2 sm:block">
                    <p className="truncate text-sm font-bold text-[#16202A]">
                      {meta?.title || rid}
                    </p>
                    <p className="shrink-0 whitespace-nowrap text-[11px] tabular-nums text-[#697888]">
                      {isMastered
                        ? 'Dikuasai'
                        : acc !== null
                        ? `Akurasi ${acc}%`
                        : `${items.length} aksara`}
                    </p>
                  </div>
                </button>

                {/* Character tiles */}
                <div
                  className={`grid flex-1 gap-1.5 sm:gap-2 ${
                    items.length === 3 ? 'grid-cols-3' : 'grid-cols-5'
                  }`}
                >
                  {items.map((item) => {
                    const active = inspected?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleInspect(item)}
                        className={`flex min-w-0 flex-col items-center justify-center rounded-xl border py-2 transition-all active:scale-95 sm:py-2.5 ${
                          active
                            ? 'border-[#1E4D7B] bg-[#1E4D7B] text-white'
                            : 'border-[#DFE5ED] bg-[#F5F7FA] text-[#16202A] hover:border-[#1E4D7B]/50 hover:bg-white'
                        }`}
                      >
                        <span className="font-zh text-lg font-medium leading-none sm:text-2xl">
                          {item.char}
                        </span>
                        <span
                          className={`mt-1 text-[10px] font-semibold sm:text-[11px] ${
                            active ? 'text-white/95' : 'text-[#1E4D7B]'
                          }`}
                        >
                          {item.romaji}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky character detail inspector (desktop) */}
        <aside className="hidden lg:sticky lg:top-20 lg:col-span-4 lg:block">
          {inspected ? (
            <div className="rounded-3xl border border-[#DFE5ED] bg-white p-6">
              {renderInspectorContent(false)}
            </div>
          ) : null}
        </aside>
      </div>

      {/* Mobile slide-up detail drawer when tapping a character */}
      {mobileDrawerOpen && inspected && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-black/35 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="animate-sheet-up pb-safe-lg w-full rounded-t-[26px] border-t-4 border-[#1E4D7B] bg-white px-4 pt-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {renderInspectorContent(true)}
          </div>
        </div>
      )}

      {writingModalOpen && inspected && (
        <WritingPracticeModal
          items={getKanaByRow(inspected.script, inspected.rowId)}
          initialIndex={Math.max(
            0,
            getKanaByRow(inspected.script, inspected.rowId).findIndex(
              (k) => k.id === inspected.id
            )
          )}
          soundEnabled={progress.soundEnabled}
          onClose={() => setWritingModalOpen(false)}
        />
      )}
    </main>
  );
}
