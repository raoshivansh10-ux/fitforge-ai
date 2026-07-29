import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import { FitnessProvider } from "@/context/FitnessContext";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FitForge AI | Train Smarter. Grow Stronger.",
  description: "Futuristic AI fitness companion. Track workouts, count repetitions using pose-detection computer vision, design plans with the AI Coach, and logs nutrition goals.",
  keywords: ["Fitness AI", "Workout Logger", "MediaPipe Pose Counter", "Rep Counter", "Gym App", "SaaS Dashboard"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full dark`}
      style={{ backgroundColor: "#0B0B0B" }}
    >
      <body className="min-h-full font-sans antialiased bg-[#0B0B0B] text-[#F5F5F7]">
        <FitnessProvider>
          {children}
        </FitnessProvider>
      </body>
    </html>
  );
}
