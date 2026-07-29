"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFitness } from "@/context/FitnessContext";
import {
  LayoutDashboard,
  Dumbbell,
  Library,
  LineChart,
  Apple,
  Calendar as CalendarIcon,
  Trophy,
  MessageSquareCode,
  User,
  Settings,
  Menu,
  X,
  Zap,
  Flame,
  Award,
  Clock,
  Play,
  RotateCcw,
  Sparkles
} from "lucide-react";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
}

const sidebarItems: SidebarItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Workouts", href: "/workout", icon: Dumbbell },
  { name: "Exercises", href: "/exercises", icon: Library },
  { name: "Analytics", href: "/analytics", icon: LineChart },
  { name: "Nutrition", href: "/nutrition", icon: Apple },
  { name: "Calendar", href: "/calendar", icon: CalendarIcon },
  { name: "Personal Records", href: "/prs", icon: Trophy },
  { name: "AI Coach", href: "/coach", icon: MessageSquareCode },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
];

export const DashboardShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { profile, activeWorkout, completeWorkout, cancelWorkout } = useFitness();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTimer, setActiveTimer] = useState("00:00");

  // Track active workout time (simulated or real)
  React.useEffect(() => {
    if (!activeWorkout) return;
    const startTime = new Date(activeWorkout.date).getTime();
    
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const minutes = Math.floor(elapsed / 60).toString().padStart(2, "0");
      const seconds = (elapsed % 60).toString().padStart(2, "0");
      setActiveTimer(`${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeWorkout]);

  // Translate XP to Levels
  const level = Math.floor(profile.xp / 1000) + 1;
  const levelProgress = (profile.xp % 1000) / 10; // percentage

  return (
    <div className="flex min-h-screen bg-[#0B0B0B]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 glass-panel border-r border-[rgba(255,255,255,0.06)] shrink-0">
        {/* Brand Logo */}
        <div className="h-20 flex items-center px-8 border-b border-[rgba(255,255,255,0.06)] gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00E5FF] to-[#00E676] flex items-center justify-center shadow-lg shadow-[rgba(0,229,255,0.2)]">
            <Zap className="w-4 h-4 text-[#0B0B0B] stroke-[3]" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-gray-400 bg-clip-text text-transparent font-sans tracking-wide">
            FitForge<span className="text-[#00E5FF]">.AI</span>
          </span>
        </div>

        {/* Level Stats Pill */}
        <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5 text-xs text-[#8E8E93] font-medium">
              <Award className="w-3.5 h-3.5 text-[#00E676]" />
              Level {level} Athlete
            </div>
            <span className="text-[10px] text-[#00E5FF] font-semibold">{profile.xp % 1000} / 1000 XP</span>
          </div>
          <div className="w-full h-1.5 bg-[rgba(255,255,255,0.04)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#00E5FF] to-[#00E676] rounded-full transition-all duration-500" 
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]"
                    : "text-[#8E8E93] hover:bg-[rgba(255,255,255,0.02)] hover:text-[#F5F5F7]"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#00E5FF] rounded-r-full" />
                )}
                <Icon className={`w-[18px] h-[18px] transition-colors ${
                  isActive ? "text-[#00E5FF]" : "text-[#8E8E93] group-hover:text-[#F5F5F7]"
                }`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User profile section at footer */}
        <div className="p-4 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.01)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#00E676] p-[1px]">
              <div className="w-full h-full rounded-full bg-[#161616] flex items-center justify-center font-bold text-xs text-white">
                AF
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-[#F5F5F7] leading-none">{profile.name}</span>
              <span className="text-[10px] text-[#8E8E93] mt-0.5">{profile.email}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-[rgba(255,229,255,0.02)] border border-[rgba(255,100,50,0.15)] px-2 py-0.5 rounded-full">
            <Flame className="w-3 h-3 text-[#FF5722] fill-[#FF5722]" />
            <span className="text-[10px] font-bold text-[#FF5722]">{profile.streak}d</span>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer (Overlay and panel) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div 
            className="fixed inset-0 bg-[#0B0B0B]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex flex-col w-72 h-full bg-[#121212] border-r border-[rgba(255,255,255,0.08)] p-6 animate-in slide-in-from-left duration-250">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00E5FF] to-[#00E676] flex items-center justify-center">
                  <Zap className="w-4 h-4 text-[#0B0B0B] stroke-[3]" />
                </div>
                <span className="text-lg font-bold text-white">FitForge.AI</span>
              </div>
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-1 rounded-lg border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.05)]"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <nav className="flex-1 space-y-1">
              {sidebarItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]"
                        : "text-[#8E8E93] hover:bg-[rgba(255,255,255,0.02)]"
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00E5FF] to-[#00E676] p-[1.5px]">
                  <div className="w-full h-full rounded-full bg-[#161616] flex items-center justify-center font-bold text-xs">
                    AF
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">{profile.name}</span>
                  <span className="text-[9px] text-[#8E8E93]">{profile.workoutGoal}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-orange-950/20 border border-orange-500/20 px-2 py-0.5 rounded-full">
                <Flame className="w-3 h-3 text-orange-500 fill-orange-500" />
                <span className="text-[10px] font-bold text-orange-500">{profile.streak}d</span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 flex items-center justify-between px-6 md:px-10 border-b border-[rgba(255,255,255,0.06)] bg-[#0B0B0B]/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 -ml-2 rounded-lg border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.05)] md:hidden"
            >
              <Menu className="w-5 h-5 text-[#F5F5F7]" />
            </button>
            <h1 className="text-lg font-semibold text-[#F5F5F7] tracking-tight capitalise">
              {pathname === "/" ? "Home" : pathname?.replace("/", "").replace("-", " ") || "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* AI Assist Status Pill */}
            <div className="hidden lg:flex items-center gap-1.5 bg-[#00E5FF]/5 border border-[#00E5FF]/20 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#00E5FF] animate-pulse" />
              <span className="text-[11px] font-medium text-[#00E5FF]">AI Rep Tracker Online</span>
            </div>

            {/* Streak & level display for tablet/mobile */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1 bg-[#FF5722]/5 border border-[#FF5722]/15 px-3 py-1.5 rounded-full">
                <Flame className="w-4 h-4 text-[#FF5722] fill-[#FF5722]" />
                <span className="text-xs font-bold text-[#FF5722]">{profile.streak} Days</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center hover:border-[#00E5FF] transition-all cursor-pointer">
                <User className="w-4 h-4 text-[#8E8E93]" />
              </div>
            </div>
          </div>
        </header>

        {/* Content body wrapper */}
        <main className="flex-1 p-6 md:p-10 relative overflow-y-auto">
          {children}
        </main>

        {/* Floating Active Workout Notification Bar */}
        {activeWorkout && (
          <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[420px] bg-[#121212]/90 border border-[#00E5FF]/30 shadow-lg shadow-[#00E5FF]/10 backdrop-blur-lg rounded-2xl p-4 z-40 animate-in fade-in slide-in-from-bottom-6 duration-300">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-ping" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">Active Session: {activeWorkout.name}</span>
                  <span className="text-[10px] text-[#8E8E93] flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-[#00E5FF]" /> Timer: {activeTimer}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Link
                  href="/workout"
                  className="px-3 py-1.5 rounded-lg bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 border border-[#00E5FF]/20 text-[#00E5FF] text-[11px] font-semibold transition"
                >
                  Log Workout
                </Link>
                <button
                  onClick={completeWorkout}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#00E5FF] to-[#00E676] hover:opacity-90 text-[#0B0B0B] text-[11px] font-bold transition shadow-sm"
                >
                  Finish
                </button>
              </div>
            </div>
            <div className="w-full h-1 bg-[rgba(255,255,255,0.03)] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#00E5FF] to-[#00E676] w-1/3 animate-[pulse_2s_infinite]" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
