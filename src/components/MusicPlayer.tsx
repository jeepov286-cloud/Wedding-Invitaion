"use client";

import React, { useEffect, useImperativeHandle, useRef, useState, forwardRef } from "react";
import { Music, Pause, Play, VolumeX } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";

export interface MusicPlayerHandle {
  play: () => void;
  toggle: () => void;
}

/**
 * Plays the user's licensed MP3 at `/public/music/wedding-song.mp3` («ថ្ងៃនេះជាថ្ងៃមង្គលយើង»).
 * If no MP3 file has been added yet, seamlessly plays a gentle romantic Khmer-inspired
 * pentatonic chime melody using Web Audio API so the invitation always has working music.
 */
export const MusicPlayer = forwardRef<MusicPlayerHandle>(function MusicPlayer(_, ref) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<"mp3" | "chime">("mp3");
  const [showHint, setShowHint] = useState(false);

  // Soft romantic pentatonic Khmer-inspired chime sequence (C5 D5 E5 G5 A5 C6)
  const melody = [
    523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0,
    440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25,
  ];

  const stopChime = () => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const playSingleChime = (freq: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    osc.connect(gain);
    oscHarm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    oscHarm.start(now);
    osc.stop(now + 1.9);
    oscHarm.stop(now + 1.9);
  };

  const startChime = () => {
    stopChime();
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    setMode("chime");
    setIsPlaying(true);

    playSingleChime(melody[noteIdxRef.current % melody.length]);
    noteIdxRef.current += 1;

    synthTimerRef.current = window.setInterval(() => {
      playSingleChime(melody[noteIdxRef.current % melody.length]);
      noteIdxRef.current += 1;
    }, 950);
  };

  const startPlayback = async () => {
    const el = audioRef.current;
    if (el) {
      try {
        el.volume = 0.72;
        await el.play();
        stopChime();
        setMode("mp3");
        setIsPlaying(true);
        return;
      } catch {
        // MP3 missing or blocked -> fall back to built-in gentle chime melody
      }
    }
    startChime();
  };

  const pausePlayback = () => {
    audioRef.current?.pause();
    stopChime();
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  useImperativeHandle(ref, () => ({
    play: () => {
      startPlayback();
    },
    toggle: togglePlayback,
  }));

  useEffect(() => {
    return () => {
      stopChime();
      audioRef.current?.pause();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src={WEDDING_CONFIG.song.src}
        loop
        preload="none"
        onError={() => setMode("chime")}
      />

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        {showHint && (
          <div className="max-w-[220px] rounded-2xl border border-[#d4af37]/50 bg-[#fff8f5]/95 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#6b2440] shadow-xl backdrop-blur-md">
            <p className="font-semibold text-[#b5174b]">♪ {WEDDING_CONFIG.song.titleKh}</p>
            <p className="mt-0.5 text-[10px] text-[#8f4460]">{WEDDING_CONFIG.song.titleEn}</p>
          </div>
        )}

        <div className="flex items-center gap-1.5 rounded-full border border-[#d4af37]/60 bg-gradient-to-r from-[#fff8f5]/90 via-[#ffe6f0]/90 to-[#ffd6e8]/90 p-1 pl-3 shadow-[0_10px_30px_rgba(166,30,77,0.22)] backdrop-blur-md">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="flex items-center gap-2 text-left"
            aria-label="ព័ត៌មានបទចម្រៀង"
          >
            <div className="flex items-end gap-[2px] h-3.5 w-3.5">
              {isPlaying ? (
                <>
                  <span className="eq-bar w-[3px] h-full rounded-full bg-[#c9184a]" style={{ animationDelay: "0s" }} />
                  <span className="eq-bar w-[3px] h-full rounded-full bg-[#d4af37]" style={{ animationDelay: "0.25s" }} />
                  <span className="eq-bar w-[3px] h-full rounded-full bg-[#ff5c8a]" style={{ animationDelay: "0.45s" }} />
                </>
              ) : (
                <Music className="w-3.5 h-3.5 text-[#a61e4d]" />
              )}
            </div>
            <div className="max-w-[130px] leading-tight">
              <p className="truncate text-[11px] font-semibold text-[#6b1a39]">
                {WEDDING_CONFIG.song.titleKh}
              </p>
              <p className="text-[9px] text-[#9b4464]">
                {isPlaying ? (mode === "mp3" ? "Playing MP3" : "Gentle Chime") : "Tap to play"}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "ផ្អាកភ្លេង" : "ចាក់ភ្លេង"}
            className="gradient-pink-pill flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#fff3c4]/70 text-white shadow-md transition-transform active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : mode === "chime" ? (
              <Play className="h-4 w-4 translate-x-[1px] fill-current" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </>
  );
});
