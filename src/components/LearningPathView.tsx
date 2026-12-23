import { ArrowRight, CheckCircle2, Lock, Play } from 'lucide-react';
import {
  UPCOMING_STAGES,
  getKanaByRow,
  getLessonsByScriptAndGroup,
} from '../data/kana';
import { ALL_VOCAB_N5, VOCAB_CATEGORIES } from '../data/vocabN5';
import { KanaGroup, KanaScript, LessonDef, UserProgress } from '../types';
import { getRowAccuracy } from '../utils/storage';

interface LearningPathViewProps {
  progress: UserProgress;
  onStartLesson: (lesson: LessonDef) => void;
  onOpenTestOut: () => void;
  onOpenVocab: () => void;
}

interface StageSectionDef {
  number: number;
  title: string;
  subtitle: string;
  script: KanaScript;
  group: KanaGroup;
}

const ACTIVE_STAGES: StageSectionDef[] = [
  {
    number: 1,
    title: 'Hanzi Dasar',
    subtitle: '50 aksara inti sehari-hari: angka, alam, orang, tubuh & kata kerja',
    script: 'hanzi',
    group: 'basic',
  },
  {
    number: 2,
    title: 'Hanzi Lanjutan & Radikal',
    subtitle: 'Aksara waktu, tempat, aksi, sifat, serta radikal pembentuk karakter',
    script: 'hanzi',
    group: 'dakuten',
  },
  {
    number: 3,
    title: 'Pinyin & 4 Nada Dasar',
    subtitle: '50 silabel & latihan pengucapan 4 nada dengan inisial b–s',
    script: 'pinyin',
    group: 'basic',
  },
  {
    number: 4,
    title: 'Pasangan Nada & Final Lanjut',
    subtitle: 'Kontras nada yang sering tertukar & akhiran vokal majemuk',
    script: 'pinyin',
    group: 'dakuten',
  },
];

export function LearningPathView({
  progress,
  onStartLesson,
  onOpenTestOut,
  onOpenVocab,
}: LearningPathViewProps) {
  const vocabMastered = (progress.masteredVocab || []).length;
  const vocabTotal = ALL_VOCAB_N5.length;
  const vocabPercent = Math.round((vocabMastered / Math.max(vocabTotal, 1)) * 100);

  return (
    <main className="mx-auto w-full max-w-4xl px-3.5 pb-24 pt-5 sm:px-6 sm:pt-9 lg:px-8 lg:pb-24">
      <div className="flex flex-col gap-2 border-b border-[#DFE5ED] pb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:pb-5">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#16202A] sm:text-3xl">
            Jalur Belajar Bertahap
          </h1>
          <p className="mt-1 text-xs text-[#4E5D6C] sm:text-sm">
            Mulai dari Hanzi dan Pinyin berurutan, atau lompat ke kelompok mana saja sesuai kebutuhan.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenTestOut}
          className="self-start text-xs font-semibold text-[#1E4D7B] underline decoration-[#1E4D7B]/50 underline-offset-4 hover:decoration-[#1E4D7B] sm:self-auto sm:text-sm"
        >
          Sudah paham? Ikut tes langsung
        </button>
      </div>

      <div className="mt-8 space-y-10">
        {ACTIVE_STAGES.map((stage) => {
          const lessons =
            stage.group === 'dakuten'
              ? [
                  ...getLessonsByScriptAndGroup(stage.script, 'dakuten'),
                  ...getLessonsByScriptAndGroup(stage.script, 'yoon'),
                ]
              : getLessonsByScriptAndGroup(stage.script, stage.group);

          const masteredCount = lessons.filter(
            (l) => progress.masteredRows[`${l.script}:${l.rowId}`]
          ).length;

          const percent = Math.round((masteredCount / Math.max(lessons.length, 1)) * 100);

          return (
            <section key={`${stage.script}-${stage.group}`}>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#16202A]">
                    Tahap {stage.number}. {stage.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#4E5D6C]">{stage.subtitle}</p>
                </div>
                <span className="text-xs font-bold tabular-nums text-[#1E4D7B]">
                  {masteredCount}/{lessons.length} dikuasai · {percent}%
                </span>
              </div>

              {/* Clean progress bar */}
              <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                <div
                  className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {lessons.map((lesson) => {
                  const chars = getKanaByRow(lesson.script, lesson.rowId);
                  const isMastered =
                    !!progress.masteredRows[`${lesson.script}:${lesson.rowId}`];
                  const isActive = progress.activeLessonId === lesson.id;
                  const acc = getRowAccuracy(
                    progress,
                    lesson.script,
                    chars.map((c) => c.char)
                  );

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onStartLesson(lesson)}
                      className={`btn-tactile flex items-center justify-between gap-4 rounded-2xl border bg-white px-4 py-3.5 text-left transition-colors ${
                        isActive
                          ? 'border-[#1E4D7B] bg-[#F2F7FC]'
                          : isMastered
                          ? 'border-[#BCD4EC]'
                          : 'border-[#DFE5ED] hover:border-[#B6C0CE]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-bold text-[#16202A]">
                            {lesson.order}. {lesson.title}
                          </span>
                          {isMastered && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1E4D7B]" />
                          )}
                        </div>
                        <p className="font-zh mt-1 truncate text-base tracking-widest text-[#4E5D6C]">
                          {chars.map((c) => c.char).join(' ')}
                        </p>
                        {acc !== null && (
                          <p className="mt-1 text-[11px] font-medium tabular-nums text-[#697888]">
                            Akurasi {acc}%
                          </p>
                        )}
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          isMastered
                            ? 'bg-[#EAF2FA] text-[#1E4D7B]'
                            : isActive
                            ? 'bg-[#1E4D7B] text-white'
                            : 'bg-[#ECEFF4] text-[#4E5D6C]'
                        }`}
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Active Stage 5: Kosakata Wajib HSK 1 */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#16202A]">
                Tahap 5. Kosakata Wajib HSK 1
              </h2>
              <p className="mt-0.5 text-xs text-[#4E5D6C]">
                {vocabTotal} kosakata inti dalam {VOCAB_CATEGORIES.length} tema, lengkap dengan audio Mandarin, pinyin, flashcard &amp; kuis
              </p>
            </div>
            <span className="text-xs font-bold tabular-nums text-[#1E4D7B]">
              {vocabMastered}/{vocabTotal} hafal · {vocabPercent}%
            </span>
          </div>

          <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#1E4D7B] transition-all duration-300"
              style={{ width: `${vocabPercent}%` }}
            />
          </div>

          <button
            type="button"
            onClick={onOpenVocab}
            className="btn-tactile flex w-full items-center justify-between gap-4 rounded-2xl border border-[#BCD4EC] bg-[#F2F7FC] px-5 py-4 text-left transition-colors hover:border-[#1E4D7B]"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#16202A]">
                Buka Modul Kosakata Wajib HSK 1
              </p>
              <p className="mt-1 text-xs text-[#4E5D6C]">
                Salam, angka, waktu, orang, benda, makanan, tempat, kata kerja, kata sifat &amp; kata tanya
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1E4D7B] text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </section>

        {/* Upcoming Mandarin curriculum stages */}
        <section className="border-t border-[#DFE5ED] pt-8">
          <h2 className="text-lg font-extrabold text-[#16202A]">
            Tahap Berikutnya
          </h2>
          <p className="mt-0.5 text-xs text-[#4E5D6C]">
            Setelah Hanzi dasar, Pinyin, dan HSK 1 mantap, perjalanan belajar berlanjut ke materi tingkat berikutnya.
          </p>

          <div className="mt-4 divide-y divide-[#DFE5ED] overflow-hidden rounded-2xl border border-[#DFE5ED] bg-[#F1F4F8]">
            {UPCOMING_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#4E5D6C]">
                    Tahap {stage.number}. {stage.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#7E8C9A]">
                    {stage.subtitle} · {stage.itemCount}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#7E8C9A]">
                  <Lock className="h-3.5 w-3.5" />
                  Segera hadir
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
