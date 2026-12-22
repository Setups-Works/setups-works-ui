"use client";

import { useEffect, useState } from "react";
import { AudioPlayer } from "@/components/ui/audio-player";

/** Six soft notes as a WAV file, so the demo needs no audio asset. */
function sampleClip(): Blob {
  const rate = 8000;
  const notes = [262, 330, 392, 523, 392, 330];
  const samples = Int16Array.from({ length: rate * 6 }, (_, i) => {
    const t = i / rate;
    return Math.sin(2 * Math.PI * notes[Math.floor(t)]! * t) * Math.exp(-3 * (t % 1)) * 9000;
  });
  const head = new DataView(new ArrayBuffer(44));
  const text = (at: number, s: string) => [...s].forEach((c, i) => head.setUint8(at + i, c.charCodeAt(0)));
  text(0, "RIFF");
  head.setUint32(4, 36 + samples.byteLength, true);
  text(8, "WAVEfmt ");
  head.setUint32(16, 16, true);
  head.setUint16(20, 1, true);
  head.setUint16(22, 1, true);
  head.setUint32(24, rate, true);
  head.setUint32(28, rate * 2, true);
  head.setUint16(32, 2, true);
  head.setUint16(34, 16, true);
  text(36, "data");
  head.setUint32(40, samples.byteLength, true);
  return new Blob([head, samples], { type: "audio/wav" });
}

export default function AudioPlayerDemo() {
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    const url = URL.createObjectURL(sampleClip());
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, []);
  return src ? <AudioPlayer src={src} label="Voice note" /> : <div className="h-12" />;
}
