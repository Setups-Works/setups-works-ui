export const AUDIO_BARS = 72;

/** m:ss, tolerant of unknown (NaN, negative) lengths. */
export function audioClock(seconds: number): string {
  const s = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Steady made-up bar heights (0 to 1), drawn until the real audio is decoded, or if it can't be. */
export function fallbackPeaks(seed: string): number[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return Array.from({ length: AUDIO_BARS }, (_, i) => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) + i;
    return 0.25 + ((h >>> 0) % 1000) / 1400;
  });
}

/** Loudness per bar from the real audio, so the picture matches what you hear. */
export async function readPeaks(src: string, signal: AbortSignal): Promise<{ peaks: number[]; duration: number }> {
  const data = await (await fetch(src, { signal })).arrayBuffer();
  const ctx = new AudioContext();
  try {
    const audio = await ctx.decodeAudioData(data);
    const samples = audio.getChannelData(0);
    const block = Math.max(1, Math.floor(samples.length / AUDIO_BARS));
    const peaks = Array.from({ length: AUDIO_BARS }, (_, i) => {
      let max = 0;
      for (let j = i * block; j < Math.min(samples.length, (i + 1) * block); j += 16) max = Math.max(max, Math.abs(samples[j]!));
      return max;
    });
    const top = Math.max(...peaks, 0.001);
    return { peaks: peaks.map((p) => Math.max(0.12, p / top)), duration: audio.duration };
  } finally {
    void ctx.close();
  }
}
