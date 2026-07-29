"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useFitness } from "@/context/FitnessContext";
import { 
  User, 
  Settings as SettingsIcon, 
  Flame, 
  Award, 
  Sliders, 
  Check, 
  Shield, 
  Mail, 
  Grid, 
  HelpCircle,
  TrendingUp,
  Save
} from "lucide-react";

export default function ProfilePage() {
  const { profile, badges, updateProfile } = useFitness();
  
  // Local form states
  const [name, setName] = useState(profile.name);
  const [height, setHeight] = useState(profile.height);
  const [currentWeight, setCurrentWeight] = useState(profile.currentWeight);
  const [goalWeight, setGoalWeight] = useState(profile.goalWeight);
  const [workoutGoal, setWorkoutGoal] = useState(profile.workoutGoal);
  const [experienceLevel, setExperienceLevel] = useState(profile.experienceLevel);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      height,
      currentWeight,
      goalWeight,
      workoutGoal,
      experienceLevel
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const level = Math.floor(profile.xp / 1000) + 1;

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
        
        {/* Left Column: Profile Card & Settings form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Profile overview header */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] relative overflow-hidden flex flex-col sm:flex-row items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#00E676] p-[2px]">
              <div className="w-full h-full rounded-full bg-[#121214] flex items-center justify-center text-3xl font-bold text-white">
                AF
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-white">{profile.name}</h3>
              <span className="text-xs text-[#8E8E93] block mt-0.5">{profile.email}</span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 mt-3">
                <span className="text-[10px] font-bold text-[#FF5722] bg-[#FF5722]/5 border border-[#FF5722]/15 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#FF5722] fill-[#FF5722]" /> {profile.streak} Days Streak
                </span>
                <span className="text-[10px] font-bold text-[#00E5FF] bg-[#00E5FF]/5 border border-[#00E5FF]/15 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#00E5FF]" /> Level {level} Athlete
                </span>
              </div>
            </div>
          </div>

          {/* Edit Profile Settings Form */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)]">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider mb-6 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-[#00E5FF]" /> Edit Athlete Bio
            </h3>

            {saveSuccess && (
              <div className="bg-[#00E676]/10 border border-[#00E676]/20 text-[#00E676] text-xs font-semibold px-4 py-2.5 rounded-xl mb-4 flex items-center gap-2">
                <Check className="w-4 h-4 stroke-[3]" /> Profile bio synced successfully.
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Display Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                    required
                  />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Goal Category</label>
                  <select
                    value={workoutGoal}
                    onChange={(e) => setWorkoutGoal(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white bg-[#121214] border border-[rgba(255,255,255,0.08)]"
                  >
                    <option value="Build Muscle">Build Muscle</option>
                    <option value="Lose Weight">Lose Weight</option>
                    <option value="Increase Strength">Increase Strength</option>
                    <option value="Cardio Endurance">Cardio Endurance</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(parseFloat(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Current Weight (kg)</label>
                  <input
                    type="number"
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(parseFloat(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Target Weight (kg)</label>
                  <input
                    type="number"
                    value={goalWeight}
                    onChange={(e) => setGoalWeight(parseFloat(e.target.value))}
                    className="w-full h-10 px-3.5 rounded-xl text-xs font-semibold glass-input text-white"
                  />
                </div>
              </div>

              {/* Experience selection */}
              <div className="flex flex-col gap-2">
                <label className="text-[9px] uppercase font-bold text-[#8E8E93] tracking-wide">Training Experience Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setExperienceLevel(lvl)}
                      className={`h-10 text-xs font-bold rounded-xl border transition ${
                        experienceLevel === lvl 
                          ? "bg-[rgba(0,229,255,0.08)] border-[#00E5FF] text-[#00E5FF]" 
                          : "border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.02)] text-[#8E8E93]"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(255,255,255,0.04)] flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#00E676] text-[#0B0B0B] text-xs font-extrabold flex items-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition shadow-md shadow-[#00E5FF]/10"
                >
                  <Save className="w-4 h-4 text-[#0B0B0B]" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Achievements showcase */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] bg-gradient-to-br from-black/40 to-transparent">
            <h3 className="text-xs uppercase font-bold text-[#8E8E93] tracking-wider mb-6 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#00E5FF]" /> Achievements Vault
            </h3>

            <div className="space-y-4">
              {badges.map((badge) => (
                <div 
                  key={badge.id}
                  className={`p-3.5 rounded-xl border flex items-center gap-3.5 transition ${
                    badge.unlocked 
                      ? "bg-[rgba(255,255,255,0.01)] border-[rgba(255,255,255,0.05)]" 
                      : "bg-black/40 border-[rgba(255,255,255,0.03)] opacity-40 select-none"
                  }`}
                >
                  <span className="text-3xl shrink-0">{badge.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-white truncate">{badge.title}</span>
                      {badge.unlocked && badge.date && (
                        <span className="text-[9px] text-[#00E676] font-bold">Unlocked {badge.date}</span>
                      )}
                    </div>
                    <span className="text-[10px] text-[#8E8E93] block mt-1 leading-normal font-medium">
                      {badge.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </DashboardShell>
  );
}
