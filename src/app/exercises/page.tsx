"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ExerciseVisualizer } from "@/components/ExerciseVisualizer";
import { Search, ChevronRight, Info, AlertTriangle, Zap, Target, BookOpen, Layers } from "lucide-react";

interface ExerciseDetails {
  id: string;
  name: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  equipment: string;
  muscles: string[];
  instructions: string[];
  mistakes: string[];
  tips: string[];
}

const EXERCISE_DATA: ExerciseDetails[] = [
  {
    id: "bench-press",
    name: "Bench Press",
    category: "Chest",
    difficulty: "Intermediate",
    equipment: "Barbell, Flat Bench",
    muscles: ["Pectoralis Major", "Anterior Deltoid", "Triceps Brachii"],
    instructions: [
      "Lie flat on the bench, feet flat on the floor, grip the barbell slightly wider than shoulder-width.",
      "Unrack the bar and hold it directly over your chest with elbows locked.",
      "Inhale and lower the bar slowly until it touches your mid-chest.",
      "Exhale and drive the bar upward, pushing your feet into the floor, until elbows are locked."
    ],
    mistakes: [
      "Bouncing the bar off your chest.",
      "Flaring your elbows out to 90 degrees (which strains shoulders).",
      "Lifting your glutes off the bench."
    ],
    tips: [
      "Retract and squeeze your shoulder blades together to protect your shoulders.",
      "Drive your feet into the floor (leg drive) to create a solid platform."
    ]
  },
  {
    id: "barbell-squat",
    name: "Barbell Squat",
    category: "Legs",
    difficulty: "Intermediate",
    equipment: "Barbell, Squat Rack",
    muscles: ["Quadriceps", "Gluteus Maximus", "Hamstrings", "Erectors"],
    instructions: [
      "Rest the bar on your upper traps, grip the bar firmly, feet shoulder-width apart, toes flared slightly.",
      "Unrack the bar, take a step back, brace your core, and stand tall.",
      "Initiate the movement by hinging your hips back, then bend knees to descend.",
      "Lower until thighs are parallel or below parallel to the floor.",
      "Drive through the mid-foot to stand back up to the starting position."
    ],
    mistakes: [
      "Allowing knees to cave inward (valgus collapse).",
      "Heels lifting off the floor.",
      "Rounding the lower back at the bottom (butt wink)."
    ],
    tips: [
      "Drive your knees outward in the direction of your toes throughout the lift.",
      "Brace your core as if preparing to be punched to maintain spinal rigidity."
    ]
  },
  {
    id: "deadlift",
    name: "Deadlift",
    category: "Back",
    difficulty: "Advanced",
    equipment: "Barbell",
    muscles: ["Erectors", "Hamstrings", "Gluteus Maximus", "Latissimus Dorsi", "Trapezius"],
    instructions: [
      "Stand with feet hip-width apart, shins about an inch away from the bar.",
      "Hinge at the hips and bend knees to grip the bar with a shoulder-width grip.",
      "Flatten your back, engage your lats by pulling your shoulders back, and take the slack out of the bar.",
      "Drive through your legs to pull the bar straight up close to your shins.",
      "Lock out hips and knees at the top, standing completely tall."
    ],
    mistakes: [
      "Rounding the spine under load.",
      "Keeping the barbell too far away from the body.",
      "Jerking the bar off the floor instead of creating progressive tension."
    ],
    tips: [
      "Think of the deadlift as pushing the floor away rather than pulling the bar up.",
      "Keep your arms completely straight; they act as ropes holding the weight."
    ]
  },
  {
    id: "overhead-press",
    name: "Overhead Press",
    category: "Shoulders",
    difficulty: "Intermediate",
    equipment: "Barbell",
    muscles: ["Anterior Deltoid", "Triceps Brachii", "Trapezius", "Core"],
    instructions: [
      "Set the bar in a rack at chest height. Grip the bar just outside shoulders.",
      "Unrack the bar resting on your front deltoids. Set feet shoulder-width apart.",
      "Brace core, squeeze glutes, and press the bar straight up overhead.",
      "Tilt your head back slightly as the bar passes your face, then push head forward (window frame) at lockout."
    ],
    mistakes: [
      "Excessive arching of the lower back (lack of core brace).",
      "Not locking out elbows at the top.",
      "Pushing the bar forward instead of vertically."
    ],
    tips: [
      "Squeeze your glutes and quads as hard as possible to create a rigid base.",
      "Keep wrists stacked directly over elbows."
    ]
  },
  {
    id: "bicep-curl",
    name: "Bicep Curl (Dumbbell)",
    category: "Arms",
    difficulty: "Beginner",
    equipment: "Dumbbells",
    muscles: ["Biceps Brachii", "Brachialis", "Brachioradialis"],
    instructions: [
      "Hold a dumbbell in each hand, standing tall, palms facing forward.",
      "Keep elbows close to your torso. Flex at the elbows to lift the weights.",
      "Contract biceps hard at the peak, then lower dumbbells slowly under control.",
      "Avoid using momentum or swinging your body."
    ],
    mistakes: [
      "Swinging elbows forward (incorporating anterior deltoids).",
      "Using torso momentum to cheat.",
      "Dropping the weight rapidly without eccentric control."
    ],
    tips: [
      "Keep your elbows locked in place at your sides.",
      "Squeeze your triceps at the very bottom to ensure full biceps stretch."
    ]
  },
  {
    id: "pullup",
    name: "Pullup",
    category: "Back",
    difficulty: "Intermediate",
    equipment: "Pullup Bar",
    muscles: ["Latissimus Dorsi", "Teres Major", "Rhomboids", "Biceps Brachii"],
    instructions: [
      "Grip the bar with an overhand grip, slightly wider than shoulder-width.",
      "Hang with arms fully extended. Draw shoulder blades down and back.",
      "Pull your chest up toward the bar, driving your elbows down toward your ribs.",
      "Lower yourself slowly under complete control until arms are fully straight."
    ],
    mistakes: [
      "Using leg kicking (kipping) to generate upward momentum.",
      "Not completing full range of motion (skipping dead-hang or chest-to-bar).",
      "Shrugging shoulders upward (not engaging lats)."
    ],
    tips: [
      "Imagine driving your elbows down into your back pockets.",
      "Keep your core tight and cross your legs slightly behind you."
    ]
  }
];

const CATEGORIES = ["All", "Chest", "Back", "Legs", "Shoulders", "Arms"];

export default function ExercisesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExercise, setSelectedExercise] = useState<ExerciseDetails>(EXERCISE_DATA[0]);

  const filteredExercises = EXERCISE_DATA.filter((ex) => {
    const matchesCategory = selectedCategory === "All" || ex.category === selectedCategory;
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ex.muscles.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-300">
        
        {/* Left Column: Search and Exercise List Grid */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Exercise Directory</h2>
              <p className="text-xs text-[#8E8E93] mt-1">Discover exercises with dynamic skeleton visualizers.</p>
            </div>
            
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8E93]" />
              <input
                type="text"
                placeholder="Search exercise or muscle..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-xl text-xs font-semibold glass-input text-white"
              />
            </div>
          </div>

          {/* Categories Tab Pill */}
          <div className="flex flex-wrap gap-1.5 bg-[rgba(255,255,255,0.02)] p-1 rounded-xl border border-[rgba(255,255,255,0.06)] self-start max-w-max">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[10px] font-bold px-3.5 py-2 rounded-lg transition ${
                  selectedCategory === cat 
                    ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF] border border-[#00E5FF]/20" 
                    : "text-[#8E8E93] border border-transparent hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Exercises List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredExercises.map((ex) => (
              <div
                key={ex.id}
                onClick={() => setSelectedExercise(ex)}
                className={`glass-panel p-4.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between hover:border-[#00E5FF]/20 ${
                  selectedExercise.id === ex.id 
                    ? "border-[#00E5FF]/30 bg-gradient-to-tr from-[#161618] via-[#111113] to-[#161618]" 
                    : "border-[rgba(255,255,255,0.06)] bg-black/20"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white">{ex.name}</h3>
                    <span className="text-[10px] text-[#8E8E93] mt-1 block font-medium">Target: {ex.muscles[0]}</span>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${
                    ex.difficulty === "Beginner" 
                      ? "text-[#00E676] bg-[#00E676]/10 border border-[#00E676]/20"
                      : ex.difficulty === "Intermediate"
                      ? "text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/20"
                      : "text-purple-400 bg-purple-400/10 border border-purple-400/20"
                  }`}>
                    {ex.difficulty}
                  </span>
                </div>
                <div className="mt-6 flex items-center justify-between text-[10px] text-[#8E8E93] font-semibold border-t border-[rgba(255,255,255,0.03)] pt-3">
                  <span>Equip: {ex.equipment}</span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${
                    selectedExercise.id === ex.id ? "translate-x-1 text-[#00E5FF]" : ""
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Exercise Detail Panel */}
        <div className="lg:col-span-5">
          <div className="glass-panel border border-[rgba(255,255,255,0.07)] rounded-2xl p-6 bg-gradient-to-br from-black/40 to-black/20 sticky top-28 space-y-6">
            
            {/* Skeletal Visualizer */}
            <ExerciseVisualizer 
              exerciseId={selectedExercise.id} 
              exerciseName={selectedExercise.name} 
            />

            <div>
              <h3 className="text-base font-bold text-white">{selectedExercise.name}</h3>
              <div className="flex gap-2 mt-2">
                <span className="text-[10px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] px-2.5 py-1 rounded text-[#8E8E93] font-semibold">
                  {selectedExercise.category}
                </span>
                <span className="text-[10px] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] px-2.5 py-1 rounded text-[#8E8E93] font-semibold">
                  {selectedExercise.equipment}
                </span>
              </div>
            </div>

            {/* Target Muscles */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#00E5FF]" /> Target Muscles
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedExercise.muscles.map((muscle, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] font-semibold bg-[#00E5FF]/5 border border-[#00E5FF]/10 text-[#00E5FF] px-2.5 py-1 rounded-md"
                  >
                    {muscle}
                  </span>
                ))}
              </div>
            </div>

            {/* Step by step instructions */}
            <div className="space-y-2.5">
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#00E676]" /> Instructions
              </span>
              <ol className="space-y-2 list-decimal list-inside text-xs text-[#8E8E93] leading-relaxed pl-1 font-medium">
                {selectedExercise.instructions.map((step, idx) => (
                  <li key={idx} className="items-start gap-1">{step}</li>
                ))}
              </ol>
            </div>

            {/* Common Mistakes */}
            <div className="space-y-2.5 border-t border-[rgba(255,255,255,0.04)] pt-5">
              <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" /> Common Mistakes
              </span>
              <ul className="space-y-1.5 list-disc list-inside text-xs text-[#8E8E93] leading-relaxed pl-1 font-medium">
                {selectedExercise.mistakes.map((mistake, idx) => (
                  <li key={idx} className="text-red-400/80">{mistake}</li>
                ))}
              </ul>
            </div>

            {/* AI Coach Tips */}
            <div className="space-y-2 bg-[#00E676]/5 border border-[#00E676]/15 rounded-xl p-4">
              <span className="text-[10px] uppercase font-bold text-[#00E676] tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#00E676] fill-[#00E676]" /> Coach Pro-Tips
              </span>
              <ul className="space-y-1 text-xs text-[#00E676] leading-relaxed font-semibold">
                {selectedExercise.tips.map((tip, idx) => (
                  <li key={idx}>• {tip}</li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
