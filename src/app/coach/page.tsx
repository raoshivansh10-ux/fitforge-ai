"use client";

import React, { useState, useRef, useEffect } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useFitness } from "@/context/FitnessContext";
import { Send, Sparkles, Cpu, Award, Zap, Heart, RotateCcw } from "lucide-react";

export default function AICoachPage() {
  const { chatHistory, sendCoachMessage, profile } = useFitness();
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    sendCoachMessage(inputText);
    setInputText("");
    setIsTyping(true);

    // Simulate coach analysis pause
    setTimeout(() => {
      setIsTyping(false);
    }, 1200);
  };

  const sendPreset = (text: string) => {
    sendCoachMessage(text);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1200);
  };

  return (
    <DashboardShell>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)] animate-in fade-in duration-300">
        
        {/* Left column: AI stats & Preset suggestions */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] bg-gradient-to-br from-black/40 to-transparent">
            <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider flex items-center gap-1.5 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#00E5FF] animate-pulse" /> AI Diagnosis
            </span>
            <div className="space-y-4">
              {/* Stat 1 */}
              <div>
                <span className="text-[9px] uppercase font-bold text-[#8E8E93]">Recovery Index</span>
                <span className="text-sm font-bold text-[#00E676] block mt-0.5">92% (High Readiness)</span>
              </div>
              {/* Stat 2 */}
              <div>
                <span className="text-[9px] uppercase font-bold text-[#8E8E93]">Progressive Overload Status</span>
                <span className="text-xs text-white font-medium block mt-1.5 leading-relaxed">
                  You completed Bench Press 80kg for 10 reps last session. Increase to **82.5kg** today.
                </span>
              </div>
              {/* Stat 3 */}
              <div>
                <span className="text-[9px] uppercase font-bold text-[#8E8E93]">Rest Recommendation</span>
                <span className="text-xs text-white font-medium block mt-1.5 leading-relaxed">
                  Bench Press: Rest 2 minutes. Deadlifts: Rest 3 minutes.
                </span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-[rgba(255,255,255,0.06)] flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wider mb-3">
              Coach Prompt Chips
            </span>
            <div className="space-y-2">
              <button 
                onClick={() => sendPreset("How can I increase my bench press 1RM?")}
                className="w-full text-left text-[11px] font-semibold text-[#8E8E93] hover:text-white p-2.5 rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.01)] hover:border-[#00E5FF]/20 hover:bg-[rgba(255,255,255,0.02)] transition"
              >
                Bench Press 1RM Tips
              </button>
              <button 
                onClick={() => sendPreset("Analyze my squat depth and form requirements.")}
                className="w-full text-left text-[11px] font-semibold text-[#8E8E93] hover:text-white p-2.5 rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.01)] hover:border-[#00E5FF]/20 hover:bg-[rgba(255,255,255,0.02)] transition"
              >
                Squat Depth Form Analysis
              </button>
              <button 
                onClick={() => sendPreset("Calculate my calorie and protein targets.")}
                className="w-full text-left text-[11px] font-semibold text-[#8E8E93] hover:text-white p-2.5 rounded-xl border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.01)] hover:border-[#00E5FF]/20 hover:bg-[rgba(255,255,255,0.02)] transition"
              >
                Review Nutrients Targets
              </button>
            </div>
          </div>
        </div>

        {/* Right column: Chat workspace */}
        <div className="lg:col-span-3 glass-panel border border-[rgba(255,255,255,0.07)] rounded-2xl flex flex-col h-full bg-[#121214]/40 relative overflow-hidden">
          
          {/* Header Chat */}
          <div className="px-6 py-4.5 border-b border-[rgba(255,255,255,0.06)] bg-black/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#00E676] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-[#0B0B0B]" />
              </div>
              <div>
                <span className="text-sm font-bold text-white block">FitForge Coach AI</span>
                <span className="text-[10px] text-[#00E676] font-bold flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" /> Custom Deep Learning Model
                </span>
              </div>
            </div>
          </div>

          {/* Chat message logger */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {chatHistory.map((msg) => {
              const isCoach = msg.sender === "coach";
              return (
                <div 
                  key={msg.id}
                  className={`flex ${isCoach ? "justify-start" : "justify-end"}`}
                >
                  <div className={`flex items-start gap-2.5 max-w-[80%] ${!isCoach && "flex-row-reverse"}`}>
                    {isCoach && (
                      <div className="w-6.5 h-6.5 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center shrink-0">
                        <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
                      </div>
                    )}
                    <div 
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed font-medium ${
                        isCoach 
                          ? "bg-[#1C1C1E] text-[#E5E5EA] border border-[rgba(255,255,255,0.05)] rounded-tl-none" 
                          : "bg-gradient-to-r from-[#00E5FF] to-[#00E676] text-[#0B0B0B] font-semibold rounded-tr-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Simulated typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start gap-2.5 max-w-[80%]">
                  <div className="w-6.5 h-6.5 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center shrink-0">
                    <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
                  </div>
                  <div className="bg-[#1C1C1E] border border-[rgba(255,255,255,0.05)] p-3.5 rounded-2xl rounded-tl-none flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8E8E93] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8E8E93] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8E8E93] animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form input bottom */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-[rgba(255,255,255,0.06)] bg-black/20 flex gap-2">
            <input
              type="text"
              placeholder="Ask coach anything about progressive overload, posture, sets..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              className="flex-1 h-11 px-4 rounded-xl text-xs font-semibold glass-input text-white disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isTyping}
              className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#00E676] flex items-center justify-center text-[#0B0B0B] hover:opacity-90 active:scale-[0.97] transition shadow-md shadow-[#00E5FF]/10 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </DashboardShell>
  );
}
