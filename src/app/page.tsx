"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Zap, 
  ArrowRight, 
  Play, 
  Sparkles, 
  Activity, 
  Dumbbell, 
  Camera, 
  Flame, 
  ChevronRight, 
  ShieldCheck, 
  Heart,
  TrendingUp,
  Cpu
} from "lucide-react";

// Interactive preview widget state
type PreviewTab = "analytics" | "vision" | "coach";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("analytics");
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white relative overflow-hidden font-sans bg-grid-pattern">
      {/* Background glow animations */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8s]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#00E676]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating dumbbells and grid shapes */}
      <div className="absolute top-1/4 left-10 opacity-10 animate-float-slow hidden md:block">
        <Dumbbell className="w-16 h-16 text-[#00E5FF] stroke-[1]" />
      </div>
      <div className="absolute bottom-1/4 right-12 opacity-10 animate-float-medium hidden md:block">
        <Activity className="w-14 h-14 text-[#00E676] stroke-[1]" />
      </div>

      {/* Sticky Header Nav */}
      <header className="fixed top-0 left-0 right-0 h-16 glass-panel border-b border-[rgba(255,255,255,0.05)] bg-[#0B0B0B]/70 backdrop-blur-md z-50 flex items-center justify-between px-6 md:px-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00E5FF] to-[#00E676] flex items-center justify-center shadow-lg shadow-[rgba(0,229,255,0.2)]">
            <Zap className="w-4 h-4 text-[#0B0B0B] stroke-[3]" />
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-gray-400 bg-clip-text text-transparent font-sans tracking-wide">
            FitForge<span className="text-[#00E5FF]">.AI</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-[#8E8E93]">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#dashboard-preview" className="hover:text-white transition">Dashboard</a>
          <a href="#ai-tech" className="hover:text-white transition">AI Counter</a>
          <Link href="/coach" className="hover:text-white transition">Ask Coach</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-xs font-semibold text-[#8E8E93] hover:text-white transition px-4 py-2"
          >
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-bold text-[#0B0B0B] bg-white hover:bg-slate-100 px-4 py-2 rounded-xl transition shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[rgba(0,229,255,0.06)] border border-[#00E5FF]/20 px-3.5 py-1.5 rounded-full mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#00E5FF] animate-pulse" />
          <span className="text-[10px] font-bold tracking-wider text-[#00E5FF] uppercase">
            Computer Vision Rep Counting Now Live
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent leading-none max-w-3xl"
        >
          Train Smarter.<br />Grow Stronger.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg text-[#8E8E93] max-w-2xl mt-6 leading-relaxed font-medium"
        >
          Track workouts, count reps with AI computer vision, monitor progress, break personal records, and let a premium AI coach guide your fitness journey.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 mt-10 w-full sm:w-auto"
        >
          <Link
            href="/dashboard"
            className="h-12 px-6 rounded-xl font-bold text-xs text-[#0B0B0B] bg-gradient-to-r from-[#00E5FF] to-[#00E676] hover:opacity-90 active:scale-[0.98] transition flex items-center justify-center gap-2 shadow-lg shadow-[#00E5FF]/10 btn-premium"
          >
            Get Started Free <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
          <button
            onClick={() => setShowDemoModal(true)}
            className="h-12 px-6 rounded-xl font-bold text-xs text-white border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.03)] active:scale-[0.98] transition flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-current text-[#00E5FF]" /> Watch Demo
          </button>
        </motion.div>
      </section>

      {/* Dashboard Preview Section */}
      <section id="dashboard-preview" className="px-6 md:px-16 max-w-6xl mx-auto py-12 relative z-10">
        <div className="glass-panel rounded-2xl border border-[rgba(255,255,255,0.08)] p-1 bg-gradient-to-tr from-[#121212] via-[#0E0E10] to-[#121212] shadow-2xl shadow-[#00E5FF]/5 overflow-hidden">
          
          {/* Inner Header Mock */}
          <div className="h-12 border-b border-[rgba(255,255,255,0.06)] bg-black/40 px-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="flex bg-[rgba(255,255,255,0.03)] px-6 py-1 rounded-lg border border-[rgba(255,255,255,0.05)] text-[10px] text-[#8E8E93] font-semibold">
              dashboard.fitforge.ai
            </div>
            <div className="w-10" />
          </div>

          {/* Interactive Preview Body */}
          <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[460px]">
            {/* Sidebar Mock */}
            <div className="border-r border-[rgba(255,255,255,0.06)] p-4 flex flex-col gap-1.5 bg-black/20 lg:col-span-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E93] px-2 mb-2">Workspace</span>
              <button 
                onClick={() => setActiveTab("analytics")}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${
                  activeTab === "analytics" ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]" : "text-[#8E8E93] hover:bg-[rgba(255,255,255,0.02)]"
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" /> Analytics Dashboard
              </button>
              <button 
                onClick={() => setActiveTab("vision")}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${
                  activeTab === "vision" ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]" : "text-[#8E8E93] hover:bg-[rgba(255,255,255,0.02)]"
                }`}
              >
                <Camera className="w-3.5 h-3.5" /> AI Vision Rep Counter
              </button>
              <button 
                onClick={() => setActiveTab("coach")}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${
                  activeTab === "coach" ? "bg-[rgba(0,229,255,0.08)] text-[#00E5FF]" : "text-[#8E8E93] hover:bg-[rgba(255,255,255,0.02)]"
                }`}
              >
                <Cpu className="w-3.5 h-3.5" /> AI Coach Logs
              </button>
            </div>

            {/* Main Mock Content */}
            <div className="lg:col-span-3 p-6 flex flex-col justify-between bg-black/10">
              {activeTab === "analytics" && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">Strength Progression</h4>
                      <span className="text-[10px] text-[#8E8E93]">Estimated 1 Rep Max over time</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="flex items-center gap-1 text-[10px] text-[#00E5FF] font-bold"><span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" /> Bench</span>
                      <span className="flex items-center gap-1 text-[10px] text-[#00E676] font-bold"><span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" /> Squat</span>
                    </div>
                  </div>

                  {/* Mock Recharts Area Chart Graphic */}
                  <div className="w-full h-44 border border-[rgba(255,255,255,0.04)] rounded-xl bg-[rgba(255,255,255,0.01)] relative flex items-end justify-between px-6 pb-2 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#00E5FF]/5 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Y Axis Mock lines */}
                    <div className="absolute inset-x-0 top-1/4 border-b border-[rgba(255,255,255,0.02)]" />
                    <div className="absolute inset-x-0 top-2/4 border-b border-[rgba(255,255,255,0.02)]" />
                    <div className="absolute inset-x-0 top-3/4 border-b border-[rgba(255,255,255,0.02)]" />
                    
                    {/* Bench Curve (Blue) */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 160">
                      <path d="M 0 120 Q 100 100 200 70 T 400 40 L 400 160 L 0 160 Z" fill="rgba(0, 229, 255, 0.05)" />
                      <path d="M 0 120 Q 100 100 200 70 T 400 40" fill="none" stroke="#00E5FF" strokeWidth="2.5" />
                      {/* Squat Curve (Green) */}
                      <path d="M 0 150 Q 100 130 200 100 T 400 65 L 400 160 L 0 160 Z" fill="rgba(0, 230, 118, 0.03)" />
                      <path d="M 0 150 Q 100 130 200 100 T 400 65" fill="none" stroke="#00E676" strokeWidth="2.5" />
                    </svg>

                    <span className="text-[9px] text-[#8E8E93]">Week 1</span>
                    <span className="text-[9px] text-[#8E8E93]">Week 2</span>
                    <span className="text-[9px] text-[#8E8E93]">Week 3</span>
                    <span className="text-[9px] text-[#8E8E93]">Week 4</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl p-3 flex flex-col">
                      <span className="text-[9px] text-[#8E8E93] font-medium uppercase">Active Streak</span>
                      <span className="text-base font-bold text-white mt-0.5 flex items-center gap-1">
                        <Flame className="w-4 h-4 text-[#FF5722] fill-[#FF5722]" /> 5 Days
                      </span>
                    </div>
                    <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl p-3 flex flex-col">
                      <span className="text-[9px] text-[#8E8E93] font-medium uppercase">Volume Lifted</span>
                      <span className="text-base font-bold text-[#00E5FF] mt-0.5">24,300 kg</span>
                    </div>
                    <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl p-3 flex flex-col">
                      <span className="text-[9px] text-[#8E8E93] font-medium uppercase">Personal Records</span>
                      <span className="text-base font-bold text-[#00E676] mt-0.5">14 Unlocked</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "vision" && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-white">AI Vision Rep Counter</h4>
                      <span className="text-[10px] text-[#8E8E93]">Real-time joint calibration</span>
                    </div>
                    <span className="text-[9px] font-bold text-[#00E676] bg-[#00E676]/10 px-2 py-0.5 rounded-full border border-[#00E676]/20">
                      CALIBRATED
                    </span>
                  </div>

                  <div className="relative aspect-video bg-black/40 border border-[rgba(255,255,255,0.05)] rounded-xl overflow-hidden flex items-center justify-center">
                    {/* Bounding box guides */}
                    <div className="absolute inset-4 border border-[rgba(0,229,255,0.2)] border-dashed rounded-lg flex items-center justify-center">
                      {/* Virtual vector skeleton overlay */}
                      <svg className="w-full h-full" viewBox="0 0 200 110">
                        {/* Joints & limbs */}
                        <line x1="100" y1="20" x2="100" y2="55" stroke="#00E5FF" strokeWidth="2" />
                        <line x1="100" y1="55" x2="80" y2="85" stroke="#00E676" strokeWidth="2.5" />
                        <line x1="80" y1="85" x2="90" y2="105" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                        
                        <circle cx="100" cy="20" r="4" fill="#00E5FF" />
                        <circle cx="100" cy="55" r="3.5" fill="#00E5FF" />
                        <circle cx="80" cy="85" r="4.5" fill="#00E676" />
                        <circle cx="90" cy="105" r="3" fill="#00E5FF" />

                        <text x="50" y="88" fill="#00E676" fontSize="8" fontWeight="bold">Knee Angle: 92°</text>
                      </svg>
                    </div>
                    <span className="absolute top-6 left-6 text-[9px] text-[#8E8E93] bg-[#0B0B0B]/70 px-2 py-0.5 rounded border border-[rgba(255,255,255,0.06)] font-mono">
                      STREAMING_MOCK_FEED
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl px-4 py-2.5 flex justify-between items-center">
                      <span className="text-[10px] text-[#8E8E93] font-medium">Rep Count</span>
                      <span className="text-lg font-extrabold text-white">8 / 10</span>
                    </div>
                    <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl px-4 py-2.5 flex justify-between items-center">
                      <span className="text-[10px] text-[#8E8E93] font-medium">Velocity Score</span>
                      <span className="text-xs font-bold text-[#00E5FF]">Optimal (0.6 m/s)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "coach" && (
                <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-200">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-white">Coach Suggestions</h4>
                      <span className="text-[10px] text-[#8E8E93]">Dynamic training tips & predictions</span>
                    </div>
                    <Sparkles className="w-4 h-4 text-[#00E5FF]" />
                  </div>

                  <div className="space-y-2.5 flex-1 flex flex-col justify-center">
                    <div className="bg-[#161616] border border-[rgba(255,255,255,0.06)] p-3 rounded-xl max-w-[85%] text-xs text-[#E5E5EA]">
                      "You completed Bench Press 80kg for 10 reps last session. Let's progressive overload to 82.5kg today."
                    </div>
                    <div className="bg-[#161616] border border-[rgba(255,255,255,0.06)] p-3 rounded-xl max-w-[85%] text-xs text-[#E5E5EA]">
                      "Rest 2 minutes between sets for high-intensity recovery."
                    </div>
                    <div className="bg-[rgba(0,229,255,0.05)] border border-[#00E5FF]/20 p-3 rounded-xl max-w-[85%] text-xs text-[#00E5FF] font-semibold">
                      "AI Suggestion: Increase rest duration on deadlifts to 3 minutes for optimal nervous system recovery."
                    </div>
                  </div>

                  <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl px-3 py-2 flex items-center justify-between mt-3">
                    <span className="text-[10px] text-[#8E8E93]">Recovery Index</span>
                    <span className="text-[10px] font-bold text-[#00E676] bg-[#00E676]/10 px-2 py-0.5 rounded border border-[#00E676]/20">92% Ready</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="px-6 md:px-16 max-w-5xl mx-auto py-20 relative z-10 border-t border-[rgba(255,255,255,0.04)] mt-12">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Engineered for High Performance</h2>
          <p className="text-xs sm:text-sm text-[#8E8E93] mt-3 max-w-xl mx-auto font-medium">
            Everything you need to log workouts, optimize progressive overload, and unlock personal records under one interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] hover:border-[#00E5FF]/30 transition group">
            <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center text-[#00E5FF] mb-4 group-hover:scale-110 transition">
              <Camera className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">AI Rep Counter</h3>
            <p className="text-xs text-[#8E8E93] mt-2.5 leading-relaxed font-medium">
              Utilize browser-based computer vision pose estimation to automatically count reps and analyze velocities.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] hover:border-[#00E676]/30 transition group">
            <div className="w-10 h-10 rounded-xl bg-[#00E676]/10 flex items-center justify-center text-[#00E676] mb-4 group-hover:scale-110 transition">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Workout Logger</h3>
            <p className="text-xs text-[#8E8E93] mt-2.5 leading-relaxed font-medium">
              Save complete workouts, compare to previous sessions, calculate volume, and execute auto rest timers.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-panel p-6 rounded-2xl border border-[rgba(255,255,255,0.06)] hover:border-[#A855F7]/30 transition group">
            <div className="w-10 h-10 rounded-xl bg-[#A855F7]/10 flex items-center justify-center text-[#A855F7] mb-4 group-hover:scale-110 transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">AI Coach Insights</h3>
            <p className="text-xs text-[#8E8E93] mt-2.5 leading-relaxed font-medium">
              Receive smart recommendations for weights, sets, and rest adjustments based on previous performance trends.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.04)] py-10 text-center text-[#8E8E93] text-xs">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#00E5FF]" />
            <span className="font-bold text-white">FitForge AI</span>
          </div>
          <p className="flex items-center gap-1 font-medium">
            Built for athletes. Powered by AI. <Heart className="w-3.5 h-3.5 text-[#00E676] fill-[#00E676]" />
          </p>
          <p>© 2026 FitForge AI. All rights reserved.</p>
        </div>
      </footer>

      {/* Watch Demo Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="glass-panel max-w-2xl w-full border border-[rgba(255,255,255,0.1)] rounded-2xl overflow-hidden p-6 relative">
            <button
              onClick={() => setShowDemoModal(false)}
              className="absolute top-4 right-4 text-[#8E8E93] hover:text-white p-1 rounded-lg border border-[rgba(255,255,255,0.08)] hover:bg-white/5 transition"
            >
              Close
            </button>
            <h3 className="text-lg font-bold text-white mb-2">Watch FitForge AI Demo</h3>
            <p className="text-xs text-[#8E8E93] mb-4">
              Learn how our computer vision technology and adaptive coach help you break PRs.
            </p>
            {/* Aspect Ratio Video container */}
            <div className="aspect-video bg-[#0E0E10] rounded-xl overflow-hidden relative flex items-center justify-center border border-[rgba(255,255,255,0.06)]">
              <div className="absolute inset-0 bg-[#00E5FF]/5 animate-pulse" />
              <div className="flex flex-col items-center gap-3">
                <Dumbbell className="w-12 h-12 text-[#00E5FF] animate-bounce" />
                <span className="text-xs font-semibold text-white tracking-wide">
                  [Loading Simulation Video...]
                </span>
                <span className="text-[10px] text-[#8E8E93] max-w-xs text-center">
                  Webcam initializes, counts your squats automatically, and alerts you when your depth is optimal.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
