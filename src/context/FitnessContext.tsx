"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types matching Prisma models
export interface UserProfile {
  name: string;
  email: string;
  height: number; // cm
  currentWeight: number; // kg
  goalWeight: number; // kg
  workoutGoal: string;
  experienceLevel: string;
  streak: number;
  xp: number;
}

export interface ExerciseSet {
  id: string;
  weight: number;
  reps: number;
  completed: boolean;
  isPR: boolean;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exerciseName: string;
  sets: ExerciseSet[];
}

export interface WorkoutSession {
  id: string;
  name: string;
  date: string;
  duration: number; // in seconds
  totalVolume: number; // in kg
  exercises: WorkoutExercise[];
  notes?: string;
}

export interface NutritionLog {
  date: string; // YYYY-MM-DD
  calories: number;
  protein: number; // g
  carbs: number; // g
  fat: number; // g
  water: number; // ml
}

export interface FoodItem {
  id: string;
  time: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface PersonalRecord {
  id: string;
  exerciseId: string;
  exerciseName: string;
  weight: number;
  reps: number;
  oneRepMax: number;
  date: string;
}

export interface ChatMessage {
  id: string;
  sender: "coach" | "user";
  text: string;
  timestamp: string;
}

interface FitnessContextType {
  profile: UserProfile;
  workoutHistory: WorkoutSession[];
  activeWorkout: WorkoutSession | null;
  nutritionLogs: NutritionLog[];
  foodHistory: FoodItem[];
  personalRecords: PersonalRecord[];
  chatHistory: ChatMessage[];
  badges: Array<{ id: string; title: string; description: string; unlocked: boolean; icon: string; date?: string }>;
  startWorkout: (name: string) => void;
  updateActiveWorkoutSet: (exerciseIndex: number, setIndex: number, field: keyof ExerciseSet, value: any) => void;
  addActiveWorkoutSet: (exerciseIndex: number) => void;
  removeActiveWorkoutSet: (exerciseIndex: number, setIndex: number) => void;
  addActiveWorkoutExercise: (exerciseId: string, exerciseName: string) => void;
  completeWorkout: () => void;
  cancelWorkout: () => void;
  updateNutrition: (calories: number, protein: number, carbs: number, fat: number) => void;
  addWater: (ml: number) => void;
  addFoodItem: (name: string, calories: number, protein: number, carbs: number, fat: number) => void;
  sendCoachMessage: (text: string) => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

// Initial state helpers (with gorgeous, rich mock data)
const initialProfile: UserProfile = {
  name: "Alex Forge",
  email: "alex@fitforge.ai",
  height: 182,
  currentWeight: 81.5,
  goalWeight: 85.0,
  workoutGoal: "Build Muscle",
  experienceLevel: "Intermediate",
  streak: 5,
  xp: 1420,
};

const initialBadges = [
  { id: "b1", title: "First Forge", description: "Log your first workout session", unlocked: true, icon: "🔥", date: "2026-07-15" },
  { id: "b2", title: "Iron Dev", description: "Complete a workout with total volume > 5,000 kg", unlocked: true, icon: "🏋️‍♂️", date: "2026-07-18" },
  { id: "b3", title: "Streak Master", description: "Keep a 5-day workout or tracking streak", unlocked: true, icon: "⚡", date: "2026-07-22" },
  { id: "b4", title: "Water God", description: "Drink over 3.5 liters of water in one day", unlocked: false, icon: "💧" },
  { id: "b5", title: "PR Smasher", description: "Break any Personal Record", unlocked: true, icon: "🏆", date: "2026-07-20" },
  { id: "b6", title: "Consistency is Key", description: "Log 10 workouts within a single month", unlocked: false, icon: "📅" },
];

const initialPRs: PersonalRecord[] = [
  { id: "pr1", exerciseId: "bench-press", exerciseName: "Bench Press", weight: 95, reps: 3, oneRepMax: 104, date: "2026-07-20" },
  { id: "pr2", exerciseId: "barbell-squat", exerciseName: "Barbell Squat", weight: 125, reps: 5, oneRepMax: 145, date: "2026-07-18" },
  { id: "pr3", exerciseId: "deadlift", exerciseName: "Deadlift", weight: 150, reps: 4, oneRepMax: 170, date: "2026-07-21" },
  { id: "pr4", exerciseId: "overhead-press", exerciseName: "Overhead Press", weight: 60, reps: 5, oneRepMax: 70, date: "2026-07-16" },
];

const initialWorkoutHistory: WorkoutSession[] = [
  {
    id: "w1",
    name: "Push A (Hypertrophy)",
    date: "2026-07-16T18:30:00.000Z",
    duration: 3240, // 54 mins
    totalVolume: 5120,
    notes: "Felt strong today. Pushed final bench set to failure.",
    exercises: [
      {
        id: "we1",
        exerciseId: "bench-press",
        exerciseName: "Bench Press",
        sets: [
          { id: "s1", weight: 80, reps: 10, completed: true, isPR: false },
          { id: "s2", weight: 80, reps: 8, completed: true, isPR: false },
          { id: "s3", weight: 85, reps: 6, completed: true, isPR: false },
        ]
      },
      {
        id: "we2",
        exerciseId: "overhead-press",
        exerciseName: "Overhead Press",
        sets: [
          { id: "s4", weight: 50, reps: 10, completed: true, isPR: false },
          { id: "s5", weight: 55, reps: 8, completed: true, isPR: false },
          { id: "s6", weight: 60, reps: 5, completed: true, isPR: true },
        ]
      },
      {
        id: "we3",
        exerciseId: "incline-dumbbell-fly",
        exerciseName: "Incline Dumbbell Fly",
        sets: [
          { id: "s7", weight: 18, reps: 12, completed: true, isPR: false },
          { id: "s8", weight: 18, reps: 12, completed: true, isPR: false },
        ]
      }
    ]
  },
  {
    id: "w2",
    name: "Leg Day (Squat Focus)",
    date: "2026-07-18T19:00:00.000Z",
    duration: 3840, // 64 mins
    totalVolume: 7420,
    notes: "Squats felt exceptionally deep. Knees feeling fine.",
    exercises: [
      {
        id: "we4",
        exerciseId: "barbell-squat",
        exerciseName: "Barbell Squat",
        sets: [
          { id: "s9", weight: 100, reps: 8, completed: true, isPR: false },
          { id: "s10", weight: 110, reps: 8, completed: true, isPR: false },
          { id: "s11", weight: 125, reps: 5, completed: true, isPR: true },
        ]
      },
      {
        id: "we5",
        exerciseId: "romanian-deadlift",
        exerciseName: "Romanian Deadlift",
        sets: [
          { id: "s12", weight: 80, reps: 10, completed: true, isPR: false },
          { id: "s13", weight: 90, reps: 10, completed: true, isPR: false },
          { id: "s14", weight: 90, reps: 8, completed: true, isPR: false },
        ]
      }
    ]
  },
  {
    id: "w3",
    name: "Pull Day (Deadlift Focus)",
    date: "2026-07-21T18:15:00.000Z",
    duration: 3420, // 57 mins
    totalVolume: 6180,
    notes: "Deadlifts felt heavy but form was clean.",
    exercises: [
      {
        id: "we6",
        exerciseId: "deadlift",
        exerciseName: "Deadlift",
        sets: [
          { id: "s15", weight: 120, reps: 8, completed: true, isPR: false },
          { id: "s16", weight: 140, reps: 6, completed: true, isPR: false },
          { id: "s17", weight: 150, reps: 4, completed: true, isPR: true },
        ]
      },
      {
        id: "we7",
        exerciseId: "pullup",
        exerciseName: "Pullup",
        sets: [
          { id: "s18", weight: 0, reps: 12, completed: true, isPR: false },
          { id: "s19", weight: 0, reps: 10, completed: true, isPR: false },
          { id: "s20", weight: 0, reps: 8, completed: true, isPR: false },
        ]
      },
      {
        id: "we8",
        exerciseId: "bicep-curl",
        exerciseName: "Bicep Curl (Dumbbell)",
        sets: [
          { id: "s21", weight: 16, reps: 12, completed: true, isPR: false },
          { id: "s22", weight: 16, reps: 10, completed: true, isPR: false },
        ]
      }
    ]
  }
];

const initialNutritionLogs: NutritionLog[] = [
  { date: "2026-07-18", calories: 2750, protein: 162, carbs: 290, fat: 82, water: 2800 },
  { date: "2026-07-19", calories: 2540, protein: 145, carbs: 270, fat: 78, water: 2200 },
  { date: "2026-07-20", calories: 2900, protein: 175, carbs: 320, fat: 88, water: 3100 },
  { date: "2026-07-21", calories: 2820, protein: 168, carbs: 300, fat: 85, water: 2700 },
  { date: "2026-07-22", calories: 2150, protein: 130, carbs: 210, fat: 65, water: 1500 }, // today in-progress
];

const initialFoodHistory: FoodItem[] = [
  { id: "f1", time: "08:15 AM", name: "Oatmeal with Whey Protein & Banana", calories: 580, protein: 42, carbs: 78, fat: 12 },
  { id: "f2", time: "01:00 PM", name: "Grilled Chicken Breast with Brown Rice & Broccoli", calories: 650, protein: 55, carbs: 65, fat: 15 },
  { id: "f3", time: "04:30 PM", name: "Post-workout Protein Shake & Almonds", calories: 340, protein: 30, carbs: 12, fat: 16 },
  { id: "f4", time: "08:00 PM", name: "Salmon Fillet with Sweet Potato", calories: 580, protein: 41, carbs: 55, fat: 22 },
];

const initialChatHistory: ChatMessage[] = [
  { id: "c1", sender: "coach", text: "Hey Alex! Welcome back to FitForge AI. I've analyzed your recent workouts and nutrition.", timestamp: "2026-07-22T08:00:00Z" },
  { id: "c2", sender: "coach", text: "You completed Bench Press at 85kg for 6 reps on your last Push day. Based on your progression velocity, I recommend trying 87.5kg for your top set today. Ready to crush it?", timestamp: "2026-07-22T08:01:00Z" },
  { id: "c3", sender: "user", text: "Yes, I feel strong today. I'll go for 87.5kg.", timestamp: "2026-07-22T08:05:00Z" },
  { id: "c4", sender: "coach", text: "Awesome! Make sure to take a full 3-minute rest before that top set to ensure complete ATP recovery. Let's push for 5 to 7 reps.", timestamp: "2026-07-22T08:05:30Z" },
];

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [badges, setBadges] = useState(initialBadges);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>(initialWorkoutHistory);
  const [activeWorkout, setActiveWorkout] = useState<WorkoutSession | null>(null);
  const [nutritionLogs, setNutritionLogs] = useState<NutritionLog[]>(initialNutritionLogs);
  const [foodHistory, setFoodHistory] = useState<FoodItem[]>(initialFoodHistory);
  const [personalRecords, setPersonalRecords] = useState<PersonalRecord[]>(initialPRs);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(initialChatHistory);

  // Sync to localstorage on mount/update
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedProfile = localStorage.getItem("ff_profile");
      const storedHistory = localStorage.getItem("ff_workout_history");
      const storedPRs = localStorage.getItem("ff_prs");
      const storedNutrition = localStorage.getItem("ff_nutrition");
      const storedFoods = localStorage.getItem("ff_foods");
      const storedChat = localStorage.getItem("ff_chat");
      const storedBadges = localStorage.getItem("ff_badges");

      if (storedProfile) setProfile(JSON.parse(storedProfile));
      if (storedHistory) setWorkoutHistory(JSON.parse(storedHistory));
      if (storedPRs) setPersonalRecords(JSON.parse(storedPRs));
      if (storedNutrition) setNutritionLogs(JSON.parse(storedNutrition));
      if (storedFoods) setFoodHistory(JSON.parse(storedFoods));
      if (storedChat) setChatHistory(JSON.parse(storedChat));
      if (storedBadges) setBadges(JSON.parse(storedBadges));
    }
  }, []);

  const saveToStorage = (key: string, data: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updated };
      saveToStorage("ff_profile", next);
      return next;
    });
  };

  const startWorkout = (name: string) => {
    // Generate an empty workout session with some common default exercises if they chose a default template
    const dateStr = new Date().toISOString();
    let exercises: WorkoutExercise[] = [];

    if (name.includes("Push")) {
      exercises = [
        {
          id: "we-a1",
          exerciseId: "bench-press",
          exerciseName: "Bench Press",
          sets: [
            { id: "s-a1", weight: 80, reps: 8, completed: false, isPR: false },
            { id: "s-a2", weight: 80, reps: 8, completed: false, isPR: false },
            { id: "s-a3", weight: 80, reps: 8, completed: false, isPR: false },
          ]
        },
        {
          id: "we-a2",
          exerciseId: "overhead-press",
          exerciseName: "Overhead Press",
          sets: [
            { id: "s-a4", weight: 50, reps: 8, completed: false, isPR: false },
            { id: "s-a5", weight: 50, reps: 8, completed: false, isPR: false },
          ]
        }
      ];
    } else if (name.includes("Leg")) {
      exercises = [
        {
          id: "we-b1",
          exerciseId: "barbell-squat",
          exerciseName: "Barbell Squat",
          sets: [
            { id: "s-b1", weight: 100, reps: 8, completed: false, isPR: false },
            { id: "s-b2", weight: 100, reps: 8, completed: false, isPR: false },
            { id: "s-b3", weight: 100, reps: 8, completed: false, isPR: false },
          ]
        }
      ];
    } else {
      // Custom workout
      exercises = [
        {
          id: "we-c1",
          exerciseId: "bench-press",
          exerciseName: "Bench Press",
          sets: [
            { id: "s-c1", weight: 60, reps: 10, completed: false, isPR: false }
          ]
        }
      ];
    }

    const newActive: WorkoutSession = {
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      date: dateStr,
      duration: 0,
      totalVolume: 0,
      exercises
    };
    setActiveWorkout(newActive);
  };

  const updateActiveWorkoutSet = (exerciseIndex: number, setIndex: number, field: keyof ExerciseSet, value: any) => {
    if (!activeWorkout) return;

    const nextExercises = [...activeWorkout.exercises];
    const nextSets = [...nextExercises[exerciseIndex].sets];
    nextSets[setIndex] = { ...nextSets[setIndex], [field]: value };
    nextExercises[exerciseIndex] = { ...nextExercises[exerciseIndex], sets: nextSets };

    setActiveWorkout({
      ...activeWorkout,
      exercises: nextExercises
    });
  };

  const addActiveWorkoutSet = (exerciseIndex: number) => {
    if (!activeWorkout) return;

    const nextExercises = [...activeWorkout.exercises];
    const sets = nextExercises[exerciseIndex].sets;
    const lastSet = sets[sets.length - 1] || { weight: 60, reps: 10 };
    
    const newSet: ExerciseSet = {
      id: Math.random().toString(36).substr(2, 9),
      weight: lastSet.weight,
      reps: lastSet.reps,
      completed: false,
      isPR: false
    };

    nextExercises[exerciseIndex] = {
      ...nextExercises[exerciseIndex],
      sets: [...sets, newSet]
    };

    setActiveWorkout({
      ...activeWorkout,
      exercises: nextExercises
    });
  };

  const removeActiveWorkoutSet = (exerciseIndex: number, setIndex: number) => {
    if (!activeWorkout) return;

    const nextExercises = [...activeWorkout.exercises];
    const sets = nextExercises[exerciseIndex].sets.filter((_, i) => i !== setIndex);
    
    nextExercises[exerciseIndex] = {
      ...nextExercises[exerciseIndex],
      sets
    };

    setActiveWorkout({
      ...activeWorkout,
      exercises: nextExercises
    });
  };

  const addActiveWorkoutExercise = (exerciseId: string, exerciseName: string) => {
    if (!activeWorkout) return;

    const newExercise: WorkoutExercise = {
      id: Math.random().toString(36).substr(2, 9),
      exerciseId,
      exerciseName,
      sets: [{ id: Math.random().toString(36).substr(2, 9), weight: 60, reps: 10, completed: false, isPR: false }]
    };

    setActiveWorkout({
      ...activeWorkout,
      exercises: [...activeWorkout.exercises, newExercise]
    });
  };

  const completeWorkout = () => {
    if (!activeWorkout) return;

    // Filter to only completed sets
    let volume = 0;
    const finalExercises = activeWorkout.exercises.map(ex => {
      const completedSets = ex.sets.filter(s => s.completed);
      completedSets.forEach(s => {
        volume += s.weight * s.reps;
      });
      return {
        ...ex,
        sets: completedSets
      };
    }).filter(ex => ex.sets.length > 0);

    if (finalExercises.length === 0) {
      alert("Please complete at least one set before finishing!");
      return;
    }

    const finalizedSession: WorkoutSession = {
      ...activeWorkout,
      exercises: finalExercises,
      totalVolume: volume,
      duration: activeWorkout.duration > 0 ? activeWorkout.duration : Math.floor(1800 + Math.random() * 1200) // Mock 30-50m if timer wasn't fully running
    };

    // Check for PRs
    const nextPRs = [...personalRecords];
    let brokePR = false;

    finalizedSession.exercises.forEach(ex => {
      ex.sets.forEach(set => {
        const est1RM = set.weight * (1 + set.reps / 30);
        const existingPRIndex = nextPRs.findIndex(p => p.exerciseId === ex.exerciseId);

        if (existingPRIndex === -1) {
          // New exercise PR
          const newPR: PersonalRecord = {
            id: Math.random().toString(36).substr(2, 9),
            exerciseId: ex.exerciseId,
            exerciseName: ex.exerciseName,
            weight: set.weight,
            reps: set.reps,
            oneRepMax: Math.round(est1RM),
            date: new Date().toISOString()
          };
          nextPRs.push(newPR);
          set.isPR = true;
          brokePR = true;
        } else {
          const existing = nextPRs[existingPRIndex];
          // Simple heuristic: higher weight, or higher 1RM
          if (est1RM > existing.oneRepMax || (set.weight >= existing.weight && set.reps > existing.reps)) {
            nextPRs[existingPRIndex] = {
              ...existing,
              weight: Math.max(existing.weight, set.weight),
              reps: set.weight >= existing.weight ? set.reps : existing.reps,
              oneRepMax: Math.round(Math.max(existing.oneRepMax, est1RM)),
              date: new Date().toISOString()
            };
            set.isPR = true;
            brokePR = true;
          }
        }
      });
    });

    const nextHistory = [finalizedSession, ...workoutHistory];
    const nextXP = profile.xp + 150 + (brokePR ? 100 : 0);
    const nextStreak = profile.streak + 1; // Increment streak

    // Unlock badges
    const nextBadges = badges.map(b => {
      if (b.id === "b1" && !b.unlocked) return { ...b, unlocked: true, date: new Date().toISOString().split("T")[0] };
      if (b.id === "b2" && volume > 5000 && !b.unlocked) return { ...b, unlocked: true, date: new Date().toISOString().split("T")[0] };
      if (b.id === "b5" && brokePR && !b.unlocked) return { ...b, unlocked: true, date: new Date().toISOString().split("T")[0] };
      return b;
    });

    // Update States
    setWorkoutHistory(nextHistory);
    setPersonalRecords(nextPRs);
    setBadges(nextBadges);
    setProfile(prev => ({
      ...prev,
      xp: nextXP,
      streak: nextStreak
    }));
    setActiveWorkout(null);

    // Save to storage
    saveToStorage("ff_workout_history", nextHistory);
    saveToStorage("ff_prs", nextPRs);
    saveToStorage("ff_badges", nextBadges);
    saveToStorage("ff_profile", { ...profile, xp: nextXP, streak: nextStreak });

    // AI Coach message about the completed workout
    const coachResponse: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "coach",
      text: `Awesome work completing your "${finalizedSession.name}"! You lifted a total volume of ${volume.toLocaleString()} kg. ${brokePR ? "🎉 You smashed a new Personal Record! Outstanding effort." : ""} Make sure to consume about 30-40g of protein and rehydrate within the next hour for optimal recovery.`,
      timestamp: new Date().toISOString()
    };
    setChatHistory(prev => {
      const next = [...prev, coachResponse];
      saveToStorage("ff_chat", next);
      return next;
    });
  };

  const cancelWorkout = () => {
    setActiveWorkout(null);
  };

  const updateNutrition = (calories: number, protein: number, carbs: number, fat: number) => {
    const todayStr = new Date().toISOString().split("T")[0];
    const nextLogs = [...nutritionLogs];
    const logIndex = nextLogs.findIndex(l => l.date === todayStr);

    if (logIndex === -1) {
      nextLogs.push({ date: todayStr, calories, protein, carbs, fat, water: 0 });
    } else {
      nextLogs[logIndex] = {
        ...nextLogs[logIndex],
        calories: nextLogs[logIndex].calories + calories,
        protein: nextLogs[logIndex].protein + protein,
        carbs: nextLogs[logIndex].carbs + carbs,
        fat: nextLogs[logIndex].fat + fat
      };
    }
    setNutritionLogs(nextLogs);
    saveToStorage("ff_nutrition", nextLogs);
  };

  const addWater = (ml: number) => {
    const todayStr = new Date().toISOString().split("T")[0];
    const nextLogs = [...nutritionLogs];
    const logIndex = nextLogs.findIndex(l => l.date === todayStr);

    let newWaterVal = ml;

    if (logIndex === -1) {
      nextLogs.push({ date: todayStr, calories: 0, protein: 0, carbs: 0, fat: 0, water: ml });
    } else {
      newWaterVal = nextLogs[logIndex].water + ml;
      nextLogs[logIndex] = {
        ...nextLogs[logIndex],
        water: newWaterVal
      };
    }

    // Check water badge
    const nextBadges = badges.map(b => {
      if (b.id === "b4" && newWaterVal >= 3500 && !b.unlocked) {
        return { ...b, unlocked: true, date: new Date().toISOString().split("T")[0] };
      }
      return b;
    });

    setNutritionLogs(nextLogs);
    setBadges(nextBadges);
    saveToStorage("ff_nutrition", nextLogs);
    saveToStorage("ff_badges", nextBadges);
  };

  const addFoodItem = (name: string, calories: number, protein: number, carbs: number, fat: number) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newFood: FoodItem = {
      id: Math.random().toString(36).substr(2, 9),
      time: timeStr,
      name,
      calories,
      protein,
      carbs,
      fat
    };
    const nextFoods = [newFood, ...foodHistory];
    setFoodHistory(nextFoods);
    saveToStorage("ff_foods", nextFoods);

    // Update macros
    updateNutrition(calories, protein, carbs, fat);
  };

  const sendCoachMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      sender: "user",
      text,
      timestamp: new Date().toISOString()
    };

    setChatHistory(prev => {
      const next = [...prev, userMsg];
      saveToStorage("ff_chat", next);
      return next;
    });

    // Simulated AI response logic
    setTimeout(() => {
      let reply = "I'm analyzing your profile to formulate a tailored training tip. Keep up the high intensity!";
      const textLower = text.toLowerCase();

      if (textLower.includes("bench") || textLower.includes("chest")) {
        reply = "For bench press, focus on squeezing your shoulder blades together to create a solid platform. Keep your heels driven into the ground to maximize leg drive—this can add up to 5-10% more power to your lift!";
      } else if (textLower.includes("squat") || textLower.includes("leg")) {
        reply = "On squats, ensure you're breaking at the hips first, driving your knees outward, and maintaining a vertical chest. Rest 2-3 minutes between sets to let your nervous system recover for optimal strength output.";
      } else if (textLower.includes("nutrition") || textLower.includes("protein") || textLower.includes("calorie")) {
        reply = `Looking at your goals, your current daily targets are roughly ${Math.round(profile.currentWeight * 22 * 1.5)} kcal with ${Math.round(profile.currentWeight * 2)}g of protein. Consuming high-quality whey or casein protein pre/post workout will trigger muscle protein synthesis (MPS) efficiently.`;
      } else if (textLower.includes("rest") || textLower.includes("time")) {
        reply = "For compound strength movements (Squats, Bench, Deadlift), rest 2 to 3 minutes. For isolation movements (Curls, Lateral Raises), 60 to 90 seconds is optimal for metabolic stress accumulation.";
      } else if (textLower.includes("hello") || textLower.includes("hi ") || textLower.includes("hey")) {
        reply = `Hello Alex! How can I help you today? We can talk about progressive overload, design a workout, review your nutritional targets, or analyze your lift forms.`;
      }

      const coachMsg: ChatMessage = {
        id: Math.random().toString(36).substr(2, 9),
        sender: "coach",
        text: reply,
        timestamp: new Date().toISOString()
      };

      setChatHistory(prev => {
        const next = [...prev, coachMsg];
        saveToStorage("ff_chat", next);
        return next;
      });
    }, 1200);
  };

  return (
    <FitnessContext.Provider
      value={{
        profile,
        workoutHistory,
        activeWorkout,
        nutritionLogs,
        foodHistory,
        personalRecords,
        chatHistory,
        badges,
        startWorkout,
        updateActiveWorkoutSet,
        addActiveWorkoutSet,
        removeActiveWorkoutSet,
        addActiveWorkoutExercise,
        completeWorkout,
        cancelWorkout,
        updateNutrition,
        addWater,
        addFoodItem,
        sendCoachMessage,
        updateProfile
      }}
    >
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (context === undefined) {
    throw new Error("useFitness must be used within a FitnessProvider");
  }
  return context;
};
