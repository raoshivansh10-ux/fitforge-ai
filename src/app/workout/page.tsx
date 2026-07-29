"use client";

import React, { useState } from "react";
import { useFitness } from "@/context/FitnessContext";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { RestTimer } from "@/components/RestTimer";
import { 
  Play, 
  Plus, 
  Trash2, 
  Check, 
  Clock, 
  Award, 
  Sparkles, 
  Compass, 
  ChevronRight, 
  History, 
  Calendar as CalendarIcon, 
  Flame,
  Camera,
  X,
  Search,
  Dumbbell
} from "lucide-react";
import confetti from "canvas-confetti";
import { AIPoseCounter } from "@/components/AIPoseCounter";

const PRESETS = [
  { id: "p1", name: "Push A (Hypertrophy)", desc: "Focuses on Chest, Shoulders, and Triceps hypertrophy.", count: 3, volume: "5,120 kg" },
  { id: "p2", name: "Leg Day (Squat Focus)", desc: "Focuses on Quads, Hamstrings, and Calf development.", count: 2, volume: "7,420 kg" },
  { id: "p3", name: "Pull Day (Deadlift Focus)", desc: "Focuses on Back density, Deadlift strength, and Bicep curls.", count: 3, volume: "6,180 kg" },
];

export default function WorkoutPage() {
  const { 
    activeWorkout, 
    workoutHistory, 
    startWorkout, 
    updateActiveWorkoutSet, 
    addActiveWorkoutSet, 
    removeActiveWorkoutSet, 
    addActiveWorkoutExercise, 
    completeWorkout, 
    cancelWorkout,
    personalRecords
  } = useFitness();

  const [showRestModal, setShowRestModal] = useState(false);
  const [restSeconds, setRestSeconds] = useState(90);
  const [showExerciseSelector, setShowExerciseSelector] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Camera Rep counter overlay state
  const [showCameraCounter, setShowCameraCounter] = useState(false);
  const [selectedCameraExercise, setSelectedCameraExercise] = useState({ id: "", name: "" });

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#00E5FF", "#00E676", "#FFFFFF"]
    });
  };

  const handleFinishWorkout = () => {
    completeWorkout();
    triggerConfetti();
  };

  // Get previous set logs for exercise to display "Previous"
  const getPreviousLog = (exerciseId: string) => {
    // Look back in workout history for the same exercise
    for (const session of workoutHistory) {
      const match = session.exercises.find(e => e.exerciseId === exerciseId);
      if (match && match.sets.length > 0) {
        // Return string of first or heavy set
        const bestSet = match.sets[0];
        return `${bestSet.weight}kg × ${bestSet.reps}`;
      }
    }
    return "80kg × 8"; // fallback default
  };

  const handleStartRest = (secs: number) => {
    setRestSeconds(secs);
    setShowRestModal(true);
  };

  // List of exercises you can add to current workout
  const availableExercises = [
    { id: "bench-press", name: "Bench Press" },
    { id: "barbell-squat", name: "Barbell Squat" },
    { id: "deadlift", name: "Deadlift" },
    { id: "overhead-press", name: "Overhead Press" },
    { id: "bicep-curl", name: "Bicep Curl (Dumbbell)" },
    { id: "pullup", name: "Pullup" },
    { id: "incline-dumbbell-fly", name: "Incline Dumbbell Fly" },
    { id: "romanian-deadlift", name: "Romanian Deadlift" },
  ];

  const filteredExercises = availableExercises.filter(ex => 
    ex.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddExercise = (ex: { id: string, name: string }) => {
    addActiveWorkoutExercise(ex.id, ex.name);
    setShowExerciseSelector(false);
  };

  const openCameraCounter = (exerciseId: string, exerciseName: string) => {
    setSelectedCameraExercise({ id: exerciseId, name: exerciseName });
    setShowCameraCounter(true);
  };

  return (
    <DashboardShell>
      {!activeWorkout ? (
        // STATE 1: NO ACTIVE WORKOUT - SHOW TEMPLATES & HISTORY
        <div className="space-y-8 animate-in fade-in duration-300">
          <div>
            <h2 className="text-xl font-bold text-white">Workout Programs</h2>
            <p className="text-xs text-[#8E8E93] mt-1">Start a pre-configured template or a blank session.</p>
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRESETS.map((p) => (
              <div 
                key={p.id} 
                className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] hover:border-[#00E5FF]/20 flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#00E5FF] transition">{p.name}</h3>
                  <p className="text-[11px] text-[#8E8E93] mt-2 leading-relaxed font-medium">{p.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.04)] flex items-center justify-between">
                  <span className="text-[10px] text-[#8E8E93] font-semibold">
                    {p.count} exercises • {p.volume} volume
                  </span>
                  <button 
                    onClick={() => startWorkout(p.name)}
                    className="p-2 rounded-xl bg-[rgba(0,229,255,0.08)] hover:bg-[#00E5FF] hover:text-[#0B0B0B] text-[#00E5FF] transition flex items-center justify-center"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Start Custom Blank */}
          <div className="glass-panel p-5 rounded-2xl border border-dashed border-[rgba(255,255,255,0.15)] hover:border-[#00E5FF]/50 transition text-center flex flex-col items-center justify-center max-w-md mx-auto">
            <h3 className="text-sm font-bold text-white">Create Custom Session</h3>
            <p className="text-[11px] text-[#8E8E93] mt-1.5 max-w-xs font-medium">
              Start with an empty board and select exercises dynamically as you train.
            </p>
            <button
              onClick={() => startWorkout("Custom Gym Session")}
              className="mt-4 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-[#0B0B0B] text-xs font-bold transition flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" /> Start Empty Workout
            </button>
          </div>

          {/* Completed History List */}
          <div className="pt-4">
            <h3 className="text-sm font-bold text-[#8E8E93] uppercase tracking-wider mb-4 flex items-center gap-2">
              <History className="w-4 h-4 text-[#00E5FF]" /> Workout History
            </h3>
            
            <div className="space-y-4">
              {workoutHistory.map((session) => (
                <div 
                  key={session.id} 
                  className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.1)] transition"
                >
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-white">{session.name}</h4>
                      <div className="flex gap-3 text-[10px] text-[#8E8E93] font-medium mt-1">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#00E5FF]" /> {Math.round(session.duration / 60)} mins</span>
                        <span className="flex items-center gap-1"><CalendarIcon className="w-3 h-3 text-[#00E676]" /> {new Date(session.date).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-white bg-[rgba(255,255,255,0.03)] px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)]">
                      {session.totalVolume.toLocaleString()} kg Volume
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[rgba(255,255,255,0.03)]">
                    {session.exercises.map((ex, idx) => (
                      <span 
                        key={idx} 
                        className="text-[10px] font-semibold bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] px-2.5 py-1 rounded-md text-[#8E8E93]"
                      >
                        {ex.exerciseName} ({ex.sets.length} sets)
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // STATE 2: ACTIVE WORKOUT SESSION LOGGER SCREEN
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.06)] pb-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#00E5FF] tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" /> Active Gym Session
              </span>
              <h2 className="text-xl font-bold text-white mt-1">{activeWorkout.name}</h2>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setShowExerciseSelector(true)}
                className="h-10 px-4 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.03)] text-xs font-bold text-white transition flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Exercise
              </button>
              <button 
                onClick={cancelWorkout}
                className="h-10 px-4 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/15 text-xs font-bold text-red-400 transition"
              >
                Cancel Session
              </button>
              <button 
                onClick={handleFinishWorkout}
                className="h-10 px-5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00E676] hover:opacity-90 active:scale-[0.98] text-xs font-extrabold text-[#0B0B0B] transition shadow-md shadow-[#00E5FF]/10"
              >
                Finish Workout
              </button>
            </div>
          </div>

          {/* List of Exercises Cards */}
          <div className="space-y-6">
            {activeWorkout.exercises.map((ex, exIdx) => (
              <div 
                key={ex.id}
                className="glass-panel rounded-2xl border border-[rgba(255,255,255,0.07)] p-6 bg-gradient-to-tr from-black/30 via-[#101012] to-black/30 relative"
              >
                {/* Exercise Card Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <Dumbbell className="w-4.5 h-4.5 text-[#00E5FF]" />
                    <h3 className="text-sm font-bold text-white">{ex.exerciseName}</h3>
                  </div>

                  <div className="flex gap-2">
                    {/* AI Camera Rep counter activator */}
                    <button
                      onClick={() => openCameraCounter(ex.exerciseId, ex.exerciseName)}
                      className="px-2.5 py-1.5 rounded-lg border border-[#00E5FF]/20 bg-[#00E5FF]/5 hover:bg-[#00E5FF]/15 text-[10px] font-bold text-[#00E5FF] transition flex items-center gap-1"
                    >
                      <Camera className="w-3.5 h-3.5" /> AI Camera Reps
                    </button>
                    <button
                      onClick={() => handleStartRest(90)}
                      className="p-1.5 rounded-lg border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.04)] text-[#8E8E93] hover:text-white transition"
                      title="Quick rest timer"
                    >
                      <Clock className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Sets Header Labels */}
                <div className="grid grid-cols-12 gap-3 text-[10px] font-bold uppercase tracking-wider text-[#8E8E93] mb-2 px-2">
                  <span className="col-span-1 text-center">Set</span>
                  <span className="col-span-3">Previous</span>
                  <span className="col-span-3 text-center">Weight (kg)</span>
                  <span className="col-span-3 text-center">Reps</span>
                  <span className="col-span-2 text-center">Done</span>
                </div>

                {/* Sets Input List */}
                <div className="space-y-2">
                  {ex.sets.map((set, setIdx) => (
                    <div 
                      key={set.id}
                      className={`grid grid-cols-12 gap-3 items-center p-2 rounded-xl transition ${
                        set.completed ? "bg-[#00E676]/5 border border-[#00E676]/15" : "bg-[rgba(255,255,255,0.01)] border border-transparent"
                      }`}
                    >
                      <span className="col-span-1 text-center text-xs font-bold text-white">{setIdx + 1}</span>
                      
                      {/* Previous Performance info */}
                      <span className="col-span-3 text-xs text-[#8E8E93] font-medium leading-none">
                        {getPreviousLog(ex.exerciseId)}
                      </span>

                      {/* Weight Input */}
                      <div className="col-span-3 flex items-center justify-center">
                        <input
                          type="number"
                          value={set.weight || ""}
                          onChange={(e) => updateActiveWorkoutSet(exIdx, setIdx, "weight", parseFloat(e.target.value))}
                          disabled={set.completed}
                          className="w-16 h-8 text-center text-xs font-bold rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] focus:border-[#00E5FF] focus:outline-none"
                        />
                      </div>

                      {/* Reps Input */}
                      <div className="col-span-3 flex items-center justify-center">
                        <input
                          type="number"
                          value={set.reps || ""}
                          onChange={(e) => updateActiveWorkoutSet(exIdx, setIdx, "reps", parseInt(e.target.value))}
                          disabled={set.completed}
                          className="w-12 h-8 text-center text-xs font-bold rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] focus:border-[#00E5FF] focus:outline-none"
                        />
                      </div>

                      {/* Check Complete Checkbox */}
                      <div className="col-span-2 flex items-center justify-center">
                        <button
                          onClick={() => {
                            const nextCompleted = !set.completed;
                            updateActiveWorkoutSet(exIdx, setIdx, "completed", nextCompleted);
                            if (nextCompleted) {
                              // Trigger automatic rest timer
                              handleStartRest(90);
                            }
                          }}
                          className={`w-6 h-6 rounded-lg border flex items-center justify-center transition ${
                            set.completed 
                              ? "bg-[#00E676] border-[#00E676] text-[#0B0B0B]" 
                              : "border-[rgba(255,255,255,0.15)] hover:border-[#00E5FF]/50 bg-transparent text-transparent"
                          }`}
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Exercise actions */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-[rgba(255,255,255,0.04)]">
                  <button
                    onClick={() => addActiveWorkoutSet(exIdx)}
                    className="py-1.5 px-3 rounded-lg border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.02)] text-[10px] font-bold text-white transition flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Set
                  </button>
                  {ex.sets.length > 1 && (
                    <button
                      onClick={() => removeActiveWorkoutSet(exIdx, ex.sets.length - 1)}
                      className="py-1.5 px-3 rounded-lg border border-red-500/10 hover:bg-red-500/5 text-[10px] font-semibold text-red-400 transition flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove Last Set
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Start empty / footer complete button */}
          <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex justify-end">
            <button
              onClick={handleFinishWorkout}
              className="py-3 px-8 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00E676] text-[#0B0B0B] font-extrabold text-sm hover:opacity-90 active:scale-[0.98] transition shadow-lg shadow-[#00E5FF]/10"
            >
              Complete Workout
            </button>
          </div>
        </div>
      )}

      {/* Rest Timer Modal Overlay */}
      {showRestModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="w-full max-w-sm">
            <RestTimer 
              initialSeconds={restSeconds} 
              onClose={() => setShowRestModal(false)}
              onComplete={() => {
                // optional alert or close
              }}
            />
          </div>
        </div>
      )}

      {/* AI Camera Rep Tracker Overlay */}
      {showCameraCounter && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-in fade-in duration-200">
          <div className="w-full max-w-xl">
            <AIPoseCounter
              exerciseId={selectedCameraExercise.id}
              exerciseName={selectedCameraExercise.name}
              onClose={() => setShowCameraCounter(false)}
              onRepCount={(count) => {
                // optionally update reps in active sets!
              }}
            />
          </div>
        </div>
      )}

      {/* Exercise Selector Drawer */}
      {showExerciseSelector && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="glass-panel w-full max-w-md border border-[rgba(255,255,255,0.1)] rounded-2xl overflow-hidden p-6 relative">
            <button
              onClick={() => setShowExerciseSelector(false)}
              className="absolute top-4 right-4 text-[#8E8E93] hover:text-white p-1 rounded-lg border border-[rgba(255,255,255,0.08)]"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-white mb-2">Select Exercise</h3>
            <p className="text-xs text-[#8E8E93] mb-4">Add a new exercise to your active training sheet.</p>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8E93]" />
              <input
                type="text"
                placeholder="Search exercise..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-xl text-xs font-semibold glass-input text-white"
              />
            </div>

            <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
              {filteredExercises.map((ex) => (
                <button
                  key={ex.id}
                  onClick={() => handleAddExercise(ex)}
                  className="w-full px-3.5 py-2.5 rounded-xl hover:bg-[rgba(255,255,255,0.02)] text-left text-xs font-bold text-white flex items-center justify-between border border-transparent hover:border-[rgba(255,255,255,0.05)] transition"
                >
                  {ex.name}
                  <ChevronRight className="w-3.5 h-3.5 text-[#8E8E93]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
