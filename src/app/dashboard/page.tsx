"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useFitness } from "@/context/FitnessContext";
import { VolumeProgressChart, BodyWeightChart } from "@/components/AnalyticsCharts";
import { 
  Flame, 
  Dumbbell, 
  TrendingUp, 
  Apple, 
  Calendar as CalendarIcon, 
  Trophy, 
  Activity, 
  Plus, 
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
  Clock,
  Play,
  ChevronRight
} from "lucide-react";

export default function DashboardPage() {
  const { 
    profile, 
    workoutHistory, 
    nutritionLogs, 
    personalRecords, 
    badges, 
    startWorkout, 
    activeWorkout 
  } = useFitness();

  const [activeTab, setActiveTab] = useState<"volume" | "weight">("volume");

  // Get today's nutrition log
  const todayStr = new Date().toISOString().split("T")[0];
  const todayNutrition = nutritionLogs.find(l => l.date === todayStr) || {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    water: 0
  };

  const calGoal = 2800;
  const proteinGoal = 160;
  const calPercent = Math.min(100, Math.round((todayNutrition.calories / calGoal) * 100));
  const proteinPercent = Math.min(100, Math.round((todayNutrition.protein / proteinGoal) * 100));

  // Determine what today's workout target is based on history
  const getLastWorkoutName = () => {
    if (workoutHistory.length === 0) return "Full Body Prep";
    return workoutHistory[0].name;
  };

  const getUpcomingWorkout = () => {
    const last = getLastWorkoutName();
    if (last.includes("Push")) return "Pull Day (Deadlift Focus)";
    if (last.includes("Pull")) return "Leg Day (Squat Focus)";
    return "Push A (Hypertrophy)";
  };

  // Generate current calendar days (past 7 days)
  const getCalendarDays = () => {
    const days = [];
    const dateNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dStr = d.toISOString().split("T")[0];
      const hasWorkout = workoutHistory.some(w => w.date.split("T")[0] === dStr);
      
      days.push({
        name: dateNames[d.getDay()],
        dayNum: d.getDate(),
        isToday: i === 0,
        hasWorkout
      });
    }
    return days;
  };

  return (
    <DashboardShell>
      {/* Top Banner AI Insight */}
      <div className="mb-8 glass-panel border border-[#00E5FF]/20 bg-gradient-to-r from-[#00E5FF]/5 to-transparent rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in duration-300">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#00E5FF]/10 text-[#00E5FF] mt-0.5">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              AI Training Advisor
              <span className="text-[9px] font-bold text-[#00E676] bg-[#00E676]/10 px-1.5 py-0.25 rounded">Active</span>
            </h3>
            <p className="text-xs text-[#8E8E93] mt-1.5 leading-relaxed font-medium">
              Based on your recovery score (92%) and 5-day consistency, you are primed for overload. Coach suggests increasing **Bench Press top set to 87.5kg** in your next session.
            </p>
          </div>
        </div>
        <Link 
          href="/coach"
          className="text-xs font-bold text-[#0B0B0B] bg-gradient-to-r from-[#00E5FF] to-[#00E676] px-4 py-2.5 rounded-xl hover:opacity-95 transition whitespace-nowrap self-start md:self-auto flex items-center gap-1.5"
        >
          Open AI Chat <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
        </Link>
      </div>

      {/* Grid dashboard widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Double-Column widgets */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Streak */}
            <div className="glass-panel p-4.5 rounded-2xl flex flex-col relative overflow-hidden">
              <div className="absolute top-[-5px] right-[-5px] opacity-[0.03]">
                <Flame className="w-16 h-16 text-[#FF5722] fill-[#FF5722]" />
              </div>
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wide">Streak</span>
              <span className="text-2xl font-bold text-white tracking-tight mt-1 flex items-center gap-1">
                <Flame className="w-6 h-6 text-[#FF5722] fill-[#FF5722]" /> {profile.streak} Days
              </span>
            </div>

            {/* Total Volume */}
            <div className="glass-panel p-4.5 rounded-2xl flex flex-col relative overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wide">Total Volume</span>
              <span className="text-2xl font-bold text-[#00E5FF] tracking-tight mt-1">
                {(workoutHistory.reduce((acc, w) => acc + w.totalVolume, 0) || 18720).toLocaleString()} <span className="text-xs font-medium text-[#8E8E93]">kg</span>
              </span>
            </div>

            {/* Calorie Progress */}
            <div className="glass-panel p-4.5 rounded-2xl flex flex-col relative overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wide">Daily Calories</span>
              <span className="text-2xl font-bold text-white tracking-tight mt-1">
                {todayNutrition.calories} <span className="text-xs text-[#8E8E93] font-medium">/ {calGoal}</span>
              </span>
              <div className="w-full h-1 bg-[rgba(255,255,255,0.04)] rounded-full mt-2.5 overflow-hidden">
                <div className="h-full bg-[#00E5FF] rounded-full" style={{ width: `${calPercent}%` }} />
              </div>
            </div>

            {/* Protein Progress */}
            <div className="glass-panel p-4.5 rounded-2xl flex flex-col relative overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wide">Protein Intake</span>
              <span className="text-2xl font-bold text-[#00E676] tracking-tight mt-1">
                {todayNutrition.protein}g <span className="text-xs text-[#8E8E93] font-medium">/ {proteinGoal}g</span>
              </span>
              <div className="w-full h-1 bg-[rgba(255,255,255,0.04)] rounded-full mt-2.5 overflow-hidden">
                <div className="h-full bg-[#00E676] rounded-full" style={{ width: `${proteinPercent}%` }} />
              </div>
            </div>
          </div>

          {/* Analytical Charts */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">Analytics Center</h3>
                <p className="text-[11px] text-[#8E8E93] mt-1.5">Track your volume and weight dynamics</p>
              </div>
              <div className="flex bg-[rgba(255,255,255,0.02)] p-1 rounded-lg border border-[rgba(255,255,255,0.06)] gap-1">
                <button
                  onClick={() => setActiveTab("volume")}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-md transition ${
                    activeTab === "volume" ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]" : "text-[#8E8E93]"
                  }`}
                >
                  Volume
                </button>
                <button
                  onClick={() => setActiveTab("weight")}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded-md transition ${
                    activeTab === "weight" ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]" : "text-[#8E8E93]"
                  }`}
                >
                  Bodyweight
                </button>
              </div>
            </div>

            {activeTab === "volume" ? <VolumeProgressChart /> : <BodyWeightChart />}
          </div>

          {/* Quick Workouts Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Today's Workout Widget */}
            <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-bold text-[#00E5FF] tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" /> Today's Session
                  </span>
                  {activeWorkout && (
                    <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      IN PROGRESS
                    </span>
                  )}
                </div>
                <h4 className="text-base font-bold text-white">{activeWorkout ? activeWorkout.name : "Ready to Train?"}</h4>
                <p className="text-xs text-[#8E8E93] mt-2 font-medium">
                  {activeWorkout 
                    ? `Logging sets for ${activeWorkout.exercises.length} exercises. Click below to return.` 
                    : `Your program recommends: ${getUpcomingWorkout()}`}
                </p>
              </div>
              
              <div className="mt-6">
                {activeWorkout ? (
                  <Link
                    href="/workout"
                    className="w-full py-2.5 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 text-[#00E5FF] hover:bg-[#00E5FF]/20 text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    Resume Workout
                  </Link>
                ) : (
                  <button
                    onClick={() => startWorkout("Push A (Hypertrophy)")}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00E676] text-[#0B0B0B] text-xs font-bold hover:opacity-90 active:scale-[0.98] transition flex items-center justify-center gap-2"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Start Push A Template
                  </button>
                )}
              </div>
            </div>

            {/* Upcoming Workout */}
            <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1">
                  Next Up
                </span>
                <h4 className="text-base font-bold text-white mt-4">{getUpcomingWorkout()}</h4>
                <p className="text-xs text-[#8E8E93] mt-2 font-medium">
                  Scheduled for tomorrow. Focus on high velocity pulls and back development.
                </p>
              </div>
              <div className="mt-6 flex gap-2">
                <button
                  onClick={() => startWorkout("Pull Day (Deadlift Focus)")}
                  className="flex-1 py-2.5 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.02)] text-xs font-semibold text-white transition"
                >
                  Start Now
                </button>
                <Link
                  href="/workout"
                  className="px-3 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.02)] flex items-center justify-center text-white transition"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* Right Single-Column widgets */}
        <div className="space-y-6">
          
          {/* Workout Calendar Widget */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider mb-4 flex items-center gap-1.5">
              <CalendarIcon className="w-4 h-4 text-[#00E5FF]" /> Workout Activity
            </h3>
            
            <div className="grid grid-cols-7 gap-2 text-center">
              {getCalendarDays().map((day, i) => (
                <div 
                  key={i} 
                  className={`flex flex-col items-center p-2 rounded-xl border transition ${
                    day.isToday 
                      ? "border-[#00E5FF]/40 bg-[#00E5FF]/5" 
                      : "border-transparent"
                  }`}
                >
                  <span className="text-[9px] text-[#8E8E93] font-medium mb-1.5">{day.name}</span>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold relative ${
                    day.hasWorkout 
                      ? "bg-gradient-to-tr from-[#00E5FF] to-[#00E676] text-[#0B0B0B] shadow-sm shadow-[#00E5FF]/20" 
                      : "bg-[rgba(255,255,255,0.02)] text-[#8E8E93]"
                  }`}>
                    {day.dayNum}
                    {day.hasWorkout && (
                      <span className="absolute -bottom-0.5 w-1.5 h-1.5 rounded-full bg-[#00E676] border border-[#0B0B0B]" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4.5">
              {workoutHistory.slice(0, 3).map((workout) => (
                <div key={workout.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#00E676]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-white truncate">{workout.name}</span>
                      <span className="text-[9px] text-[#8E8E93]">
                        {new Date(workout.date).toLocaleDateString([], { month: "short", day: "numeric" })}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#8E8E93] block mt-0.5">
                      {workout.exercises.length} exercises • {workout.totalVolume.toLocaleString()} kg volume
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements / Badges Widget */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider">
                Achievements
              </h3>
              <Link href="/profile" className="text-[10px] text-[#00E5FF] font-bold hover:underline">
                View all
              </Link>
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              {badges.filter(b => b.unlocked).slice(0, 4).map((badge) => (
                <div 
                  key={badge.id} 
                  title={`${badge.title}: ${badge.description}`}
                  className="aspect-square rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] flex flex-col items-center justify-center gap-1 hover:border-[#00E5FF]/30 transition group cursor-help"
                >
                  <span className="text-xl group-hover:scale-110 transition">{badge.icon}</span>
                  <span className="text-[8px] font-bold text-center text-[#8E8E93] px-1 truncate w-full">{badge.title}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </DashboardShell>
  );
}
