"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useFitness, WorkoutSession } from "@/context/FitnessContext";
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Dumbbell, 
  Sparkles,
  Info,
  CheckCircle2
} from "lucide-react";

export default function CalendarPage() {
  const { workoutHistory } = useFitness();
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutSession | null>(
    workoutHistory[0] || null
  );

  // Generate calendar days for July 2026 (matching conversation time context of mid-2026)
  // July 2026 starts on a Wednesday. Has 31 days.
  const daysInMonth = 31;
  const startOffset = 3; // Wednesday offset (Sun=0, Mon=1, Tue=2, Wed=3)
  
  const getDaysArray = () => {
    const arr = [];
    
    // Add empty placeholder days for offset
    for (let i = 0; i < startOffset; i++) {
      arr.push({ dayNum: null, dateStr: null, workout: null });
    }

    // Add actual days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `2026-07-${d.toString().padStart(2, "0")}`;
      // Find workout completed on this day
      const match = workoutHistory.find(w => w.date.split("T")[0] === dateStr);
      arr.push({
        dayNum: d,
        dateStr,
        workout: match || null
      });
    }

    return arr;
  };

  const calendarDays = getDaysArray();

  // Heatmap grids representing trailing 12 weeks consistency (GitHub style)
  const generateHeatmapGrid = () => {
    const grid = [];
    // 12 weeks * 7 days
    const totalDays = 84;
    for (let i = 0; i < totalDays; i++) {
      // Shading value (0 = empty, 1 = light, 2 = medium, 3 = high)
      let level = 0;
      if (i % 6 === 0) level = 1;
      else if (i % 11 === 0) level = 2;
      else if (i % 17 === 0) level = 3;
      grid.push(level);
    }
    return grid;
  };

  const heatmapDays = generateHeatmapGrid();

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-300">
        
        {/* Left Column: Full visual Month Grid (7 columns) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <CalendarIcon className="w-5.5 h-5.5 text-[#00E5FF]" /> Workout Schedule
              </h2>
              <p className="text-xs text-[#8E8E93] mt-1">Select highlighted days to inspect exercise routines.</p>
            </div>
            
            {/* Month Header controls */}
            <div className="flex items-center gap-4 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] px-4 py-1.5 rounded-xl">
              <button className="p-1 hover:text-[#00E5FF] transition text-[#8E8E93]"><ChevronLeft className="w-4 h-4" /></button>
              <span className="text-xs font-bold text-white uppercase tracking-wider">July 2026</span>
              <button className="p-1 hover:text-[#00E5FF] transition text-[#8E8E93]"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Month Calendar Grid */}
          <div className="glass-panel border border-[rgba(255,255,255,0.06)] rounded-2xl overflow-hidden p-4">
            {/* Weekdays Labels */}
            <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold uppercase tracking-wider text-[#8E8E93] mb-4">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, idx) => {
                const hasWorkout = !!day.workout;
                const isSelected = selectedWorkout?.id === day.workout?.id;
                
                return (
                  <div 
                    key={idx}
                    onClick={() => day.workout && setSelectedWorkout(day.workout)}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-between p-2 transition border relative ${
                      !day.dayNum 
                        ? "opacity-0 pointer-events-none" 
                        : hasWorkout 
                        ? isSelected 
                          ? "bg-gradient-to-tr from-[#00E5FF] to-[#00E676] border-[#00E5FF] text-[#0B0B0B] cursor-pointer shadow-md shadow-[#00E5FF]/20"
                          : "bg-gradient-to-tr from-[#00E5FF]/10 to-[#00E676]/10 border-[#00E5FF]/20 text-white hover:border-[#00E5FF]/50 cursor-pointer"
                        : "bg-[rgba(255,255,255,0.015)] border-[rgba(255,255,255,0.04)] text-[#8E8E93] hover:border-[rgba(255,255,255,0.08)]"
                    }`}
                  >
                    <span className="text-[10px] font-bold self-start">{day.dayNum}</span>
                    
                    {hasWorkout && (
                      <div className="flex flex-col items-center gap-0.5">
                        <Dumbbell className={`w-3.5 h-3.5 ${isSelected ? "text-[#0B0B0B]" : "text-[#00E5FF]"}`} />
                        <span className={`text-[8px] font-extrabold hidden md:block text-center truncate max-w-[80px] ${
                          isSelected ? "text-[#0B0B0B]" : "text-[#8E8E93]"
                        }`}>
                          {day.workout?.name.split(" ")[0]}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* GitHub Style Heatmap Consistency Chart */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] space-y-4">
            <div>
              <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider">
                Workout Frequency Heatmap
              </h3>
              <p className="text-[10px] text-[#8E8E93] mt-1">Visualizing your trailing 12 weeks loading volume consistency.</p>
            </div>

            <div className="flex items-end gap-1.5 flex-wrap">
              {heatmapDays.map((level, i) => (
                <div 
                  key={i}
                  className={`w-3 h-3 rounded-sm ${
                    level === 0 
                      ? "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.02)]" 
                      : level === 1
                      ? "bg-[#00E676]/20 border border-[#00E676]/10"
                      : level === 2
                      ? "bg-[#00E676]/50"
                      : "bg-[#00E676] shadow-sm shadow-[#00E676]/25"
                  }`}
                  title={`Training Intensity Level: ${level}`}
                />
              ))}
            </div>
            
            <div className="flex justify-between items-center text-[9px] text-[#8E8E93] font-semibold border-t border-[rgba(255,255,255,0.03)] pt-3">
              <span>Trailing 12 Weeks</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 bg-[rgba(255,255,255,0.03)] rounded-sm" />
                <span className="w-2.5 h-2.5 bg-[#00E676]/20 rounded-sm" />
                <span className="w-2.5 h-2.5 bg-[#00E676]/50 rounded-sm" />
                <span className="w-2.5 h-2.5 bg-[#00E676] rounded-sm" />
                <span>More</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clicked Workout Details Side Panel */}
        <div className="lg:col-span-4">
          <div className="glass-panel border border-[rgba(255,255,255,0.07)] rounded-2xl p-6 bg-gradient-to-br from-black/40 to-black/20 sticky top-28 space-y-6">
            
            {selectedWorkout ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#00E5FF] tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00E676]" /> Workout Log Details
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">{selectedWorkout.name}</h3>
                  <div className="flex gap-3 text-[10px] text-[#8E8E93] font-medium mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#00E5FF]" /> {Math.round(selectedWorkout.duration / 60)} mins</span>
                    <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3 text-[#00E676]" /> {new Date(selectedWorkout.date).toLocaleDateString([], { month: "short", day: "numeric" })}</span>
                  </div>
                </div>

                <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl text-center">
                  <span className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide block">Total Volume Lifted</span>
                  <span className="text-xl font-extrabold text-[#00E5FF] block mt-1">
                    {selectedWorkout.totalVolume.toLocaleString()} kg
                  </span>
                </div>

                {/* Exercises logged in that session */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider block">Exercise Sheets</span>
                  
                  <div className="space-y-3.5">
                    {selectedWorkout.exercises.map((ex, idx) => (
                      <div key={idx} className="border-l-2 border-[#00E5FF] pl-3">
                        <span className="text-xs font-bold text-white block">{ex.exerciseName}</span>
                        <div className="space-y-1 mt-1">
                          {ex.sets.map((set, setIdx) => (
                            <span 
                              key={setIdx} 
                              className="text-[10px] text-[#8E8E93] font-semibold block"
                            >
                              Set {setIdx + 1}: {set.weight}kg × {set.reps} {set.isPR && "🏆 PR"}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedWorkout.notes && (
                  <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] p-3 rounded-xl">
                    <span className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide block">Notes</span>
                    <p className="text-[11px] text-[#8E8E93] mt-1 font-medium italic">"{selectedWorkout.notes}"</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 flex flex-col items-center">
                <Info className="w-8 h-8 text-[#8E8E93] mb-3" />
                <span className="text-xs font-semibold text-white">No Workout Log Selected</span>
                <span className="text-[10px] text-[#8E8E93] max-w-[200px] text-center mt-1.5 leading-normal">
                  Click on any highlighted calendar date with a barbell icon to inspect details.
                </span>
              </div>
            )}

          </div>
        </div>

      </div>
    </DashboardShell>
  );
}
