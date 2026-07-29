"use client";

import React, { useState, useEffect } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { StrengthProgressChart, VolumeProgressChart, BodyWeightChart } from "@/components/AnalyticsCharts";
import { useFitness } from "@/context/FitnessContext";
import { 
  TrendingUp, 
  Flame, 
  Dumbbell, 
  Activity, 
  Target, 
  Sparkles,
  Award,
  Clock,
  Compass
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function AnalyticsPage() {
  const { workoutHistory, personalRecords } = useFitness();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Muscle volume splits (mock static data representing chest/back/legs ratio)
  const muscleGroups = [
    { name: "Chest", value: 35, color: "#00E5FF" },
    { name: "Back", value: 25, color: "#A855F7" },
    { name: "Legs", value: 20, color: "#00E676" },
    { name: "Shoulders", value: 12, color: "#F59E0B" },
    { name: "Arms", value: 8, color: "#EC4899" },
  ];

  // Calories burned over past 5 sessions (mock)
  const caloriesBurnedData = [
    { name: "Session 1", Calories: 450 },
    { name: "Session 2", Calories: 520 },
    { name: "Session 3", Calories: 480 },
    { name: "Session 4", Calories: 610 },
    { name: "Session 5", Calories: 550 },
  ];

  return (
    <DashboardShell>
      <div className="space-y-8 animate-in fade-in duration-300">
        
        {/* Page title */}
        <div>
          <h2 className="text-xl font-bold text-white">Performance Analytics</h2>
          <p className="text-xs text-[#8E8E93] mt-1">Deep analysis of strength vectors, volume distribution, and calories.</p>
        </div>

        {/* Dashboard grid metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Active 1RM Estimation */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider">Top 1RM (Bench Press)</span>
            <span className="text-2xl font-extrabold text-white tracking-tight mt-1.5 block">
              {personalRecords.find(p => p.exerciseId === "bench-press")?.oneRepMax || 104} <span className="text-xs font-semibold text-[#8E8E93]">kg</span>
            </span>
            <span className="text-[10px] text-[#00E676] font-bold mt-1.5 block flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +2.5kg Overload recommended today
            </span>
          </div>

          {/* Average Workout Duration */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider">Avg Session Time</span>
            <span className="text-2xl font-extrabold text-[#00E5FF] tracking-tight mt-1.5 block flex items-center gap-1.5">
              <Clock className="w-6 h-6 text-[#00E5FF]" /> 58 <span className="text-xs font-semibold text-[#8E8E93]">Minutes</span>
            </span>
            <span className="text-[10px] text-[#8E8E93] font-medium mt-1.5 block">Based on last 5 logged sessions</span>
          </div>

          {/* Average Calories Burned */}
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider">Avg Calories Burned</span>
            <span className="text-2xl font-extrabold text-[#00E676] tracking-tight mt-1.5 block flex items-center gap-1.5">
              <Flame className="w-6 h-6 text-[#00E676]" /> 522 <span className="text-xs font-semibold text-[#8E8E93]">kcal</span>
            </span>
            <span className="text-[10px] text-[#8E8E93] font-medium mt-1.5 block">Estimated from session intensity</span>
          </div>
        </div>

        {/* Charts Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Strength area curve */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-sm font-bold text-white mb-4">Estimated One Rep Max (1RM)</h3>
            <StrengthProgressChart />
          </div>

          {/* Volume bars */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-sm font-bold text-white mb-4">Training Volume History</h3>
            <VolumeProgressChart />
          </div>

          {/* Body weight curve */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-sm font-bold text-white mb-4">Bodyweight Tracker</h3>
            <BodyWeightChart />
          </div>

          {/* Calories Burned Area Chart */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-sm font-bold text-white mb-4">Calories Burned Per Workout</h3>
            {mounted ? (
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={caloriesBurnedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCals" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00E676" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#00E676" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.02)" />
                    <XAxis dataKey="name" stroke="#8E8E93" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#8E8E93" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="Calories" stroke="#00E676" strokeWidth={2} fillOpacity={1} fill="url(#colorCals)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="w-full h-64 shimmer rounded-2xl" />
            )}
          </div>
        </div>

        {/* Muscle group splits */}
        <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
          <h3 className="text-sm font-bold text-white mb-6">Muscle Volume Split</h3>
          
          <div className="space-y-4">
            {muscleGroups.map((group, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <div className="flex justify-between items-baseline text-xs">
                  <span className="font-bold text-white">{group.name}</span>
                  <span className="text-[#8E8E93] font-semibold">{group.value}% of total sets</span>
                </div>
                <div className="w-full h-2.5 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${group.value}%`, backgroundColor: group.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardShell>
  );
}
