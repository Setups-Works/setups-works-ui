"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { audioClock, fallbackPeaks, readPeaks } from "@/lib/audio";
import { cn } from "@/lib/utils";

/** Bars you can click or drag to seek. Arrow keys skip 5 seconds, Home and End jump. */
export function AudioScrubber({ peaks, time, duration, onSeek, label, className }: { peaks: readonly number[]; time: number; duration: number; onSeek: (time: number) => void; label: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const played = duration > 0 ? time / duration : 0;
  const scrub = (x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r && duration) onSeek(Math.max(0, Math.min(1, (x - r.left) / r.width)) * duration);
  };
  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(time)}
      aria-valuetext={`${audioClock(time)} of ${audioClock(duration)}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        dragging.current = true;
        scrub(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && scrub(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onKeyDown={(e) => {
        const to = { ArrowRight: time + 5, ArrowLeft: time - 5, Home: 0, End: duration }[e.key];
        if (to === undefined || !duration) return;
        e.preventDefault();
        onSeek(Math.max(0, Math.min(duration, to)));
      }}
      className={cn("flex h-8 cursor-pointer touch-none items-center gap-[2px] overflow-hidden rounded-xs", className)}
    >
      {peaks.map((p, i) => (
        <span key={i} className={cn("min-w-[2px] flex-1 rounded-pill", i / peaks.length < played ? "bg-accent" : "bg-line-3 opacity-60")} style={{ height: `${Math.round(p * 100)}%` }} />
      ))}
    </div>
  );
}

let playing: HTMLAudioElement | null = null; // only one clip plays at a time

/** Audio drawn as its own waveform, with play and pause, seeking and the time. */
export function AudioPlayer({ src, label, className }: { src: string; label: string; className?: string }) {
  const el = useRef<HTMLAudioElement>(null);
  const [peaks, setPeaks] = useState(() => fallbackPeaks(label));
  const [on, setOn] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const stop = new AbortController();
    readPeaks(src, stop.signal)
      .then((r) => {
        if (stop.signal.aborted) return;
        setPeaks(r.peaks);
        setDuration(r.duration);
      })
      .catch(() => undefined); // the made-up bars stay
    return () => stop.abort();
  }, [src]);

  const toggle = () => {
    const a = el.current;
    if (!a) return;
    if (!a.paused) return a.pause();
    if (playing !== a) playing?.pause();
    playing = a;
    void a.play().catch(() => setOn(false));
  };

  return (
    <div className={cn("flex w-full max-w-[420px] items-center gap-3 rounded-pill bg-raised py-1.5 pr-4 pl-1.5 shadow-[inset_0_0_0_1px_var(--line)]", className)}>
      <audio
        ref={el}
        src={src}
        preload="metadata"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
        onEnded={() => setTime(0)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
      />
      <button type="button" onClick={toggle} aria-label={on ? `Pause ${label}` : `Play ${label}`} className="grid size-9 shrink-0 place-items-center rounded-pill bg-ink text-paper pointer-coarse:size-10">
        {on ? <Pause aria-hidden className="size-4 fill-current" /> : <Play aria-hidden className="size-4 translate-x-px fill-current" />}
      </button>
      <AudioScrubber
        className="min-w-0 flex-1"
        label={`Seek ${label}`}
        peaks={peaks}
        time={time}
        duration={duration}
        onSeek={(t) => {
          if (el.current) el.current.currentTime = t;
          setTime(t);
        }}
      />
      <span className="shrink-0 font-mono text-[12px] text-ink-3 tabular-nums">{audioClock(on || time > 0 ? time : duration)}</span>
    </div>
  );
}
