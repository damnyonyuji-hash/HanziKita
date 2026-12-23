import { ROW_META, getKanaByRow, getRowOrderForGroup } from '../data/kana';
import { KanaItem, KanaScript } from '../types';
import { playTapSound, speakChinese } from '../utils/audio';

interface KanaChartGridProps {
  script: KanaScript;
  activeRowId: string;
  selectedRowIds?: string[];
  masteredRows: Record<string, boolean>;
  soundEnabled: boolean;
  onSelectRow: (rowId: string) => void;
  onInspectChar?: (item: KanaItem) => void;
  compact?: boolean;
}

const ITEMS_PER_ROW = 5;

export function KanaChartGrid({
  script,
  activeRowId,
  selectedRowIds,
  masteredRows,
  soundEnabled,
  onSelectRow,
  onInspectChar,
  compact = false,
}: KanaChartGridProps) {
  const rowOrder = getRowOrderForGroup('basic', script);

  // For Pinyin track, render clean labeled horizontal rows of 5 syllables so nothing squeezes on mobile
  if (script === 'pinyin') {
    return (
      <div className={`w-full ${compact ? 'space-y-1' : 'grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2'}`}>
        {rowOrder.map((rowId) => {
          const meta = ROW_META[rowId];
          const items = getKanaByRow(script, rowId);
          const isSelected = selectedRowIds
            ? selectedRowIds.includes(rowId)
            : activeRowId === rowId;
          const isMastered = !!masteredRows[`${script}:${rowId}`];

          return (
            <div
              key={rowId}
              className={`flex items-center gap-1.5 rounded-xl px-1.5 py-1 transition-colors ${
                isSelected
                  ? 'bg-[#EAF2FA]/75'
                  : isMastered
                  ? 'bg-[#EFF5FB]'
                  : 'bg-transparent'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  onSelectRow(rowId);
                }}
                title={`Pilih ${meta?.title || rowId}`}
                className={`shrink-0 truncate rounded-md px-1.5 py-1 text-left text-[10px] font-semibold leading-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] ${
                  compact ? 'w-11' : 'w-12 sm:text-[11px]'
                } ${
                  isSelected
                    ? 'font-bold text-[#1E4D7B]'
                    : isMastered
                    ? 'text-[#2B6196] hover:bg-[#EAF2FA]'
                    : 'text-[#7E8C9A] hover:bg-[#E6EBF1] hover:text-[#16202A]'
                }`}
              >
                {meta?.label || rowId}
              </button>

              <div className="grid flex-1 grid-cols-5 gap-1">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      speakChinese(item.char, { enabled: soundEnabled });
                      onSelectRow(rowId);
                      onInspectChar?.(item);
                    }}
                    aria-label={`${item.romaji} (${item.char})`}
                    className={`flex min-w-0 flex-col items-center justify-center rounded-lg font-semibold leading-none transition-all duration-100 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] ${
                      compact ? 'h-8 px-0.5 text-[11px]' : 'h-10 px-1 text-xs sm:text-[13px]'
                    } ${
                      isSelected
                        ? 'bg-[#1E4D7B] text-white shadow-[0_2px_0_#102D4B] hover:bg-[#17406a]'
                        : isMastered
                        ? 'bg-[#E4EEF8] text-[#1A446E] hover:bg-[#D0E2F2]'
                        : 'bg-[#EDF1F6] text-[#4E5D6C] hover:bg-[#DFE5ED] hover:text-[#16202A]'
                    }`}
                  >
                    <span className="truncate">{item.romaji}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // For Hanzi track, render the signature 10-column × 5-row matrix (10 lessons × 5 characters)
  const columns = rowOrder.map((rowId) => ({
    rowId,
    label: ROW_META[rowId]?.label || rowId,
    title: ROW_META[rowId]?.title || rowId,
    items: getKanaByRow(script, rowId),
  }));

  return (
    <div className="w-full">
      <div
        className={`grid w-full grid-cols-10 ${
          compact ? 'gap-x-[3px] gap-y-1' : 'gap-x-1 gap-y-1.5 sm:gap-x-1.5 sm:gap-y-2'
        }`}
      >
        {/* Column headers */}
        {columns.map((col) => {
          const isSelected = selectedRowIds
            ? selectedRowIds.includes(col.rowId)
            : activeRowId === col.rowId;
          const isMastered = !!masteredRows[`${script}:${col.rowId}`];

          return (
            <button
              key={`header-${col.rowId}`}
              type="button"
              onClick={() => {
                playTapSound(soundEnabled);
                onSelectRow(col.rowId);
              }}
              title={`Pilih kelompok ${col.title}`}
              className={`flex min-w-0 items-center justify-center rounded-md py-1 text-[8.5px] font-semibold leading-none tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] sm:text-[10.5px] ${
                isSelected
                  ? 'font-bold text-[#1E4D7B]'
                  : isMastered
                  ? 'text-[#2B6196] hover:bg-[#EAF2FA]'
                  : 'text-[#7E8C9A] hover:bg-[#E6EBF1] hover:text-[#16202A]'
              }`}
            >
              <span className="truncate">{col.label}</span>
            </button>
          );
        })}

        {/* 5 rows of characters */}
        {Array.from({ length: ITEMS_PER_ROW }).map((_, slotIdx) =>
          columns.map((col) => {
            const item = col.items[slotIdx];
            const isSelected = selectedRowIds
              ? selectedRowIds.includes(col.rowId)
              : activeRowId === col.rowId;
            const isMastered = !!masteredRows[`${script}:${col.rowId}`];

            if (!item) {
              return (
                <div
                  key={`empty-${col.rowId}-${slotIdx}`}
                  className={compact ? 'aspect-square w-full max-h-9' : 'h-10 sm:h-11'}
                  aria-hidden="true"
                />
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  speakChinese(item.char, { enabled: soundEnabled });
                  onSelectRow(col.rowId);
                  onInspectChar?.(item);
                }}
                aria-label={`${item.char} (${item.romaji}${item.meaning ? ` — ${item.meaning}` : ''})`}
                className={`font-zh flex min-w-0 items-center justify-center rounded-md font-medium leading-none transition-all duration-100 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4D7B] focus-visible:ring-offset-1 sm:rounded-lg ${
                  compact
                    ? 'aspect-square w-full max-h-9 text-[clamp(13px,4vw,17px)]'
                    : 'h-10 text-[18px] sm:h-11 sm:text-[20px]'
                } ${
                  isSelected
                    ? 'bg-[#1E4D7B] text-white shadow-[0_2px_0_#102D4B] hover:bg-[#17406a]'
                    : isMastered
                    ? 'bg-[#E4EEF8] text-[#1A446E] hover:bg-[#D0E2F2]'
                    : 'bg-transparent text-[#83919F] hover:bg-[#E6EBF1] hover:text-[#16202A]'
                }`}
              >
                {item.char}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
