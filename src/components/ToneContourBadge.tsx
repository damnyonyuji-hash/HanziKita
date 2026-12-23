import { Waves } from 'lucide-react';
import { TONE_PROFILES } from '../data/pronunciation';
import { playToneContour } from '../utils/audio';
import {
  MandarinTone,
  TONE_COLORS,
  TONE_SHORT_LABELS,
  getPhoneticBreakdown,
} from '../utils/phonetics';

interface ToneContourSvgProps {
  tone: MandarinTone;
  width?: number;
  height?: number;
  active?: boolean;
  className?: string;
}

export function ToneContourSvg({
  tone,
  width = 56,
  height = 28,
  active = false,
  className = '',
}: ToneContourSvgProps) {
  const profile = TONE_PROFILES.find((p) => p.tone === tone) || TONE_PROFILES[0];
  const palette = TONE_COLORS[tone];
  const strokeColor = active ? '#FFFFFF' : palette.stroke;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 50"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle 5-level pitch grid lines */}
      <line
        x1="8"
        y1="10"
        x2="92"
        y2="10"
        stroke={active ? 'rgba(255,255,255,0.22)' : '#D8DFE9'}
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <line
        x1="8"
        y1="26"
        x2="92"
        y2="26"
        stroke={active ? 'rgba(255,255,255,0.22)' : '#D8DFE9'}
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <line
        x1="8"
        y1="42"
        x2="92"
        y2="42"
        stroke={active ? 'rgba(255,255,255,0.22)' : '#D8DFE9'}
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <path
        d={profile.svgPath}
        stroke={strokeColor}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={profile.endDot.x} cy={profile.endDot.y} r="5.5" fill={strokeColor} />
    </svg>
  );
}

interface ToneContourButtonProps {
  tone: MandarinTone;
  soundEnabled: boolean;
  compact?: boolean;
  slow?: boolean;
}

export function ToneContourButton({
  tone,
  soundEnabled,
  compact = false,
  slow = false,
}: ToneContourButtonProps) {
  const palette = TONE_COLORS[tone];
  const label = TONE_SHORT_LABELS[tone];

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        playToneContour(tone, { enabled: soundEnabled, slow });
      }}
      title="Ketuk untuk mendengar alunan nada murni (tanpa kata)"
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.text,
      }}
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold transition-transform hover:brightness-95 active:scale-95 ${
        compact ? 'px-2.5 py-1 text-[10.5px]' : 'px-3 py-1 text-[11px]'
      }`}
    >
      <ToneContourSvg tone={tone} width={compact ? 30 : 38} height={compact ? 16 : 18} />
      <span className="whitespace-nowrap">{compact ? `Nada ${tone}` : label}</span>
      <Waves className="h-3 w-3 opacity-70" />
    </button>
  );
}

interface PhoneticBreakdownStripProps {
  pinyin: string;
  soundEnabled: boolean;
  showTip?: boolean;
  compact?: boolean;
}

export function PhoneticBreakdownStrip({
  pinyin,
  soundEnabled,
  showTip = true,
  compact = false,
}: PhoneticBreakdownStripProps) {
  const syllables = getPhoneticBreakdown(pinyin);
  if (syllables.length === 0) return null;

  return (
    <div className={compact ? 'space-y-1.5' : 'space-y-2'}>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {syllables.map((s, idx) => {
          const palette = TONE_COLORS[s.tone];
          return (
            <button
              key={`${s.raw}-${idx}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playToneContour(s.tone, { enabled: soundEnabled, slow: false });
              }}
              style={{
                backgroundColor: palette.bg,
                borderColor: palette.border,
                color: palette.text,
              }}
              title="Ketuk untuk mendengar alunan nada suku kata ini"
              className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-left transition-transform active:scale-95"
            >
              <ToneContourSvg tone={s.tone} width={28} height={15} />
              <span className="text-[11px] font-bold leading-tight">
                {s.raw}
                <span className="ml-1 font-medium opacity-80">≈ {s.approxId}</span>
              </span>
              {s.breathTag && (
                <span className="hidden rounded bg-white/70 px-1.5 py-0.5 text-[9.5px] font-semibold sm:inline">
                  {s.breathTag}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {showTip && syllables.length === 1 && (
        <p className="text-center text-[11px] leading-relaxed text-[#4E5D6C]">
          {syllables[0].mouthTip}
        </p>
      )}
    </div>
  );
}
