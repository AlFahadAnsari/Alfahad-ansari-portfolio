"use client";

import { useCallback, useRef } from "react";

/**
 * Synthesised mechanical-key clicks (Web Audio, no audio files).
 * The AudioContext is created on first use, which must follow a user gesture.
 */
export function useKeyClick() {
  const ctxRef = useRef<AudioContext | null>(null);
  const noiseRef = useRef<AudioBuffer | null>(null);
  const last = useRef(0);

  const ensure = useCallback(() => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.03), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
      ctxRef.current = ctx;
      noiseRef.current = buf;
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const click = useCallback(() => {
    const ctx = ctxRef.current;
    const buf = noiseRef.current;
    if (!ctx || !buf || ctx.state !== "running") return;
    const now = ctx.currentTime;
    if (now - last.current < 0.045) return;
    last.current = now;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2200 + Math.random() * 1800;
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.value = 0.18;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
  }, []);

  return { ensure, click };
}
