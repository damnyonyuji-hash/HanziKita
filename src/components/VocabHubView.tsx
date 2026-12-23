import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  List,
  Play,
  RotateCw,
  Search,
  Snail,
  Volume2,
  X,
} from 'lucide-react';
import {
  ALL_VOCAB_N5,
  VOCAB_CATEGORIES,
  getCategoryById,
  getVocabByCategory,
} from '../data/vocabN5';
import { UserProgress, VocabDeliveryMode, VocabItem } from '../types';
import { playCorrectSound, playTapSound, speakChinese } from '../utils/audio';
import { ModeSelector, VOCAB_MODE_OPTIONS } from './ModeSelector';
import { PhoneticBreakdownStrip } from './ToneContourBadge';

interface VocabHubViewProps {
  progress: UserProgress;
  onToggleMastered: (vocabId: string, mastered: boolean) => void;
  onToggleRomaji: () => void;
  onToggleKanji: () => void;
  onToggleVocabMode: (mode: VocabDeliveryMode) => void;
  onStartQuiz: (title: string, subtitle: string, items: VocabItem[], count?: number) => void;
}

export function VocabHubView({
  progress,
  onToggleMastered,
  onToggleRomaji,
  onToggleKanji,
  onToggleVocabMode,
  onStartQuiz,
}: VocabHubViewProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [studyMode, setStudyMode] = useState<'list' | 'flashcard'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'learning' | 'mastered'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const masteredSet = useMemo(
    () => new Set(progress.masteredVocab || []),
    [progress.masteredVocab]
  );

  const totalMastered = masteredSet.size;
  const totalWords = ALL_VOCAB_N5.length;
  const overallPercent = Math.round((totalMastered / Math.max(totalWords, 1)) * 100);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return ALL_VOCAB_N5.filter(
      (item) =>
        item.kana.toLowerCase().includes(normalizedQuery) ||
        (item.kanji && item.kanji.includes(normalizedQuery)) ||
        item.romaji.toLowerCase().includes(normalizedQuery) ||
        item.meaning.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeCategory = selectedCategoryId
    ? getCategoryById(selectedCategoryId)
    : undefined;

  const categoryItems = useMemo(() => {
    const base = activeCategory ? getVocabByCategory(activeCategory.id) : searchResults;
    if (filterMode === 'mastered') return base.filter((v) => masteredSet.has(v.id));
    if (filterMode === 'learning') return base.filter((v) => !masteredSet.has(v.id));
    return base;
  }, [activeCategory, searchResults, filterMode, masteredSet]);

  const renderPrimaryJp = (item: VocabItem) => {
    if (progress.showVocabKanji && item.kanji) {
      return item.kanji;
    }
    return item.kana;
  };

  const handleOpenCategory = (catId: string) => {
    playTapSound(progress.soundEnabled);
    setSelectedCategoryId(catId);
    setStudyMode('list');
    setFilterMode('all');
    setExpandedId(null);
    setCardIndex(0);
    setCardFlipped(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCategories = () => {
    playTapSound(progress.soundEnabled);
    setSelectedCategoryId(null);
    setSearchQuery('');
    setExpandedId(null);
  };

  // Safe flashcard active item
  const safeCardIdx =
    categoryItems.length > 0 ? Math.min(cardIndex, categoryItems.length - 1) : 0;
  const activeCard = categoryItems[safeCardIdx];

  const handleMarkFlashcard = (mastered: boolean) => {
    if (!activeCard) return;
    onToggleMastered(activeCard.id, mastered);
    if (mastered) {
      playCorrectSound(2, progress.soundEnabled);
    } else {
      playTapSound(progress.soundEnabled);
    }
    setCardFlipped(false);
    if (safeCardIdx + 1 < categoryItems.length) {
      window.setTimeout(() => setCardIndex(safeCardIdx + 1), 120);
    } else {
      window.setTimeout(() => setCardIndex(0), 120);
    }
  };

  // Inside a category or active search
  if (activeCategory || normalizedQuery) {
    const baseItems = activeCategory
      ? getVocabByCategory(activeCategory.id)
      : searchResults;
    const catMasteredCount = baseItems.filter((v) => masteredSet.has(v.id)).length;

    return (
      <main className="mx-auto w-full max-w-4xl px-3.5 pb-24 pt-5 sm:px-6 sm:pt-8 lg:px-8 lg:pb-24">
        {/* Header bar */}
        <div className="flex flex-col gap-3 border-b border-[#DFE5ED] pb-4">
          <button
            type="button"
            onClick={handleBackToCategories}
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#4E5D6C] transition-colors hover:text-[#1E4D7B] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Semua kategori HSK 1
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#16202A] sm:text-3xl">
                {activeCategory
                  ? `${activeCategory.order}. ${activeCategory.title}`
                  : `Hasil pencarian "${searchQuery}"`}
              </h1>
              <p className="mt-0.5 text-xs tabular-nums text-[#4E5D6C] sm:text-sm">
                {activeCategory ? activeCategory.subtitle : `${baseItems.length} kata ditemukan`}
                {activeCategory && ` · ${catMasteredCount}/${baseItems.length} hafal`}
              </p>
            </div>

            {baseItems.length >= 4 && (
              <button
                type="button"
                onClick={() =>
                  onStartQuiz(
                    activeCategory
                      ? `Kuis: ${activeCategory.title}`
                      : 'Kuis Hasil Pencarian',
                    `${Math.min(12, baseItems.length)} kosakata HSK 1`,
                    baseItems,
                    Math.min(12, baseItems.length)
                  )
                }
                className="btn-primary-tactile inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E4D7B] px-5 py-2.5 text-sm font-bold text-white sm:w-auto"
              >
                <Play className="h-4 w-4 fill-current" />
                Kuis bab ini
              </button>
            )}
          </div>

          {baseItems.length >= 4 && (
            <div className="mt-1">
              <ModeSelector
                options={VOCAB_MODE_OPTIONS}
                selected={progress.vocabDeliveryModes}
                onToggle={onToggleVocabMode}
                soundEnabled={progress.soundEnabled}
                label="Cara penyampaian kuis"
              />
            </div>
          )}

          {/* Controls row: View mode + filter + display toggles */}
          <div className="mt-1 flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex rounded-xl bg-[#E6EBF1] p-1">
              <button
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  setStudyMode('list');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  studyMode === 'list'
                    ? 'bg-white text-[#1E4D7B] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                Daftar
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  setStudyMode('flashcard');
                  setCardIndex(0);
                  setCardFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  studyMode === 'flashcard'
                    ? 'bg-white text-[#1E4D7B] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Flashcard
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  onToggleKanji();
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  progress.showVocabKanji
                    ? 'border-[#1E4D7B]/40 bg-[#EAF2FA] text-[#1A446E]'
                    : 'border-[#DFE5ED] bg-white text-[#697888]'
                }`}
              >
                Hanzi {progress.showVocabKanji ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  onToggleRomaji();
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  progress.showVocabRomaji
                    ? 'border-[#1E4D7B]/40 bg-[#EAF2FA] text-[#1A446E]'
                    : 'border-[#DFE5ED] bg-white text-[#697888]'
                }`}
              >
                Pinyin {progress.showVocabRomaji ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* Filter status tabs */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            {(
              [
                { id: 'all', label: `Semua (${baseItems.length})` },
                {
                  id: 'learning',
                  label: `Belum hafal (${baseItems.length - catMasteredCount})`,
                },
                { id: 'mastered', label: `Hafal (${catMasteredCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playTapSound(progress.soundEnabled);
                  setFilterMode(tab.id);
                  setCardIndex(0);
                  setCardFlipped(false);
                }}
                className={`border-b-2 pb-1 transition-colors ${
                  filterMode === tab.id
                    ? 'border-[#1E4D7B] text-[#1E4D7B]'
                    : 'border-transparent text-[#697888] hover:text-[#16202A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty filter state */}
        {categoryItems.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D0D8E3] bg-white px-6 py-12 text-center">
            <p className="text-sm font-bold text-[#16202A]">
              Tidak ada kosakata di filter ini
            </p>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className="mt-3 text-xs font-semibold text-[#1E4D7B] underline underline-offset-4"
            >
              Tampilkan semua kata
            </button>
          </div>
        ) : studyMode === 'flashcard' && activeCard ? (
          /* Interactive Flashcard Mode */
          <div className="mx-auto mt-6 max-w-md">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold tabular-nums text-[#697888]">
              <span>
                Kartu {safeCardIdx + 1} / {categoryItems.length}
              </span>
              <span className="text-[#1E4D7B]">
                {masteredSet.has(activeCard.id) ? 'Sudah hafal' : 'Belum hafal'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playTapSound(progress.soundEnabled);
                if (!cardFlipped) {
                  speakChinese(activeCard.kana, { enabled: progress.soundEnabled });
                }
                setCardFlipped((prev) => !prev);
              }}
              className="btn-tactile flex min-h-[280px] w-full flex-col items-center justify-center rounded-[28px] border border-[#DFE5ED] bg-white px-6 py-8 text-center sm:min-h-[320px]"
            >
              {!cardFlipped ? (
                <div className="animate-card-enter flex flex-col items-center">
                  <span className="rounded-full bg-[#EAF2FA] px-3.5 py-1 text-[11px] font-semibold text-[#1A446E]">
                    {activeCard.pos} · Ketuk untuk lihat arti
                  </span>
                  <span className="font-zh mt-7 text-4xl font-bold leading-tight text-[#16202A] sm:text-5xl">
                    {renderPrimaryJp(activeCard)}
                  </span>
                  {progress.showVocabRomaji && (
                    <div className="mt-3 flex flex-col items-center gap-2">
                      <span className="text-base font-semibold text-[#1E4D7B]">
                        {activeCard.romaji}
                      </span>
                      <PhoneticBreakdownStrip
                        pinyin={activeCard.romaji}
                        soundEnabled={progress.soundEnabled}
                        showTip={false}
                        compact
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="animate-card-enter flex flex-col items-center">
                  <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[11px] font-semibold text-[#697888]">
                    Arti bahasa Indonesia
                  </span>
                  <p className="mt-5 text-2xl font-extrabold text-[#16202A] sm:text-3xl">
                    {activeCard.meaning}
                  </p>
                  <p className="font-zh mt-3 text-base font-semibold text-[#4E5D6C]">
                    {activeCard.kana}
                    {progress.showVocabRomaji ? ` (${activeCard.romaji})` : ''}
                  </p>
                  <div className="mt-5 w-full rounded-2xl bg-[#F5F7FA] px-4 py-3 text-xs leading-relaxed">
                    <p className="font-zh text-sm font-semibold text-[#16202A]">
                      {activeCard.exampleJp}
                    </p>
                    {activeCard.examplePinyin && (
                      <p className="mt-0.5 font-medium text-[#1E4D7B]">
                        {activeCard.examplePinyin}
                      </p>
                    )}
                    <p className="mt-1 text-[#4E5D6C]">{activeCard.exampleId}</p>
                  </div>
                </div>
              )}

              <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7E8C9A]">
                <RotateCw className="h-3.5 w-3.5" />
                {cardFlipped ? 'Ketuk untuk kembali ke kata Mandarin' : 'Ketuk kartu untuk membalik'}
              </span>
            </button>

            {/* Quick audio + prev/next + mastery actions */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setCardFlipped(false);
                  setCardIndex((prev) =>
                    prev === 0 ? categoryItems.length - 1 : prev - 1
                  );
                }}
                className="btn-tactile flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFE5ED] bg-white text-[#4E5D6C]"
                aria-label="Kartu sebelumnya"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  speakChinese(activeCard.kana, { enabled: progress.soundEnabled })
                }
                className="btn-tactile inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFE5ED] bg-white text-xs font-bold text-[#1E4D7B]"
              >
                <Volume2 className="h-4 w-4" />
                Normal
              </button>

              <button
                type="button"
                onClick={() =>
                  speakChinese(activeCard.kana, {
                    rate: 0.55,
                    enabled: progress.soundEnabled,
                  })
                }
                className="btn-tactile inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DFE5ED] bg-[#F5F7FA] text-xs font-bold text-[#16202A]"
              >
                <Snail className="h-4 w-4 text-[#1E4D7B]" />
                Pelan
              </button>

              <button
                type="button"
                onClick={() => {
                  setCardFlipped(false);
                  setCardIndex((prev) => (prev + 1) % categoryItems.length);
                }}
                className="btn-tactile flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFE5ED] bg-white text-[#4E5D6C]"
                aria-label="Kartu berikutnya"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleMarkFlashcard(false)}
                className="btn-tactile rounded-2xl border border-[#DFE5ED] bg-white py-3 text-sm font-bold text-[#4E5D6C] hover:text-[#16202A]"
              >
                Belum hafal
              </button>
              <button
                type="button"
                onClick={() => handleMarkFlashcard(true)}
                className="btn-primary-tactile inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#1E4D7B] py-3 text-sm font-bold text-white"
              >
                <Check className="h-4 w-4" strokeWidth={3} />
                Sudah hafal
              </button>
            </div>
          </div>
        ) : (
          /* Word List View */
          <div className="mt-5 divide-y divide-[#DFE5ED] overflow-hidden rounded-2xl border border-[#DFE5ED] bg-white">
            {categoryItems.map((item) => {
              const isMastered = masteredSet.has(item.id);
              const isExpanded = expandedId === item.id;
              return (
                <div key={item.id} className={isMastered ? 'bg-[#F5F8FC]' : ''}>
                  <div className="flex items-center gap-2.5 px-3.5 py-3 sm:gap-4 sm:px-5 sm:py-3.5">
                    {/* Bookmark / Mastered toggle */}
                    <button
                      type="button"
                      onClick={() => {
                        if (!isMastered) {
                          playCorrectSound(1, progress.soundEnabled);
                        } else {
                          playTapSound(progress.soundEnabled);
                        }
                        onToggleMastered(item.id, !isMastered);
                      }}
                      aria-label={
                        isMastered
                          ? `Tandai ${item.kana} belum hafal`
                          : `Tandai ${item.kana} sudah hafal`
                      }
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isMastered
                          ? 'border-[#1E4D7B] bg-[#1E4D7B] text-white'
                          : 'border-[#BEC8D5] bg-white text-transparent hover:border-[#1E4D7B]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </button>

                    {/* Word details */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === item.id ? null : item.id))
                      }
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-zh text-lg font-bold text-[#16202A] sm:text-xl">
                          {renderPrimaryJp(item)}
                        </span>
                        {progress.showVocabRomaji && (
                          <span className="text-xs font-semibold text-[#1E4D7B] sm:text-sm">
                            {item.romaji}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[#334150] sm:text-sm">
                        {item.meaning}
                        <span className="ml-2 text-[11px] font-normal text-[#7E8C9A]">
                          · {item.pos}
                        </span>
                      </p>
                    </button>

                    {/* Audio + expand */}
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(item.kana, { enabled: progress.soundEnabled })
                        }
                        aria-label={`Dengar ${item.kana}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF2FA] text-[#1A446E] transition-colors hover:bg-[#CFE1F2]"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === item.id ? null : item.id))
                        }
                        aria-label="Lihat contoh kalimat"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[#7E8C9A] hover:bg-[#E6EBF1]"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expandable phonetic breakdown & example sentence */}
                  {isExpanded && (
                    <div className="animate-card-enter space-y-2.5 border-t border-[#E6EBF1] bg-[#F5F7FA] px-4 py-3 sm:px-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <PhoneticBreakdownStrip
                          pinyin={item.romaji}
                          soundEnabled={progress.soundEnabled}
                          showTip={false}
                          compact
                        />
                        <button
                          type="button"
                          onClick={() =>
                            speakChinese(item.kana, {
                              rate: 0.55,
                              enabled: progress.soundEnabled,
                            })
                          }
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DFE5ED] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#16202A] hover:border-[#1E4D7B]"
                        >
                          <Snail className="h-3.5 w-3.5 text-[#1E4D7B]" />
                          Kata pelan
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-[#DFE5ED] pt-2.5">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#697888]">
                            Contoh kalimat
                          </p>
                          <p className="font-zh mt-0.5 text-sm font-semibold text-[#16202A]">
                            {item.exampleJp}
                          </p>
                          {item.examplePinyin && (
                            <p className="mt-0.5 text-xs font-medium text-[#1E4D7B]">
                              {item.examplePinyin}
                            </p>
                          )}
                          <p className="mt-0.5 text-xs text-[#4E5D6C]">
                            {item.exampleId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakChinese(item.exampleJp, {
                              rate: 0.72,
                              enabled: progress.soundEnabled,
                            })
                          }
                          aria-label="Dengar contoh kalimat"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1E4D7B] shadow-sm hover:bg-[#EAF2FA]"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    );
  }

  // Main HSK 1 Vocabulary Categories Hub
  return (
    <main className="mx-auto w-full max-w-6xl px-3.5 pb-24 pt-5 sm:px-6 sm:pt-9 lg:px-8 lg:pb-24">
      <div className="flex flex-col gap-4 border-b border-[#DFE5ED] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#16202A] sm:text-3xl">
            Kosakata Wajib HSK 1
          </h1>
          <p className="mt-1 text-xs text-[#4E5D6C] sm:text-sm">
            {totalWords} kosakata inti dalam 12 tema lengkap dengan audio Mandarin, pinyin, contoh kalimat, flashcard, dan kuis.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onStartQuiz(
              'Kuis Campuran Kosakata HSK 1',
              '15 kata acak dari semua tema',
              ALL_VOCAB_N5,
              15
            )
          }
          className="btn-primary-tactile inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E4D7B] px-5 py-2.5 text-sm font-bold text-white lg:w-auto"
        >
          <Play className="h-4 w-4 fill-current" />
          Kuis acak HSK 1
        </button>
      </div>

      {/* Progress summary + search bar */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#DFE5ED] bg-white p-4 lg:col-span-5">
          <div className="flex items-baseline justify-between text-xs font-semibold">
            <span className="text-[#4E5D6C]">Progres hafalan HSK 1</span>
            <span className="tabular-nums text-[#1E4D7B]">
              {totalMastered} / {totalWords} kata · {overallPercent}%
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="relative flex items-center lg:col-span-7">
          <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#7E8C9A]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari arti Indonesia, pinyin, atau hanzi..."
            className="w-full rounded-2xl border border-[#DFE5ED] bg-white py-3.5 pl-11 pr-10 text-sm text-[#16202A] placeholder:text-[#7E8C9A] focus:border-[#1E4D7B] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full text-[#7E8C9A] hover:bg-[#E6EBF1]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4">
        <ModeSelector
          options={VOCAB_MODE_OPTIONS}
          selected={progress.vocabDeliveryModes}
          onToggle={onToggleVocabMode}
          soundEnabled={progress.soundEnabled}
          label="Cara penyampaian kuis kosakata"
        />
      </div>

      {/* 12 Thematic Categories Grid */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {VOCAB_CATEGORIES.map((cat) => {
          const items = getVocabByCategory(cat.id);
          const masteredCount = items.filter((v) => masteredSet.has(v.id)).length;
          const pct = Math.round((masteredCount / Math.max(items.length, 1)) * 100);
          const done = masteredCount === items.length && items.length > 0;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleOpenCategory(cat.id)}
              className={`btn-tactile group flex flex-col justify-between rounded-2xl border bg-white p-4 text-left transition-colors sm:p-5 ${
                done
                  ? 'border-[#BCD4EC] bg-[#F5F8FC]'
                  : 'border-[#DFE5ED] hover:border-[#1E4D7B]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-zh rounded-xl bg-[#EAF2FA] px-3 py-1.5 text-sm font-bold text-[#1E4D7B]">
                    {cat.sampleJp}
                  </span>
                  {done && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1E4D7B]" />
                  )}
                </div>

                <h2 className="mt-3.5 text-base font-extrabold text-[#16202A] group-hover:text-[#1E4D7B]">
                  {cat.order}. {cat.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4E5D6C]">
                  {cat.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-2">
                <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums text-[#697888]">
                  <span>{items.length} kata</span>
                  <span className={masteredCount > 0 ? 'text-[#1E4D7B]' : ''}>
                    {masteredCount}/{items.length} hafal
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div
                    className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
