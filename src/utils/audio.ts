// Zero-latency Web Audio API sound effects + Web Speech API Mandarin Chinese (zh-CN) pronunciation

let audioCtx: AudioContext | null = null;
let cachedZhVoice: SpeechSynthesisVoice | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

let sequenceCancelToken = 0;

function loadZhVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  if (cachedZhVoice) return cachedZhVoice;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // Prefer natural Mainland Mandarin (zh-CN) voices
  const preferred =
    voices.find(
      (v) =>
        (v.lang === 'zh-CN' || v.lang === 'zh_CN') &&
        /xiaoxiao|yunxi|xiaoyi|yunjian|yunyang|huihui|yaoyao|kangkang|google|ting-ting|tingting|putonghua|mandarin|sin-ji/i.test(
          v.name
        )
    ) ||
    voices.find((v) => v.lang === 'zh-CN' || v.lang === 'zh_CN') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh-hans')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
  if (preferred) cachedZhVoice = preferred;
  return preferred || null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedZhVoice = null;
    loadZhVoice();
  };
}

export function getZhVoiceInfo(): {
  available: boolean;
  name: string | null;
  lang: string | null;
} {
  const voice = loadZhVoice();
  return {
    available: !!voice,
    name: voice?.name ?? null,
    lang: voice?.lang ?? null,
  };
}

export function cancelSpeechSequence(): void {
  sequenceCancelToken += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }
  }
}

/**
 * Synthesizes a warm pitch-contour hum matching standard Mandarin Chao tone numbers
 * (1=55, 2=35, 3=214, 4=51, 5=neutral short tap) so learners can hear the pitch curve clearly.
 */
export function playToneContour(
  tone: 1 | 2 | 3 | 4 | 5,
  options?: { enabled?: boolean; slow?: boolean; onEnd?: () => void }
): void {
  const enabled = options?.enabled ?? true;
  if (!enabled) {
    options?.onEnd?.();
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    options?.onEnd?.();
    return;
  }

  try {
    const now = ctx.currentTime;
    const slow = options?.slow ?? false;
    const dur = tone === 5 ? (slow ? 0.28 : 0.19) : slow ? 0.82 : 0.52;

    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const harmGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    harm.type = 'sine';
    harmGain.gain.setValueAtTime(0.18, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    // Pitch anchors in Hz (warm vocal range)
    const L1 = 185;
    const L2 = 222;
    const L3 = 268;
    const L4 = 322;
    const L5 = 382;

    if (tone === 1) {
      // 55: steady high
      osc.frequency.setValueAtTime(L5, now);
      osc.frequency.linearRampToValueAtTime(L5, now + dur);
      harm.frequency.setValueAtTime(L5 * 2, now);
      harm.frequency.linearRampToValueAtTime(L5 * 2, now + dur);
    } else if (tone === 2) {
      // 35: smooth rise
      osc.frequency.setValueAtTime(L3, now);
      osc.frequency.exponentialRampToValueAtTime(L5, now + dur);
      harm.frequency.setValueAtTime(L3 * 2, now);
      harm.frequency.exponentialRampToValueAtTime(L5 * 2, now + dur);
    } else if (tone === 3) {
      // 214: dip then gentle rise
      osc.frequency.setValueAtTime(L2, now);
      osc.frequency.exponentialRampToValueAtTime(L1, now + dur * 0.42);
      osc.frequency.exponentialRampToValueAtTime(L1 * 1.03, now + dur * 0.56);
      osc.frequency.exponentialRampToValueAtTime(L4, now + dur);
      harm.frequency.setValueAtTime(L2 * 2, now);
      harm.frequency.exponentialRampToValueAtTime(L1 * 2, now + dur * 0.42);
      harm.frequency.exponentialRampToValueAtTime(L1 * 2.06, now + dur * 0.56);
      harm.frequency.exponentialRampToValueAtTime(L4 * 2, now + dur);
    } else if (tone === 4) {
      // 51: sharp decisive drop
      osc.frequency.setValueAtTime(L5, now);
      osc.frequency.exponentialRampToValueAtTime(L1, now + dur * 0.85);
      harm.frequency.setValueAtTime(L5 * 2, now);
      harm.frequency.exponentialRampToValueAtTime(L1 * 2, now + dur * 0.85);
    } else {
      // Neutral: short soft tap
      osc.frequency.setValueAtTime(L3 * 0.96, now);
      osc.frequency.exponentialRampToValueAtTime(L2 * 1.04, now + dur);
      harm.frequency.setValueAtTime(L3 * 1.92, now);
      harm.frequency.exponentialRampToValueAtTime(L2 * 2.08, now + dur);
    }

    const peak = tone === 5 ? 0.14 : 0.2;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.035);
    gain.gain.setValueAtTime(peak * 0.92, now + dur * 0.78);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.06);

    osc.connect(filter);
    harm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harm.start(now);
    osc.stop(now + dur + 0.08);
    harm.stop(now + dur + 0.08);

    if (options?.onEnd) {
      window.setTimeout(() => options.onEnd?.(), Math.round((dur + 0.06) * 1000));
    }
  } catch {
    options?.onEnd?.();
  }
}

export function triggerHaptic(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore unsupported environments
    }
  }
}

export function playTapSound(enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Ignore audio context errors
  }
}

export function playCorrectSound(streak = 1, enabled = true): void {
  triggerHaptic([20, 30, 30]);
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const semitoneBoost = Math.min(Math.max(streak - 1, 0), 7);
    const ratio = Math.pow(2, semitoneBoost / 24);

    const notes = [523.25 * ratio, 659.25 * ratio];
    if (streak >= 3) {
      notes.push(783.99 * ratio);
    }

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const oscHarm = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      oscHarm.type = 'sine';
      oscHarm.frequency.setValueAtTime(freq * 2, start);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.18, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);

      osc.connect(gain);
      oscHarm.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      oscHarm.start(start);
      osc.stop(start + 0.3);
      oscHarm.stop(start + 0.3);
    });
  } catch {
    // Ignore errors
  }
}

export function playWrongSound(enabled = true): void {
  triggerHaptic([45, 35, 45]);
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [260, 205];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.9, start + 0.14);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.17);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.19);
    });
  } catch {
    // Ignore errors
  }
}

export function playCompleteSound(passed = true, enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const chord = passed
      ? [523.25, 659.25, 783.99, 1046.5]
      : [440, 523.25, 659.25];

    chord.forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.58);
    });
  } catch {
    // Ignore errors
  }
}

export function speakChinese(
  text: string,
  options?: { rate?: number; enabled?: boolean; onEnd?: () => void }
): void {
  const enabled = options?.enabled ?? true;
  if (!enabled) {
    options?.onEnd?.();
    return;
  }

  sequenceCancelToken += 1;

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = options?.rate ?? 0.85;
      utterance.pitch = 1.0;

      const zhVoice = loadZhVoice();
      if (zhVoice) {
        utterance.voice = zhVoice;
      }

      if (options?.onEnd) {
        utterance.onend = () => options.onEnd?.();
        utterance.onerror = () => options.onEnd?.();
      }

      window.speechSynthesis.speak(utterance);
      return;
    } catch {
      // Fall through to subtle chime fallback
    }
  }

  playTapSound(enabled);
  options?.onEnd?.();
}

export function speakChineseSequence(
  texts: string[],
  options?: {
    rate?: number;
    pauseMs?: number;
    enabled?: boolean;
    onItemStart?: (index: number) => void;
    onComplete?: () => void;
  }
): () => void {
  const enabled = options?.enabled ?? true;
  if (!enabled || texts.length === 0) {
    options?.onComplete?.();
    return () => {};
  }

  const token = ++sequenceCancelToken;
  const rate = options?.rate ?? 0.78;
  const pauseMs = options?.pauseMs ?? 520;

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel error
    }
  }

  const step = (idx: number) => {
    if (token !== sequenceCancelToken) return;
    if (idx >= texts.length) {
      options?.onComplete?.();
      return;
    }
    options?.onItemStart?.(idx);

    let advanced = false;
    const advance = () => {
      if (advanced || token !== sequenceCancelToken) return;
      advanced = true;
      window.setTimeout(() => step(idx + 1), pauseMs);
    };

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utt = new SpeechSynthesisUtterance(texts[idx]);
        utt.lang = 'zh-CN';
        utt.rate = rate;
        utt.pitch = 1.0;
        const zhVoice = loadZhVoice();
        if (zhVoice) utt.voice = zhVoice;
        utt.onend = advance;
        utt.onerror = advance;
        window.speechSynthesis.speak(utt);
        // Safety fallback if a browser skips onend
        window.setTimeout(advance, 2200);
        return;
      } catch {
        // Fall through
      }
    }
    playTapSound(enabled);
    advance();
  };

  step(0);

  return () => {
    if (token === sequenceCancelToken) {
      cancelSpeechSequence();
    }
  };
}

// Keep alias so existing imports keep working cleanly
export const speakJapanese = speakChinese;

export function hasChineseVoice(): boolean {
  return !!loadZhVoice();
}
