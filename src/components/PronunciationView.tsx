import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Ear,
  Play,
  RotateCcw,
  Snail,
  Square,
  Volume2,
  Waves,
  X,
} from 'lucide-react';
import {
  MINIMAL_PAIR_GROUPS,
  MinimalPairGroup,
  MinimalPairItem,
  TONE_FAMILY_SETS,
  TONE_PROFILES,
  ToneFamilyItem,
} from '../data/pronunciation';
import {
  cancelSpeechSequence,
  getZhVoiceInfo,
  playCorrectSound,
  playTapSound,
  playToneContour,
  playWrongSound,
  speakChinese,
  speakChineseSequence,
} from '../utils/audio';
import { MandarinTone, TONE_COLORS } from '../utils/phonetics';
import { ToneContourSvg } from './ToneContourBadge';

interface PronunciationViewProps {
  soundEnabled: boolean;
}

type LabTab = 'tones' | 'pairs' | 'ear';
type EarMode = 'tone' | 'pair';

interface ToneQuizQuestion {
  mode: 'tone';
  familyId: string;
  familyTitle: string;
  target: ToneFamilyItem;
  options: ToneFamilyItem[];
}

interface PairQuizQuestion {
  mode: 'pair';
  group: MinimalPairGroup;
  target: MinimalPairItem;
}

type EarQuestion = ToneQuizQuestion | PairQuizQuestion;

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeToneQuestion(): ToneQuizQuestion {
  const family = pickRandom(TONE_FAMILY_SETS);
  const fourTones = family.items.filter((i) => i.tone !== 5);
  const target = pickRandom(fourTones);
  return {
    mode: 'tone',
    familyId: family.id,
    familyTitle: family.title,
    target,
    options: fourTones,
  };
}

function makePairQuestion(): PairQuizQuestion {
  const group = pickRandom(MINIMAL_PAIR_GROUPS);
  const target = pickRandom(group.items);
  return {
    mode: 'pair',
    group,
    target,
  };
}

export function PronunciationView({ soundEnabled }: PronunciationViewProps) {
  const [tab, setTab] = useState<LabTab>('tones');
  const [slowMode, setSlowMode] = useState(false);
  const [selectedFamilyId, setSelectedFamilyId] = useState(TONE_FAMILY_SETS[0].id);
  const [pairCategory, setPairCategory] = useState<
    'Semua' | MinimalPairGroup['category']
  >('Semua');
  const [activeSeqKey, setActiveSeqKey] = useState<string | null>(null);
  const [activeSeqIndex, setActiveSeqIndex] = useState<number | null>(null);
  const [activeToneCard, setActiveToneCard] = useState<MandarinTone | null>(null);
  const [hasZhVoice, setHasZhVoice] = useState(true);

  // Ear training state
  const [earMode, setEarMode] = useState<EarMode>('tone');
  const [earQuestion, setEarQuestion] = useState<EarQuestion>(() =>
    makeToneQuestion()
  );
  const [earAnswer, setEarAnswer] = useState<string | null>(null);
  const [earScore, setEarScore] = useState({ correct: 0, total: 0, streak: 0 });
  const [isSpeakingSingle, setIsSpeakingSingle] = useState(false);

  const humTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const check = () => setHasZhVoice(getZhVoiceInfo().available);
    check();
    const t = window.setTimeout(check, 600);
    return () => {
      window.clearTimeout(t);
      if (humTimerRef.current !== null) window.clearTimeout(humTimerRef.current);
      cancelSpeechSequence();
    };
  }, []);

  const stopSequence = useCallback(() => {
    if (humTimerRef.current !== null) {
      window.clearTimeout(humTimerRef.current);
      humTimerRef.current = null;
    }
    cancelSpeechSequence();
    setActiveSeqKey(null);
    setActiveSeqIndex(null);
  }, []);

  const selectedFamily = useMemo(
    () =>
      TONE_FAMILY_SETS.find((s) => s.id === selectedFamilyId) ||
      TONE_FAMILY_SETS[0],
    [selectedFamilyId]
  );

  const filteredPairs = useMemo(() => {
    if (pairCategory === 'Semua') return MINIMAL_PAIR_GROUPS;
    return MINIMAL_PAIR_GROUPS.filter((g) => g.category === pairCategory);
  }, [pairCategory]);

  const speechRate = slowMode ? 0.56 : 0.85;

  const playSingle = useCallback(
    (char: string, overrideSlow?: boolean) => {
      stopSequence();
      const rate = (overrideSlow ?? slowMode) ? 0.56 : 0.86;
      setIsSpeakingSingle(true);
      speakChinese(char, {
        rate,
        enabled: soundEnabled,
        onEnd: () => setIsSpeakingSingle(false),
      });
      window.setTimeout(() => setIsSpeakingSingle(false), 1100);
    },
    [slowMode, soundEnabled, stopSequence]
  );

  const handlePlayToneSequence = useCallback(
    (key: string, chars: string[]) => {
      if (activeSeqKey === key) {
        stopSequence();
        return;
      }
      stopSequence();
      setActiveSeqKey(key);
      speakChineseSequence(chars, {
        rate: speechRate,
        pauseMs: slowMode ? 650 : 480,
        enabled: soundEnabled,
        onItemStart: (idx) => setActiveSeqIndex(idx),
        onComplete: () => {
          setActiveSeqKey(null);
          setActiveSeqIndex(null);
        },
      });
    },
    [activeSeqKey, slowMode, soundEnabled, speechRate, stopSequence]
  );

  const handlePlayToneHumSequence = useCallback(
    (key: string, tones: MandarinTone[]) => {
      if (activeSeqKey === key) {
        stopSequence();
        return;
      }
      stopSequence();
      setActiveSeqKey(key);
      const step = (idx: number) => {
        if (idx >= tones.length) {
          setActiveSeqKey(null);
          setActiveSeqIndex(null);
          return;
        }
        setActiveSeqIndex(idx);
        playToneContour(tones[idx], {
          enabled: soundEnabled,
          slow: slowMode,
          onEnd: () => {
            humTimerRef.current = window.setTimeout(
              () => step(idx + 1),
              slowMode ? 360 : 260
            );
          },
        });
      };
      step(0);
    },
    [activeSeqKey, slowMode, soundEnabled, stopSequence]
  );

  const nextEarQuestion = useCallback(
    (nextMode: EarMode = earMode) => {
      stopSequence();
      setEarAnswer(null);
      const q = nextMode === 'tone' ? makeToneQuestion() : makePairQuestion();
      setEarQuestion(q);
      window.setTimeout(() => {
        playSingle(q.target.char, false);
      }, 150);
    },
    [earMode, playSingle, stopSequence]
  );

  const handleSelectEarMode = (mode: EarMode) => {
    playTapSound(soundEnabled);
    setEarMode(mode);
    nextEarQuestion(mode);
  };

  const handleSubmitEar = (answerKey: string) => {
    if (earAnswer !== null) return;
    const expectedKey =
      earQuestion.mode === 'tone'
        ? String(earQuestion.target.tone)
        : earQuestion.target.sound;
    const correct = answerKey === expectedKey;
    setEarAnswer(answerKey);
    setEarScore((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
      streak: correct ? prev.streak + 1 : 0,
    }));
    if (correct) {
      playCorrectSound(earScore.streak + 1, soundEnabled);
    } else {
      playWrongSound(soundEnabled);
      window.setTimeout(() => {
        playSingle(earQuestion.target.char, true);
      }, 280);
    }
  };

  const isEarCorrect =
    earAnswer !== null &&
    earAnswer ===
      (earQuestion.mode === 'tone'
        ? String(earQuestion.target.tone)
        : earQuestion.target.sound);

  return (
    <main className="mx-auto w-full max-w-6xl px-3.5 pb-24 pt-5 sm:px-6 sm:pt-9 lg:px-8 lg:pb-24">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#DFE5ED] pb-4 sm:flex-row sm:items-end sm:justify-between sm:pb-5">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#16202A] sm:text-3xl">
            Studio Pelafalan &amp; Nada
          </h1>
          <p className="mt-1 max-w-xl text-xs text-[#4E5D6C] sm:text-sm">
            Bandingkan 4 nada dan bunyi mirip berdampingan dengan mode pelan, alunan nada murni, dan latihan telinga cepat.
          </p>
        </div>

        {/* Speed switch: Normal vs Pelan */}
        <div
          role="group"
          aria-label="Kecepatan suara"
          className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#E6EBF1] p-1"
        >
          <button
            type="button"
            onClick={() => {
              playTapSound(soundEnabled);
              setSlowMode(false);
            }}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              !slowMode
                ? 'bg-white text-[#1E4D7B] shadow-sm'
                : 'text-[#4E5D6C] hover:text-[#16202A]'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            Normal
          </button>
          <button
            type="button"
            onClick={() => {
              playTapSound(soundEnabled);
              setSlowMode(true);
            }}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              slowMode
                ? 'bg-white text-[#1E4D7B] shadow-sm'
                : 'text-[#4E5D6C] hover:text-[#16202A]'
            }`}
          >
            <Snail className="h-3.5 w-3.5" />
            Pelan (0.55×)
          </button>
        </div>
      </div>

      {/* Subtle notice ONLY if device has no zh speech voice */}
      {!hasZhVoice && (
        <div className="mt-4 rounded-2xl border border-[#F3D28F] bg-[#FFFBEB] px-4 py-3 text-xs leading-relaxed text-[#7A5200]">
          Perangkat ini belum memiliki suara bawaan Mandarin (<span className="font-semibold">zh-CN</span>). Kamu tetap bisa mendengar <strong>Alunan Nada Murni</strong> lewat tombol gelombang dan mengikuti panduan posisi lidah bahasa Indonesia di bawah.
        </div>
      )}

      {/* Primary Lab Tabs */}
      <div
        role="tablist"
        aria-label="Bagian latihan pelafalan"
        className="mt-5 grid grid-cols-3 gap-1 rounded-2xl bg-[#E6EBF1] p-1 sm:inline-flex"
      >
        {(
          [
            { id: 'tones', label: '4 Nada & Alunan', short: '4 Nada', icon: Waves },
            { id: 'pairs', label: 'Bunyi Mirip', short: 'Bunyi Mirip', icon: Volume2 },
            { id: 'ear', label: 'Latihan Telinga', short: 'Latih Telinga', icon: Ear },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                stopSequence();
                playTapSound(soundEnabled);
                setTab(item.id);
              }}
              className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition-all sm:px-4 sm:text-sm ${
                active
                  ? 'bg-white text-[#1E4D7B] shadow-sm'
                  : 'text-[#4E5D6C] hover:text-[#16202A]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{item.label}</span>
              <span className="sm:hidden">{item.short}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 4 TONES & PITCH CONTOURS */}
      {tab === 'tones' && (
        <div className="mt-6 space-y-6">
          {/* 5 Pitch Contour Guide Cards */}
          <section>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-bold text-[#16202A] sm:text-lg">
                Kenali bentuk 4 nada Mandarin (+ netral)
              </h2>
              <span className="text-xs text-[#697888]">
                Ketuk kartu untuk mendengar alunan nada murni
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3">
              {TONE_PROFILES.map((profile) => {
                const palette = TONE_COLORS[profile.tone];
                const isActive = activeToneCard === profile.tone;
                return (
                  <button
                    key={profile.tone}
                    type="button"
                    onClick={() => {
                      stopSequence();
                      setActiveToneCard(profile.tone);
                      playToneContour(profile.tone, {
                        enabled: soundEnabled,
                        slow: slowMode,
                        onEnd: () =>
                          setActiveToneCard((prev) =>
                            prev === profile.tone ? null : prev
                          ),
                      });
                    }}
                    style={{
                      borderColor: isActive ? palette.stroke : '#DFE5ED',
                      backgroundColor: isActive ? palette.bg : '#FFFFFF',
                    }}
                    className={`btn-tactile flex flex-col items-start rounded-2xl border p-3.5 text-left transition-colors sm:p-4 ${
                      profile.tone === 5 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: palette.bg,
                          color: palette.text,
                        }}
                        className="rounded-lg px-2 py-0.5 text-[10px] font-bold"
                      >
                        {profile.chao}
                      </span>
                      <Waves
                        className="h-3.5 w-3.5"
                        style={{ color: palette.stroke }}
                      />
                    </div>
                    <div className="my-2.5 flex w-full justify-center rounded-xl bg-[#F5F7FA] py-2">
                      <ToneContourSvg tone={profile.tone} width={88} height={40} />
                    </div>
                    <p
                      className="text-xs font-extrabold sm:text-sm"
                      style={{ color: palette.text }}
                    >
                      {profile.shortLabel}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#4E5D6C]">
                      {profile.analogy}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Interactive Tone Family Comparator */}
          <section className="rounded-3xl border border-[#DFE5ED] bg-white p-4 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-[#16202A] sm:text-lg">
                  {selectedFamily.title}
                </h2>
                <p className="mt-0.5 text-xs text-[#4E5D6C]">
                  {selectedFamily.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handlePlayToneHumSequence(
                      `hum:${selectedFamily.id}`,
                      selectedFamily.items.map((i) => i.tone)
                    )
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                    activeSeqKey === `hum:${selectedFamily.id}`
                      ? 'border-[#1E4D7B] bg-[#EAF2FA] text-[#143659]'
                      : 'border-[#DFE5ED] bg-[#F5F7FA] text-[#16202A] hover:border-[#1E4D7B]/50'
                  }`}
                >
                  {activeSeqKey === `hum:${selectedFamily.id}` ? (
                    <Square className="h-3 w-3 fill-current" />
                  ) : (
                    <Waves className="h-3.5 w-3.5 text-[#1E4D7B]" />
                  )}
                  Alunan nada
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handlePlayToneSequence(
                      `fam:${selectedFamily.id}`,
                      selectedFamily.items.map((i) => i.char)
                    )
                  }
                  className="btn-primary-tactile inline-flex items-center gap-1.5 rounded-xl bg-[#1E4D7B] px-4 py-2 text-xs font-bold text-white"
                >
                  {activeSeqKey === `fam:${selectedFamily.id}` ? (
                    <Square className="h-3 w-3 fill-current" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" />
                  )}
                  {activeSeqKey === `fam:${selectedFamily.id}`
                    ? 'Hentikan'
                    : 'Putar berurutan'}
                </button>
              </div>
            </div>

            {/* Syllable switcher */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {TONE_FAMILY_SETS.map((set) => {
                const active = set.id === selectedFamily.id;
                return (
                  <button
                    key={set.id}
                    type="button"
                    onClick={() => {
                      stopSequence();
                      playTapSound(soundEnabled);
                      setSelectedFamilyId(set.id);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#1E4D7B] text-white'
                        : 'bg-[#ECEFF4] text-[#4E5D6C] hover:bg-[#DFE5ED] hover:text-[#16202A]'
                    }`}
                  >
                    {set.syllable}
                  </button>
                );
              })}
            </div>

            {/* Side-by-side tone tiles */}
            <div
              className={`mt-5 grid gap-2.5 sm:gap-3 ${
                selectedFamily.items.length === 5
                  ? 'grid-cols-2 sm:grid-cols-5'
                  : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {selectedFamily.items.map((item, idx) => {
                const palette = TONE_COLORS[item.tone];
                const isSeqActive =
                  (activeSeqKey === `fam:${selectedFamily.id}` ||
                    activeSeqKey === `hum:${selectedFamily.id}`) &&
                  activeSeqIndex === idx;
                return (
                  <div
                    key={`${selectedFamily.id}-${item.tone}`}
                    style={{
                      borderColor: isSeqActive ? palette.stroke : '#DFE5ED',
                      backgroundColor: isSeqActive ? palette.bg : '#F5F7FA',
                    }}
                    className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all sm:p-4 ${
                      isSeqActive ? 'scale-[1.03] shadow-sm' : ''
                    } ${
                      selectedFamily.items.length === 5 && idx === 4
                        ? 'col-span-2 sm:col-span-1'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => playSingle(item.char)}
                      className="flex w-full flex-col items-center"
                    >
                      <span
                        style={{ color: palette.text }}
                        className="text-[11px] font-bold"
                      >
                        {item.tone === 5 ? 'Netral' : `Nada ${item.tone}`}
                      </span>
                      <span className="font-zh mt-1.5 text-4xl font-medium leading-none text-[#16202A] sm:text-5xl">
                        {item.char}
                      </span>
                      <span
                        style={{ color: palette.text }}
                        className="mt-2 text-lg font-extrabold"
                      >
                        {item.pinyin}
                      </span>
                      <span className="mt-0.5 text-[11px] font-medium text-[#4E5D6C]">
                        {item.meaning}
                      </span>
                    </button>

                    <div className="mt-3 flex w-full items-center justify-center gap-1.5 border-t border-[#DFE5ED] pt-2.5">
                      <button
                        type="button"
                        onClick={() => playSingle(item.char, false)}
                        aria-label={`Dengar ${item.pinyin} normal`}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-white text-[11px] font-semibold text-[#16202A] hover:text-[#1E4D7B]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Kata
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          playToneContour(item.tone, {
                            enabled: soundEnabled,
                            slow: slowMode,
                          })
                        }
                        aria-label={`Dengar alunan nada ${item.tone}`}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-white text-[11px] font-semibold hover:brightness-95"
                        style={{ color: palette.text }}
                      >
                        <ToneContourSvg tone={item.tone} width={26} height={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: MINIMAL PAIRS (CONFUSABLE SOUNDS FOR INDONESIANS) */}
      {tab === 'pairs' && (
        <div className="mt-6 space-y-5">
          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                'Semua',
                'Aspirasi (Angin)',
                'Posisi Lidah',
                'Vokal & Akhir',
              ] as const
            ).map((cat) => {
              const active = pairCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    stopSequence();
                    playTapSound(soundEnabled);
                    setPairCategory(cat);
                  }}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#1E4D7B] text-white'
                      : 'border border-[#DFE5ED] bg-white text-[#4E5D6C] hover:text-[#16202A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredPairs.map((group) => {
              const isSeqPlaying = activeSeqKey === `pair:${group.id}`;
              return (
                <article
                  key={group.id}
                  className="rounded-3xl border border-[#DFE5ED] bg-white p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#1E4D7B]">
                        {group.category}
                      </span>
                      <h3 className="mt-0.5 text-lg font-extrabold text-[#16202A]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E5D6C]">
                        {group.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handlePlayToneSequence(
                          `pair:${group.id}`,
                          group.items.map((i) => i.char)
                        )
                      }
                      className="btn-primary-tactile inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1E4D7B] px-3 py-2 text-[11px] font-bold text-white"
                    >
                      {isSeqPlaying ? (
                        <Square className="h-3 w-3 fill-current" />
                      ) : (
                        <Play className="h-3 w-3 fill-current" />
                      )}
                      Bandingkan
                    </button>
                  </div>

                  <div
                    className={`mt-4 grid gap-2.5 ${
                      group.items.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                    }`}
                  >
                    {group.items.map((item, idx) => {
                      const highlighted = isSeqPlaying && activeSeqIndex === idx;
                      return (
                        <button
                          key={`${group.id}-${item.sound}`}
                          type="button"
                          onClick={() => playSingle(item.char)}
                          className={`btn-tactile flex flex-col items-center rounded-2xl border-2 px-2 py-3 text-center transition-all sm:px-3 ${
                            highlighted
                              ? 'scale-[1.03] border-[#1E4D7B] bg-[#EAF2FA]'
                              : 'border-[#DFE5ED] bg-[#F5F7FA] hover:border-[#1E4D7B]/50 hover:bg-white'
                          }`}
                        >
                          <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-[#1A446E]">
                            {item.tag}
                          </span>
                          <span className="font-zh mt-2 text-3xl font-medium leading-none text-[#16202A] sm:text-4xl">
                            {item.char}
                          </span>
                          <span className="mt-1.5 text-sm font-extrabold text-[#1E4D7B] sm:text-base">
                            {item.pinyin}
                          </span>
                          <span className="mt-0.5 text-[10.5px] font-bold text-[#16202A]">
                            ≈ {item.approxId}
                          </span>
                          <span className="mt-0.5 text-[10px] text-[#697888]">
                            {item.meaning}
                          </span>
                          <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-[#1E4D7B]">
                            <Volume2 className="h-3 w-3" />
                            Dengar
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 rounded-xl bg-[#F5F7FA] px-3 py-2 text-[11px] leading-relaxed text-[#445363]">
                    <strong className="text-[#16202A]">Fokus dengarkan:</strong>{' '}
                    {group.listenFor}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: EAR-TRAINING QUIZ */}
      {tab === 'ear' && (
        <div className="mx-auto mt-6 max-w-xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-[#E6EBF1] p-1">
              <button
                type="button"
                onClick={() => handleSelectEarMode('tone')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  earMode === 'tone'
                    ? 'bg-white text-[#1E4D7B] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                Tebak Nada (1–4)
              </button>
              <button
                type="button"
                onClick={() => handleSelectEarMode('pair')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  earMode === 'pair'
                    ? 'bg-white text-[#1E4D7B] shadow-sm'
                    : 'text-[#4E5D6C] hover:text-[#16202A]'
                }`}
              >
                Tebak Bunyi Mirip
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
              <span className="text-[#1E4D7B]">
                {earScore.correct}/{earScore.total} benar
              </span>
              {earScore.streak >= 2 && (
                <span className="rounded-full bg-[#FFEAE6] px-2.5 py-0.5 text-[#C9372C]">
                  🔥 {earScore.streak}
                </span>
              )}
            </div>
          </div>

          <div className="rounded-[28px] border border-[#DFE5ED] bg-white px-5 py-7 text-center sm:px-8 sm:py-9">
            <span className="rounded-full bg-[#EAF2FA] px-3.5 py-1 text-[11px] font-semibold text-[#1A446E]">
              {earQuestion.mode === 'tone'
                ? `${earQuestion.familyTitle} · Dengarkan nada mana yang terdengar`
                : `Kontras ${earQuestion.group.title} · Dengarkan bunyi mana yang terdengar`}
            </span>

            {/* Visual waveform pulse */}
            <div className="my-6 flex h-16 items-center justify-center gap-1.5">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={`w-2 rounded-full bg-[#1E4D7B] transition-all ${
                    isSpeakingSingle ? 'h-12' : 'h-4 opacity-30'
                  }`}
                  style={
                    isSpeakingSingle
                      ? {
                          animation: `soundPulse 550ms ease-in-out ${bar * 90}ms infinite`,
                        }
                      : undefined
                  }
                />
              ))}
            </div>

            {/* Playback controls: Normal, Pelan, and Alunan Nada hint */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => playSingle(earQuestion.target.char, false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1E4D7B] px-4 py-2 text-xs font-bold text-white transition-transform hover:bg-[#17406a] active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Putar normal
              </button>
              <button
                type="button"
                onClick={() => playSingle(earQuestion.target.char, true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FA] px-4 py-2 text-xs font-bold text-[#1A446E] transition-transform hover:bg-[#D6E6F5] active:scale-95"
              >
                <Snail className="h-3.5 w-3.5" />
                Putar pelan
              </button>
              {earQuestion.mode === 'tone' && (
                <button
                  type="button"
                  onClick={() =>
                    playToneContour(earQuestion.target.tone, {
                      enabled: soundEnabled,
                      slow: true,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFE5ED] bg-[#F5F7FA] px-3.5 py-2 text-xs font-bold text-[#4E5D6C] hover:text-[#16202A]"
                >
                  <Waves className="h-3.5 w-3.5" />
                  Bantu alunan
                </button>
              )}
            </div>

            {/* Answer options */}
            <div
              className={`mt-7 grid gap-2.5 sm:gap-3 ${
                earQuestion.mode === 'pair' && earQuestion.group.items.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-2'
              }`}
            >
              {earQuestion.mode === 'tone'
                ? earQuestion.options.map((opt) => {
                    const key = String(opt.tone);
                    const isTarget = opt.tone === earQuestion.target.tone;
                    const isSelected = earAnswer === key;
                    const palette = TONE_COLORS[opt.tone];
                    const profile = TONE_PROFILES.find((p) => p.tone === opt.tone)!;

                    let cardClass =
                      'btn-tactile border-2 border-[#DFE5ED] bg-[#F5F7FA] text-[#16202A] hover:border-[#1E4D7B]/50 hover:bg-white';
                    if (earAnswer !== null) {
                      if (isTarget) {
                        cardClass =
                          'border-2 border-[#143659] bg-[#1E4D7B] text-white';
                      } else if (isSelected && !isEarCorrect) {
                        cardClass =
                          'border-2 border-[#A5281F] bg-[#D1382D] text-white';
                      } else {
                        cardClass =
                          'border-2 border-[#DFE5ED] bg-[#EEF2F6] text-[#7E8C9A] opacity-60';
                      }
                    }

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          earAnswer === null
                            ? handleSubmitEar(key)
                            : playSingle(opt.char, slowMode)
                        }
                        className={`flex flex-col items-center rounded-2xl px-3 py-3.5 transition-all ${cardClass}`}
                      >
                        <ToneContourSvg
                          tone={opt.tone}
                          width={64}
                          height={28}
                          active={
                            earAnswer !== null && (isTarget || (isSelected && !isEarCorrect))
                          }
                        />
                        <span className="mt-1.5 text-sm font-extrabold">
                          {opt.pinyin}{' '}
                          <span className="font-zh font-medium opacity-90">
                            {opt.char}
                          </span>
                        </span>
                        <span
                          className={`mt-0.5 text-[10.5px] font-semibold ${
                            earAnswer !== null && (isTarget || isSelected)
                              ? 'text-white/90'
                              : ''
                          }`}
                          style={
                            earAnswer === null ? { color: palette.text } : undefined
                          }
                        >
                          {profile.shortLabel}
                        </span>
                        {earAnswer !== null && (
                          <span className="mt-1 text-[10px] opacity-85">
                            {opt.meaning}
                          </span>
                        )}
                      </button>
                    );
                  })
                : earQuestion.group.items.map((opt) => {
                    const key = opt.sound;
                    const isTarget = opt.sound === earQuestion.target.sound;
                    const isSelected = earAnswer === key;

                    let cardClass =
                      'btn-tactile border-2 border-[#DFE5ED] bg-[#F5F7FA] text-[#16202A] hover:border-[#1E4D7B]/50 hover:bg-white';
                    if (earAnswer !== null) {
                      if (isTarget) {
                        cardClass =
                          'border-2 border-[#143659] bg-[#1E4D7B] text-white';
                      } else if (isSelected && !isEarCorrect) {
                        cardClass =
                          'border-2 border-[#A5281F] bg-[#D1382D] text-white';
                      } else {
                        cardClass =
                          'border-2 border-[#DFE5ED] bg-[#EEF2F6] text-[#7E8C9A] opacity-60';
                      }
                    }

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          earAnswer === null
                            ? handleSubmitEar(key)
                            : playSingle(opt.char, slowMode)
                        }
                        className={`flex flex-col items-center rounded-2xl px-2 py-4 transition-all ${cardClass}`}
                      >
                        <span className="font-zh text-3xl font-medium">
                          {opt.char}
                        </span>
                        <span className="mt-1.5 text-base font-extrabold">
                          {opt.pinyin}
                        </span>
                        <span
                          className={`mt-0.5 text-[10px] font-semibold ${
                            earAnswer !== null && (isTarget || isSelected)
                              ? 'text-white/90'
                              : 'text-[#4E5D6C]'
                          }`}
                        >
                          {opt.tag}
                        </span>
                        {earAnswer !== null && (
                          <span className="mt-1 text-[10px] opacity-85">
                            {opt.meaning}
                          </span>
                        )}
                      </button>
                    );
                  })}
            </div>

            {/* Instant comparison feedback */}
            {earAnswer !== null && (
              <div className="animate-card-enter mt-5 space-y-3 border-t border-[#E6EBF1] pt-4 text-left">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-white ${
                        isEarCorrect ? 'bg-[#1E4D7B]' : 'bg-[#D1382D]'
                      }`}
                    >
                      {isEarCorrect ? (
                        <Check className="h-4 w-4" strokeWidth={3} />
                      ) : (
                        <X className="h-4 w-4" strokeWidth={3} />
                      )}
                    </span>
                    <p className="text-sm font-bold text-[#16202A]">
                      {isEarCorrect ? 'Tepat sekali!' : 'Hampir! Coba bandingkan:'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handlePlayToneSequence(
                        'ear-compare',
                        earQuestion.mode === 'tone'
                          ? earQuestion.options.map((o) => o.char)
                          : earQuestion.group.items.map((o) => o.char)
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#EAF2FA] px-2.5 py-1.5 text-[11px] font-bold text-[#1A446E]"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Putar semua
                  </button>
                </div>

                <p className="rounded-xl bg-[#F5F7FA] px-3 py-2 text-xs leading-relaxed text-[#445363]">
                  {earQuestion.mode === 'tone'
                    ? TONE_PROFILES.find((p) => p.tone === earQuestion.target.tone)
                        ?.analogy
                    : earQuestion.group.listenFor}{' '}
                  <span className="text-[#697888]">
                    (Ketuk pilihan di atas untuk mendengar ulang satu per satu.)
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => nextEarQuestion()}
                  className="btn-primary-tactile w-full rounded-2xl bg-[#1E4D7B] py-3 text-sm font-bold text-white"
                >
                  Soal berikutnya
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
