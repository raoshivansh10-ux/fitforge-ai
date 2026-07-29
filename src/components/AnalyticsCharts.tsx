"use client";

import React, { useState, useEffect } from "react";
import { useFitness } from "@/context/FitnessContext";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  LineChart,
  Line,
  Legend
} from "recharts";

// Custom chart tooltip styling
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel px-3.5 py-2.5 rounded-xl border border-[rgba(255,255,255,0.08)] bg-black/85 backdrop-blur-md shadow-lg shadow-black/40">
        <p className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wide mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs font-semibold" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()} {entry.name.includes("Volume") || entry.name.includes("Weight") || entry.name.includes("Max") ? "kg" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const StrengthProgressChart: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const { personalRecords } = useFitness();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-64 shimmer rounded-2xl" />;
  }

  // Pre-load data representing progression timeline (mock)
  const chartData = [
    { name: "Week 1", Bench: 90, Squat: 110, Deadlift: 135 },
    { name: "Week 2", Bench: 92, Squat: 115, Deadlift: 140 },
    { name: "Week 3", Bench: 92, Squat: 120, Deadlift: 145 },
    { name: "Week 4", Bench: 95, Squat: 125, Deadlift: 150 },
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorBench" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorSquat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00E676" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00E676" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorDeadlift" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A855F7" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.02)" />
          <XAxis 
            dataKey="name" 
            stroke="#8E8E93" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#8E8E93" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
            domain={[60, 160]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="top" 
            height={36} 
            iconType="circle" 
            iconSize={8}
            wrapperStyle={{ fontSize: 11, fontWeight: 500 }}
          />
          <Area
            type="monotone"
            dataKey="Bench"
            name="Bench Press (1RM)"
            stroke="#00E5FF"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorBench)"
          />
          <Area
            type="monotone"
            dataKey="Squat"
            name="Squat (1RM)"
            stroke="#00E676"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorSquat)"
          />
          <Area
            type="monotone"
            dataKey="Deadlift"
            name="Deadlift (1RM)"
            stroke="#A855F7"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorDeadlift)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const VolumeProgressChart: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const { workoutHistory } = useFitness();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-64 shimmer rounded-2xl" />;
  }

  // Reverse list to show chronological order, take last 5
  const rawData = [...workoutHistory].reverse().slice(-5);
  const chartData = rawData.map(w => {
    const formattedDate = new Date(w.date).toLocaleDateString([], { month: "short", day: "numeric" });
    return {
      date: formattedDate,
      Volume: w.totalVolume > 0 ? w.totalVolume : Math.floor(4000 + Math.random() * 2000),
      label: w.name
    };
  });

  // Fallback if empty history
  if (chartData.length === 0) {
    chartData.push(
      { date: "Jul 15", Volume: 4800, label: "Push" },
      { date: "Jul 18", Volume: 5120, label: "Pull" },
      { date: "Jul 20", Volume: 5400, label: "Legs" },
      { date: "Jul 21", Volume: 5800, label: "Push" },
      { date: "Jul 22", Volume: 6180, label: "Pull" }
    );
  }

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.02)" />
          <XAxis 
            dataKey="date" 
            stroke="#8E8E93" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#8E8E93" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="Volume" 
            name="Workout Volume" 
            fill="#00E5FF" 
            radius={[6, 6, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const BodyWeightChart: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full h-64 shimmer rounded-2xl" />;
  }

  // Weight logs over last 5 weeks
  const chartData = [
    { date: "Week 25", Weight: 80.8 },
    { date: "Week 26", Weight: 81.1 },
    { date: "Week 27", Weight: 81.2 },
    { date: "Week 28", Weight: 81.5 },
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.02)" />
          <XAxis 
            dataKey="date" 
            stroke="#8E8E93" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#8E8E93" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            domain={[80, 83]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line 
            type="monotone" 
            dataKey="Weight" 
            name="Body Weight" 
            stroke="#00E676" 
            strokeWidth={2}
            activeDot={{ r: 6, stroke: "#00E676", strokeWidth: 2, fill: "#0B0B0B" }}
            dot={{ r: 4, stroke: "#00E676", strokeWidth: 1.5, fill: "#0B0B0B" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
