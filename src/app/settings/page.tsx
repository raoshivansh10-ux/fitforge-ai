"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { 
  Settings as SettingsIcon, 
  Lock, 
  Bell, 
  Activity, 
  Check, 
  Sparkles, 
  Globe, 
  Zap, 
  RefreshCw, 
  Smartphone,
  Eye
} from "lucide-react";

export default function SettingsPage() {
  const [accent, setAccent] = useState("blue");
  const [units, setUnits] = useState("metric");
  const [syncedHealth, setSyncedHealth] = useState(true);
  const [syncedStrava, setSyncedStrava] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <DashboardShell>
      <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
        
        {/* Title */}
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <SettingsIcon className="w-5.5 h-5.5 text-[#00E5FF]" /> Application Settings
          </h2>
          <p className="text-xs text-[#8E8E93] mt-1">Configure preferences, notification triggers, and wearable integrations.</p>
        </div>

        {isSaved && (
          <div className="bg-[#00E676]/10 border border-[#00E676]/20 text-[#00E676] text-xs font-semibold px-4 py-2.5 rounded-xl mb-4 flex items-center gap-2">
            <Check className="w-4 h-4 stroke-[3]" /> Preferences updated successfully.
          </div>
        )}

        <form onSubmit={handleSaveSettings} className="space-y-6">
          
          {/* General Preferences */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] space-y-4">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#00E5FF]" /> Preferences
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Unit selection */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase font-bold text-[#8E8E93]">Measurement System</span>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => setUnits("metric")}
                    className={`h-9 text-xs font-bold rounded-lg border transition ${
                      units === "metric" 
                        ? "bg-[rgba(0,229,255,0.08)] border-[#00E5FF] text-[#00E5FF]" 
                        : "border-[rgba(255,255,255,0.08)] text-[#8E8E93]"
                    }`}
                  >
                    Metric (kg / cm)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnits("imperial")}
                    className={`h-9 text-xs font-bold rounded-lg border transition ${
                      units === "imperial" 
                        ? "bg-[rgba(0,229,255,0.08)] border-[#00E5FF] text-[#00E5FF]" 
                        : "border-[rgba(255,255,255,0.08)] text-[#8E8E93]"
                    }`}
                  >
                    Imperial (lbs / in)
                  </button>
                </div>
              </div>

              {/* Accent selection */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase font-bold text-[#8E8E93]">Neon UI Accents</span>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {["blue", "green", "purple"].map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setAccent(col)}
                      className={`h-9 text-xs font-bold rounded-lg border capitalize transition ${
                        accent === col 
                          ? "bg-[rgba(0,229,255,0.08)] border-[#00E5FF] text-[#00E5FF]" 
                          : "border-[rgba(255,255,255,0.08)] text-[#8E8E93]"
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sync & Integrations */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] space-y-4">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#00E676]" /> Wearables & Sync
            </h3>

            <div className="space-y-3.5">
              {/* Apple Health */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
                    <Activity className="w-4.5 h-4.5 text-pink-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Apple Health Sync</span>
                    <span className="text-[9px] text-[#8E8E93] block mt-0.5">Automatically syncs workout metrics, active calories, and weight</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSyncedHealth(!syncedHealth)}
                  className={`w-11 h-6 rounded-full relative transition duration-200 focus:outline-none ${
                    syncedHealth ? "bg-[#00E676]" : "bg-zinc-800"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all duration-200 ${
                    syncedHealth ? "left-5.5" : "left-0.5"
                  }`} />
                </button>
              </div>

              {/* Strava */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <Zap className="w-4.5 h-4.5 text-orange-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Strava Integrations</span>
                    <span className="text-[9px] text-[#8E8E93] block mt-0.5">Share completed session summaries with friends on your Strava feed</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSyncedStrava(!syncedStrava)}
                  className={`w-11 h-6 rounded-full relative transition duration-200 focus:outline-none ${
                    syncedStrava ? "bg-[#00E676]" : "bg-zinc-800"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all duration-200 ${
                    syncedStrava ? "left-5.5" : "left-0.5"
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* Security & Access */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] space-y-4">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-purple-400" /> Security
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Current Password</label>
                <input
                  type="password"
                  value="••••••••"
                  readOnly
                  className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white/50 cursor-not-allowed bg-transparent"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                />
              </div>
            </div>
          </div>

          {/* Complete Save */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#00E676] text-[#0B0B0B] text-xs font-extrabold flex items-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition shadow-md shadow-[#00E5FF]/10"
            >
              Update Preferences
            </button>
          </div>

        </form>

      </div>
    </DashboardShell>
  );
}
