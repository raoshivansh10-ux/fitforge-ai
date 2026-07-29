"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useFitness } from "@/context/FitnessContext";
import { 
  Trophy, 
  Award, 
  Calendar as CalendarIcon, 
  Dumbbell, 
  Sparkles, 
  TrendingUp, 
  Plus, 
  Info,
  CheckCircle2
} from "lucide-react";

export default function PersonalRecordsPage() {
  const { personalRecords, profile } = useFitness();

  return (
    <DashboardShell>
      <div className="space-y-8 animate-in fade-in duration-300">
        
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Trophy className="w-5.5 h-5.5 text-[#F59E0B] fill-[#F59E0B]/20" /> Personal Records
            </h2>
            <p className="text-xs text-[#8E8E93] mt-1">Automatic detection of your maximum lifts, volume thresholds, and estimated 1RM stats.</p>
          </div>
          
          <div className="bg-[rgba(255,229,255,0.02)] border border-[rgba(255,100,50,0.15)] px-4 py-1.5 rounded-xl flex items-center gap-2 self-start sm:self-auto">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            <span className="text-xs font-bold text-white">PR Smasher Level {Math.floor(profile.xp / 1000) + 1}</span>
          </div>
        </div>

        {/* PR Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {personalRecords.map((pr) => {
            return (
              <div 
                key={pr.id}
                className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] bg-gradient-to-tr from-[#121214] via-[#0E0E10] to-[#121214] hover:border-[#F59E0B]/30 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center">
                        <Dumbbell className="w-4 h-4 text-[#F59E0B]" />
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-[#F59E0B] transition">{pr.exerciseName}</h3>
                    </div>
                    
                    <span className="text-[10px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2.5 py-0.75 rounded-full border border-[#F59E0B]/20">
                      ACTIVE RECORD
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 my-5">
                    <div className="bg-[rgba(255,255,255,0.015)] p-2.5 rounded-xl text-center border border-[rgba(255,255,255,0.04)]">
                      <span className="text-[9px] uppercase font-bold text-[#8E8E93]">Weight</span>
                      <span className="text-base font-extrabold text-white block mt-1">{pr.weight} kg</span>
                    </div>
                    <div className="bg-[rgba(255,255,255,0.015)] p-2.5 rounded-xl text-center border border-[rgba(255,255,255,0.04)]">
                      <span className="text-[9px] uppercase font-bold text-[#8E8E93]">Reps</span>
                      <span className="text-base font-extrabold text-white block mt-1">{pr.reps} reps</span>
                    </div>
                    <div className="bg-[#00E5FF]/5 p-2.5 rounded-xl text-center border border-[#00E5FF]/10">
                      <span className="text-[9px] uppercase font-bold text-[#00E5FF]">Est. 1RM</span>
                      <span className="text-base font-extrabold text-[#00E5FF] block mt-1">{pr.oneRepMax} kg</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[rgba(255,255,255,0.04)] flex items-center justify-between text-[10px] text-[#8E8E93] font-semibold">
                  <span className="flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-[#8E8E93]" />
                    Logged {new Date(pr.date).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  
                  <span className="flex items-center gap-1 text-[#00E676] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified by AI
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* PR advice footer */}
        <div className="bg-[#00E5FF]/5 border border-[#00E5FF]/10 rounded-2xl p-5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-xs font-bold text-white block">How are Personal Records detected?</span>
            <p className="text-[11px] text-[#8E8E93] leading-relaxed font-medium">
              Every time you complete a set with a weight that exceeds your previous record, or complete a set that yields a higher Estimated One Rep Max (calculated using the Epley formula: 1RM = w × (1 + r/30)), the AI Coach flags it and logs it in your vault.
            </p>
          </div>
        </div>

      </div>
    </DashboardShell>
  );
}
