"use client";

import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, Plus, Minus, X } from "lucide-react";

interface RestTimerProps {
  initialSeconds?: number;
  onComplete?: () => void;
  onClose?: () => void;
}

export const RestTimer: React.FC<RestTimerProps> = ({
  initialSeconds = 90,
  onComplete,
  onClose,
}) => {
  const [duration, setDuration] = useState(initialSeconds);
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Play synthesized beep sound when timer hits 0
  const playBeep = () => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Beep 1
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.type = "sine";
      osc1.frequency.value = 880; // A5 note
      gain1.gain.setValueAtTime(0.3, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc1.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 0.15);

      // Beep 2 (delayed slightly)
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.type = "sine";
        osc2.frequency.value = 1200; // High note
        gain2.gain.setValueAtTime(0.3, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.25);
      }, 180);
    } catch (e) {
      console.warn("Audio Context failed", e);
    }
  };

  useEffect(() => {
    setTimeLeft(initialSeconds);
    setDuration(initialSeconds);
    setIsRunning(false);
  }, [initialSeconds]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      playBeep();
      if (onComplete) onComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setTimeLeft(duration);
    setIsRunning(false);
  };

  const adjustTime = (amount: number) => {
    setTimeLeft((prev) => {
      const next = Math.max(0, prev + amount);
      if (next > duration) {
        setDuration(next);
      }
      return next;
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // SVG circular path calculation
  const radius = 60;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const percentage = duration > 0 ? (timeLeft / duration) : 0;
  const strokeDashoffset = circumference - percentage * circumference;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.08)] relative overflow-hidden flex flex-col items-center">
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#00E5FF]/5 rounded-full blur-2xl" />
      
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-[#8E8E93] hover:text-white p-1 rounded-lg border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.05)] transition"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}

      <span className="text-xs font-semibold uppercase tracking-wider text-[#00E5FF] mb-4 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
        Rest Timer
      </span>

      {/* Progress Circle & Time */}
      <div className="relative w-36 h-36 flex items-center justify-center mb-5">
        <svg className="w-full h-full transform -rotate-90">
          {/* Base track */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="rgba(255, 255, 255, 0.03)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active progress */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="url(#restTimerGrad)"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-linear"
          />
          <defs>
            <linearGradient id="restTimerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#00E676" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Time Text */}
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
            {formatTime(timeLeft)}
          </span>
          <span className="text-[10px] text-[#8E8E93] mt-0.5 font-medium">
            target: {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Adjustment Buttons */}
      <div className="flex gap-2 mb-5">
        <button
          onClick={() => adjustTime(-30)}
          className="px-2.5 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.03)] text-xs text-[#8E8E93] hover:text-[#F5F5F7] transition flex items-center gap-1 font-medium"
        >
          <Minus className="w-3 h-3" /> 30s
        </button>
        <button
          onClick={() => adjustTime(30)}
          className="px-2.5 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(255,255,255,0.03)] text-xs text-[#8E8E93] hover:text-[#F5F5F7] transition flex items-center gap-1 font-medium"
        >
          <Plus className="w-3 h-3" /> 30s
        </button>
      </div>

      {/* Timer Controls */}
      <div className="flex items-center gap-4 w-full px-2">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`p-2 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.03)] text-[#8E8E93] hover:text-white transition ${
            isMuted ? "text-red-500/70 border-red-500/10" : ""
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          onClick={toggleTimer}
          className="flex-1 py-2 px-4 rounded-xl font-semibold text-xs text-[#0B0B0B] bg-gradient-to-r from-[#00E5FF] to-[#00E676] hover:opacity-90 active:scale-[0.98] transition flex items-center justify-center gap-2 shadow-md shadow-[#00E5FF]/10"
        >
          {isRunning ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" /> Pause Rest
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" /> Start Rest
            </>
          )}
        </button>

        <button
          onClick={resetTimer}
          className="p-2 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.03)] text-[#8E8E93] hover:text-white transition"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
