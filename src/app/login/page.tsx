"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    setIsLoading(true);

    // Simulate login timeout
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setError("");
    setIsLoading(true);
    // Simulate OAuth redirect & login
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col justify-center items-center px-6 relative overflow-hidden bg-grid-pattern">
      {/* Decorative neon spots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#00E5FF]/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-24 h-24 bg-[#00E676]/3 rounded-full blur-[50px] pointer-events-none" />

      {/* Brand logo */}
      <Link href="/" className="flex items-center gap-2 mb-8 animate-fade-in group">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#00E676] flex items-center justify-center shadow-lg group-hover:scale-105 transition duration-300">
          <Zap className="w-4.5 h-4.5 text-[#0B0B0B] stroke-[3]" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent tracking-wide">
          FitForge<span className="text-[#00E5FF]">.AI</span>
        </span>
      </Link>

      {/* Card container */}
      <div className="glass-panel w-full max-w-[420px] rounded-2xl border border-[rgba(255,255,255,0.07)] p-8 shadow-2xl shadow-black/80 relative">
        <div className="flex flex-col mb-6">
          <h2 className="text-xl font-bold text-[#F5F5F7]">Welcome Back</h2>
          <span className="text-xs text-[#8E8E93] mt-1.5 leading-relaxed font-medium">
            Enter your credentials to access your personal AI training deck.
          </span>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        {/* Email form */}
        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E93]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8E93]" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="w-full h-11 pl-10 pr-4 rounded-xl text-sm font-semibold glass-input text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E93]">
                Password
              </label>
              <a href="#" className="text-[10px] text-[#00E5FF] font-bold hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E8E93]" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full h-11 pl-10 pr-10 rounded-xl text-sm font-semibold glass-input text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E8E93] hover:text-white p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00E676] hover:opacity-90 active:scale-[0.98] transition font-bold text-xs text-[#0B0B0B] flex items-center justify-center gap-2 mt-6 shadow-md shadow-[#00E5FF]/10 btn-premium disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#0B0B0B]" /> Loading Profile...
              </>
            ) : (
              "Sign In to FitForge"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.06)]" />
          <span className="text-[10px] uppercase font-bold text-[#8E8E93] tracking-wide">Or connect with</span>
          <div className="flex-1 h-[1px] bg-[rgba(255,255,255,0.06)]" />
        </div>

        {/* Google sign-in */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          disabled={isLoading}
          className="w-full h-11 rounded-xl border border-[rgba(255,255,255,0.08)] hover:bg-[rgba(255,255,255,0.02)] active:scale-[0.98] transition font-semibold text-xs flex items-center justify-center gap-2.5"
        >
          {/* Custom SVG Google Icon */}
          <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.67 0 3.19.57 4.38 1.69l3.27-3.27C17.67 1.48 15.02 1 12 1 7.35 1 3.39 3.65 1.5 7.5l3.86 3C6.31 7.8 8.92 5.04 12 5.04z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.43 3.59l3.78 2.93c2.2-2.03 3.48-5.02 3.48-8.67z"
            />
            <path
              fill="#FBBC05"
              d="M5.36 14.5c-.24-.72-.38-1.49-.38-2.3s.14-1.58.38-2.3L1.5 7.5C.54 9.4 0 11.5 0 12s.54 2.6 1.5 4.5l3.86-3z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.78-2.93c-1.12.75-2.54 1.2-4.18 1.2-3.08 0-5.69-2.76-6.62-5.46L1.5 16.5c1.89 3.85 5.85 6.5 10.5 6.5z"
            />
          </svg>
          Continue with Google
        </button>

        {/* Footer info */}
        <p className="text-center text-[10px] text-[#8E8E93] mt-6 font-medium leading-relaxed">
          By signing in, you agree to our{" "}
          <a href="#" className="text-white hover:underline">Terms of Service</a> and{" "}
          <a href="#" className="text-white hover:underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}
