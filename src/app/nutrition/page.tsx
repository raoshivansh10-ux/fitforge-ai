"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useFitness } from "@/context/FitnessContext";
import { 
  Apple, 
  Flame, 
  GlassWater, 
  Plus, 
  Trash2, 
  Sparkles, 
  Utensils, 
  PlusCircle, 
  Droplet,
  Coffee,
  ChevronRight,
  TrendingUp,
  X
} from "lucide-react";

export default function NutritionPage() {
  const { 
    nutritionLogs, 
    foodHistory, 
    addWater, 
    addFoodItem, 
    profile 
  } = useFitness();

  const [showAddFood, setShowAddFood] = useState(false);
  const [foodName, setFoodName] = useState("");
  const [calories, setCalories] = useState(400);
  const [protein, setProtein] = useState(25);
  const [carbs, setCarbs] = useState(45);
  const [fat, setFat] = useState(12);

  // Targets
  const calGoal = 2800;
  const proteinGoal = 160;
  const carbsGoal = 320;
  const fatGoal = 80;
  const waterGoal = 3000; // ml

  // Get current today's log
  const todayStr = new Date().toISOString().split("T")[0];
  const todayLog = nutritionLogs.find(l => l.date === todayStr) || {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    water: 0
  };

  const calPercent = Math.min(100, Math.round((todayLog.calories / calGoal) * 100));
  const proteinPercent = Math.min(100, Math.round((todayLog.protein / proteinGoal) * 100));
  const carbsPercent = Math.min(100, Math.round((todayLog.carbs / carbsGoal) * 100));
  const fatPercent = Math.min(100, Math.round((todayLog.fat / fatGoal) * 100));
  const waterPercent = Math.min(100, Math.round((todayLog.water / waterGoal) * 100));

  const handleLogFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodName) return;
    addFoodItem(foodName, calories, protein, carbs, fat);
    setFoodName("");
    setShowAddFood(false);
  };

  const logQuickMeal = (name: string, cal: number, p: number, c: number, f: number) => {
    addFoodItem(name, cal, p, c, f);
  };

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
        
        {/* Left Double-Column: Overview & Meal History */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Daily Summary Ring/Bars */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">Macro Breakdown</h3>
                <p className="text-[11px] text-[#8E8E93] mt-1">Track your calorie budget and macro distributions.</p>
              </div>
              <Apple className="w-5 h-5 text-[#00E676]" />
            </div>

            {/* Grid of details */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {/* Calories */}
              <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl relative overflow-hidden">
                <span className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Calories</span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-xl font-bold text-white">{todayLog.calories}</span>
                  <span className="text-[10px] text-[#8E8E93]">/ {calGoal} kcal</span>
                </div>
                <div className="w-full h-1.5 bg-[rgba(255,255,255,0.04)] rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#00E5FF] to-[#00E676] rounded-full" style={{ width: `${calPercent}%` }} />
                </div>
              </div>

              {/* Protein */}
              <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl">
                <span className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide text-[#00E5FF]">Protein</span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-xl font-bold text-[#00E5FF]">{todayLog.protein}g</span>
                  <span className="text-[10px] text-[#8E8E93]">/ {proteinGoal}g</span>
                </div>
                <div className="w-full h-1.5 bg-[rgba(255,255,255,0.04)] rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-[#00E5FF] rounded-full" style={{ width: `${proteinPercent}%` }} />
                </div>
              </div>

              {/* Carbs */}
              <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl">
                <span className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide text-amber-500">Carbs</span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-xl font-bold text-amber-500">{todayLog.carbs}g</span>
                  <span className="text-[10px] text-[#8E8E93]">/ {carbsGoal}g</span>
                </div>
                <div className="w-full h-1.5 bg-[rgba(255,255,255,0.04)] rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${carbsPercent}%` }} />
                </div>
              </div>

              {/* Fat */}
              <div className="bg-[rgba(255,255,255,0.015)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl">
                <span className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide text-purple-400">Fat</span>
                <div className="flex items-baseline gap-1 mt-1.5">
                  <span className="text-xl font-bold text-purple-400">{todayLog.fat}g</span>
                  <span className="text-[10px] text-[#8E8E93]">/ {fatGoal}g</span>
                </div>
                <div className="w-full h-1.5 bg-[rgba(255,255,255,0.04)] rounded-full mt-3 overflow-hidden">
                  <div className="h-full bg-purple-400 rounded-full" style={{ width: `${fatPercent}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Add Meals Recommendations */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#00E5FF]" /> Smart Meal Quick-Add
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => logQuickMeal("3 Whole Eggs & Whole Wheat Toast", 450, 24, 30, 22)}
                className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl flex items-center justify-between hover:border-[#00E5FF]/20 hover:bg-[rgba(255,255,255,0.02)] transition cursor-pointer"
              >
                <div>
                  <span className="text-xs font-bold text-white block">Morning Egg Scramble</span>
                  <span className="text-[10px] text-[#8E8E93] mt-1.5 block">450 kcal • 24g Protein • 30g Carbs</span>
                </div>
                <PlusCircle className="w-4.5 h-4.5 text-[#8E8E93] hover:text-[#00E5FF]" />
              </div>

              <div 
                onClick={() => logQuickMeal("Greek Yogurt with Berries & Granola", 320, 20, 42, 6)}
                className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl flex items-center justify-between hover:border-[#00E5FF]/20 hover:bg-[rgba(255,255,255,0.02)] transition cursor-pointer"
              >
                <div>
                  <span className="text-xs font-bold text-white block">Yogurt Granola Bowl</span>
                  <span className="text-[10px] text-[#8E8E93] mt-1.5 block">320 kcal • 20g Protein • 42g Carbs</span>
                </div>
                <PlusCircle className="w-4.5 h-4.5 text-[#8E8E93] hover:text-[#00E5FF]" />
              </div>
            </div>
          </div>

          {/* Meals History List */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-[#00E5FF]" /> Logged Foods
              </h3>
              <button
                onClick={() => setShowAddFood(true)}
                className="px-3 py-1.5 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.05)] text-xs font-bold text-white transition flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Log Food
              </button>
            </div>

            <div className="space-y-4">
              {foodHistory.map((food) => (
                <div 
                  key={food.id} 
                  className="p-3.5 rounded-xl bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.05)] flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#00E5FF]/5 border border-[#00E5FF]/10 flex items-center justify-center">
                      <Coffee className="w-4 h-4 text-[#00E5FF]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">{food.name}</span>
                      <span className="text-[9px] text-[#8E8E93] mt-1 block">Logged at {food.time}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-xs font-bold text-white block">{food.calories} kcal</span>
                      <span className="text-[10px] text-[#8E8E93] block mt-0.5">
                        P: {food.protein}g • C: {food.carbs}g • F: {food.fat}g
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Single-Column: Interactive Water Tracker */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] flex flex-col items-center">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider mb-6 flex items-center gap-1.5 self-start">
              <Droplet className="w-4 h-4 text-[#00E5FF]" /> Hydration Log
            </h3>

            {/* Fluid Wave Visualizer container */}
            <div className="relative w-44 h-64 border-2 border-[rgba(255,255,255,0.15)] rounded-[40px] overflow-hidden bg-black/60 shadow-inner flex flex-col items-center justify-between py-6">
              
              {/* Scale Tick lines */}
              <div className="absolute right-4 top-1/4 w-3 h-0.5 bg-white/20" />
              <div className="absolute right-4 top-2/4 w-4 h-0.5 bg-white/30" />
              <div className="absolute right-4 top-3/4 w-3 h-0.5 bg-white/20" />

              {/* Water Fluid Wave Fill */}
              <div 
                className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#00E5FF]/80 to-[#00A2FF]/60 transition-all duration-[1.5s] ease-in-out" 
                style={{ height: `${waterPercent}%` }}
              >
                {/* Sine wave animated overlays */}
                <div className="absolute top-[-15px] inset-x-0 h-4 fill-[#00A2FF]/60">
                  <svg className="w-full h-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 C30,10 70,0 100,5 L100,10 L0,10 Z" className="fluid-wave" />
                  </svg>
                </div>
              </div>

              {/* Text overlays */}
              <div className="relative z-10 text-center flex flex-col items-center pt-6">
                <span className="text-3xl font-extrabold tracking-tight text-white tabular-nums">
                  {todayLog.water}
                </span>
                <span className="text-[10px] text-[#8E8E93] font-bold mt-1 uppercase tracking-wider">
                  / {waterGoal} ml
                </span>
              </div>
              
              <div className="relative z-10 text-[10px] font-bold text-white bg-black/50 px-3 py-1 rounded-full border border-white/10 backdrop-blur">
                {waterPercent}% Rehydrated
              </div>
            </div>

            {/* Increments buttons */}
            <div className="flex gap-2 w-full mt-6">
              <button
                onClick={() => addWater(250)}
                className="flex-1 py-2.5 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[#00E5FF]/5 hover:border-[#00E5FF]/20 text-xs font-bold text-white transition flex flex-col items-center gap-1"
              >
                <GlassWater className="w-4 h-4 text-[#00E5FF]" /> +250ml
              </button>
              <button
                onClick={() => addWater(500)}
                className="flex-1 py-2.5 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[#00E5FF]/5 hover:border-[#00E5FF]/20 text-xs font-bold text-white transition flex flex-col items-center gap-1"
              >
                <GlassWater className="w-5 h-5 text-[#00E5FF]" /> +500ml
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Log Food Dialog Modal */}
      {showAddFood && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="glass-panel w-full max-w-md border border-[rgba(255,255,255,0.1)] rounded-2xl overflow-hidden p-6 relative">
            <button
              onClick={() => setShowAddFood(false)}
              className="absolute top-4 right-4 text-[#8E8E93] hover:text-white p-1 rounded-lg border border-[rgba(255,255,255,0.08)]"
            >
              <X className="w-4 h-4" />
            </button>
            
            <h3 className="text-base font-bold text-white mb-2">Log Food Item</h3>
            <p className="text-xs text-[#8E8E93] mb-6">Record nutrient ratios for your daily ledger.</p>

            <form onSubmit={handleLogFood} className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Food Name</label>
                <input
                  type="text"
                  placeholder="e.g. Oatmeal, Eggs, Salmon"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Calories (kcal)</label>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setCalories(parseInt(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Protein (g)</label>
                  <input
                    type="number"
                    value={protein}
                    onChange={(e) => setProtein(parseInt(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Carbs (g)</label>
                  <input
                    type="number"
                    value={carbs}
                    onChange={(e) => setCarbs(parseInt(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Fat (g)</label>
                  <input
                    type="number"
                    value={fat}
                    onChange={(e) => setFat(parseInt(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00E676] text-[#0B0B0B] text-xs font-bold hover:opacity-90 active:scale-[0.98] transition mt-6"
              >
                Log Meal
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
