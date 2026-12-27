import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';

/**
 * Dual-mode ambient audio hook:
 * 1) If `weddingData.audio.audioUrl` is provided, plays that MP3 cleanly.
 * 2) Otherwise synthesizes a delicate, warm Rajasthani tanpura drone + soft
 *    temple bell shimmer using Web Audio API so the toggle always works with
 *    zero external dependencies or copyright concerns.
 */
export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const bellTimerRef = useRef<number | null>(null);

  const stopSynth = useCallback(() => {
    if (bellTimerRef.current !== null) {
      window.clearInterval(bellTimerRef.current);
      bellTimerRef.current = null;
    }
    const ctx = ctxRef.current;
    const gain = masterGainRef.current;
    if (ctx && gain) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
  }, []);

  const startSynth = useCallback(() => {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Gentle low-pass filter so the drone feels velvety & distant
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 620;
      filter.Q.value = 0.7;
      filter.connect(master);

      // Soft Sa - Pa - Sa tanpura drone (D3, A3, D4)
      const droneFreqs = [146.83, 220.0, 293.66];
      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = idx === 1 ? -3 : idx === 2 ? 2.5 : 0;
        oscGain.gain.value = idx === 0 ? 0.14 : idx === 1 ? 0.06 : 0.04;

        // Subtle slow breathing LFO
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.value = 0.08 + idx * 0.03;
        lfoGain.gain.value = 0.018;
        lfo.connect(lfoGain);
        lfoGain.connect(oscGain.gain);
        lfo.start();

        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(0.32, now, 0.7);

    // Occasional soft pentatonic chime (Raag Bhupali-inspired: D, E, F#, A, B)
    const chimeNotes = [587.33, 659.25, 739.99, 880.0, 987.77];
    const playChime = () => {
      if (!ctxRef.current || !masterGainRef.current) return;
      const c = ctxRef.current;
      if (c.state !== 'running') return;
      const freq = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = c.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
      osc.connect(g);
      g.connect(masterGainRef.current);
      osc.start(t);
      osc.stop(t + 3);
    };

    if (bellTimerRef.current === null) {
      playChime();
      bellTimerRef.current = window.setInterval(playChime, 4200);
    }
  }, []);

  const play = useCallback(async () => {
    if (!weddingData.audio.enabled) return;
    const url = weddingData.audio.audioUrl.trim();
    if (url) {
      if (!audioElRef.current) {
        const el = new Audio(url);
        el.loop = true;
        el.volume = 0.5;
        audioElRef.current = el;
      }
      try {
        await audioElRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    try {
      startSynth();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [startSynth]);

  const pause = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      void play();
    }
  }, [isPlaying, pause, play]);

  useEffect(() => {
    return () => {
      if (bellTimerRef.current !== null) {
        window.clearInterval(bellTimerRef.current);
      }
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, []);

  return { isPlaying, play, pause, toggle };
}
