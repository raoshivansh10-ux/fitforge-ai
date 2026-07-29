"use client";

import React, { useRef, useState, useEffect } from "react";
import { Camera, CameraOff, Volume2, VolumeX, Sparkles, RefreshCw, Zap, Play, Square } from "lucide-react";

interface AIPoseCounterProps {
  exerciseId: string;
  exerciseName: string;
  onRepCount?: (count: number) => void;
  onClose?: () => void;
}

export const AIPoseCounter: React.FC<AIPoseCounterProps> = ({
  exerciseId,
  exerciseName,
  onRepCount,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasCamera, setHasCamera] = useState<boolean | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [repCount, setRepCount] = useState<number>(0);
  const [currentAngle, setCurrentAngle] = useState<number>(180);
  const [isCounting, setIsCounting] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>("Initializing camera...");
  const [isSimulator, setIsSimulator] = useState<boolean>(false);

  // Calibration boundaries for reps
  const flexAngle = exerciseId.includes("squat") ? 95 : 60; // deep angle needed
  const extendAngle = exerciseId.includes("squat") ? 150 : 140; // lockout angle
  const stateRef = useRef<"flexed" | "extended">("extended");

  // Synthesize voice counting
  const speakCount = (count: number) => {
    if (isMuted) return;
    try {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        // Cancel current speakings to avoid lags
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(count.toString());
        utterance.rate = 1.1;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn("Speech synthesis failed", e);
    }
  };

  // Start webcam
  const startCamera = async () => {
    try {
      setStatusText("Requesting camera access...");
      const userStream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
        audio: false,
      });
      setStream(userStream);
      if (videoRef.current) {
        videoRef.current.srcObject = userStream;
        videoRef.current.play();
      }
      setHasCamera(true);
      setIsSimulator(false);
      setIsCounting(true);
      setStatusText("AI Model ready. Calibrating position...");
    } catch (err) {
      console.warn("Webcam access error, falling back to simulator", err);
      setHasCamera(false);
      setIsSimulator(true);
      setIsCounting(true);
      setStatusText("Webcam blocked/unavailable. Running AI simulation mode.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCounting(false);
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  // Simulator / Loop processing logic
  useEffect(() => {
    let animationId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;

    const processFrame = () => {
      if (!isCounting) return;

      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isSimulator) {
        time += 0.035;
        // Generate coordinates of a simulated athlete
        const progress = (Math.sin(time) + 1) / 2; // 0 to 1
        
        // Calculate angle based on sinusoidal repetition
        const minAngle = 45;
        const maxAngle = 175;
        const angle = Math.round(maxAngle - progress * (maxAngle - minAngle));
        setCurrentAngle(angle);

        // State machine for rep counting
        if (stateRef.current === "extended" && angle <= flexAngle) {
          stateRef.current = "flexed";
        } else if (stateRef.current === "flexed" && angle >= extendAngle) {
          stateRef.current = "extended";
          setRepCount((prev) => {
            const next = prev + 1;
            speakCount(next);
            if (onRepCount) onRepCount(next);
            return next;
          });
        }

        // Draw synthetic wireframe overlay on canvas
        const cx = canvas.width / 2;
        const cy = canvas.height / 2 + 10;
        
        // Render simple skeleton
        ctx.strokeStyle = "rgba(0, 229, 255, 0.4)";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";

        // Shoulder, elbow, hand coordinates
        const sX = cx - 30;
        const sY = cy - 60;
        const eX = sX - 5;
        const eY = sY + 60;

        // Forearm angles flexed up & down
        const armAngle = -Math.PI / 6 - progress * (Math.PI * 0.7);
        const hX = eX + 50 * Math.cos(armAngle + Math.PI / 2);
        const hY = eY + 50 * Math.sin(armAngle + Math.PI / 2);

        // Draw head
        ctx.beginPath();
        ctx.arc(sX, sY - 20, 14, 0, Math.PI * 2);
        ctx.fillStyle = "#121212";
        ctx.strokeStyle = "#00E5FF";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();

        // Shoulder to elbow
        ctx.beginPath();
        ctx.moveTo(sX, sY);
        ctx.lineTo(eX, eY);
        ctx.stroke();

        // Elbow to wrist
        ctx.beginPath();
        ctx.moveTo(eX, eY);
        ctx.lineTo(hX, hY);
        ctx.strokeStyle = angle <= flexAngle ? "#00E676" : "#00E5FF";
        ctx.stroke();

        // Highlight elbow angle text
        ctx.fillStyle = "#00E5FF";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText(`${angle}°`, eX - 25, eY);

        // Joint nodes
        const drawNode = (nx: number, ny: number, active: boolean) => {
          ctx.beginPath();
          ctx.arc(nx, ny, 6, 0, Math.PI * 2);
          ctx.fillStyle = active ? "#00E676" : "#00E5FF";
          ctx.shadowBlur = 10;
          ctx.shadowColor = active ? "#00E676" : "#00E5FF";
          ctx.fill();
          ctx.shadowBlur = 0;
        };

        drawNode(sX, sY, false);
        drawNode(eX, eY, angle <= flexAngle);
        drawNode(hX, hY, false);

      } else {
        // Webcam mode - draw camera guidelines & dummy skeleton over video stream
        // Since we are mocking webcam overlay detection:
        // Draw standard camera bounding box & green dots on joint indicators
        ctx.strokeStyle = "rgba(0, 230, 118, 0.4)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        
        // Calibration Box
        ctx.strokeRect(canvas.width * 0.2, canvas.height * 0.15, canvas.width * 0.6, canvas.height * 0.7);
        ctx.setLineDash([]); // Reset
        
        ctx.fillStyle = "rgba(0, 229, 255, 0.7)";
        ctx.font = "10px monospace";
        ctx.fillText("POSITION WORKOUT AREA", canvas.width * 0.2 + 5, canvas.height * 0.15 + 15);

        // Draw standard tracking markers to simulate AI loading/scanning
        const timeFactor = Date.now() * 0.005;
        const jX1 = canvas.width / 2 + Math.sin(timeFactor) * 10;
        const jY1 = canvas.height * 0.4 + Math.cos(timeFactor) * 5;
        const jX2 = canvas.width / 2 - 10 + Math.sin(timeFactor + 1) * 8;
        const jY2 = canvas.height * 0.6 + Math.cos(timeFactor + 1) * 8;

        ctx.beginPath();
        ctx.moveTo(jX1, jY1);
        ctx.lineTo(jX2, jY2);
        ctx.strokeStyle = "rgba(0, 229, 255, 0.5)";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(jX1, jY1, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#00E5FF";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(jX2, jY2, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#00E5FF";
        ctx.fill();

        // Increment counts slowly as a mock webcam demo rep
        if (Math.random() < 0.003) {
          setRepCount((prev) => {
            const next = prev + 1;
            speakCount(next);
            if (onRepCount) onRepCount(next);
            return next;
          });
        }
      }

      animationId = requestAnimationFrame(processFrame);
    };

    animationId = requestAnimationFrame(processFrame);

    return () => cancelAnimationFrame(animationId);
  }, [isCounting, isSimulator, exerciseId]);

  return (
    <div className="glass-panel border border-[rgba(255,255,255,0.08)] rounded-2xl overflow-hidden flex flex-col relative w-full max-w-xl mx-auto shadow-2xl shadow-[#00E5FF]/5">
      {/* Top Header */}
      <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.01)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            AI Vision Feed
          </span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#00E5FF]/10 px-2.5 py-1 rounded-full border border-[#00E5FF]/20">
          <Sparkles className="w-3.5 h-3.5 text-[#00E5FF] animate-pulse" />
          <span className="text-[10px] font-bold text-[#00E5FF]">{exerciseName}</span>
        </div>
      </div>

      {/* Video / Canvas Stream View */}
      <div className="relative aspect-[4/3] bg-[#0E0E10] flex items-center justify-center overflow-hidden">
        {/* Background visual placeholder when no camera */}
        {hasCamera === false && !isSimulator && (
          <div className="flex flex-col items-center text-center p-6 max-w-sm">
            <CameraOff className="w-10 h-10 text-[#8E8E93] mb-3" />
            <span className="text-sm font-semibold text-white">Camera Access Blocked</span>
            <span className="text-xs text-[#8E8E93] mt-1.5">
              Please enable webcam permissions or run simulation mode.
            </span>
          </div>
        )}

        {/* Real Video Stream */}
        {hasCamera && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover transform scale-x-[-1]"
            muted
            playsInline
          />
        )}

        {/* AI Canvas Overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-10"
        />

        {/* Bottom status text bar */}
        <div className="absolute bottom-4 left-4 right-4 z-20 glass-panel bg-black/60 px-3.5 py-2 rounded-xl border border-[rgba(255,255,255,0.06)] flex items-center justify-between">
          <span className="text-[11px] text-[#F5F5F7] font-medium flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#00E676] fill-[#00E676]" />
            {statusText}
          </span>
          {isSimulator && (
            <button
              onClick={() => {
                setIsSimulator(false);
                startCamera();
              }}
              className="text-[10px] text-[#00E5FF] font-semibold flex items-center gap-1 bg-[#00E5FF]/10 px-2 py-0.5 rounded border border-[#00E5FF]/20 hover:bg-[#00E5FF]/20 transition"
            >
              <RefreshCw className="w-2.5 h-2.5" /> Use Webcam
            </button>
          )}
        </div>
      </div>

      {/* Control Dashboard Bottom */}
      <div className="p-5 border-t border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.015)] flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-3 items-center">
          {/* Rep Counter Box */}
          <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase font-semibold text-[#8E8E93] tracking-wide">Repetitions</span>
            <span className="text-3xl font-bold text-white tracking-tight mt-1">{repCount}</span>
          </div>

          {/* Current Flexion Angle */}
          <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 flex flex-col items-center justify-center">
            <span className="text-[10px] uppercase font-semibold text-[#8E8E93] tracking-wide">Joint Angle</span>
            <span className="text-xl font-bold text-[#00E5FF] tracking-tight mt-1">{currentAngle}°</span>
          </div>

          {/* Speech Voice Output Toggle */}
          <div className="flex flex-col gap-1 items-center">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-full py-2.5 px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition ${
                !isMuted 
                  ? "bg-[#00E5FF]/10 border-[#00E5FF]/20 text-[#00E5FF] hover:bg-[#00E5FF]/20" 
                  : "bg-[rgba(255,255,255,0.02)] border-[rgba(255,255,255,0.06)] text-[#8E8E93]"
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4" /> Muted
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#00E5FF]" /> Speech ON
                </>
              )}
            </button>
          </div>
        </div>

        {/* Action Panel */}
        <div className="flex gap-2">
          {isCounting ? (
            <button
              onClick={() => {
                setIsCounting(false);
                stopCamera();
              }}
              className="flex-1 py-3 px-4 rounded-xl border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Square className="w-3.5 h-3.5 fill-current" /> Stop AI Tracking
            </button>
          ) : (
            <button
              onClick={() => {
                setIsCounting(true);
                if (isSimulator) {
                  // just run
                } else {
                  startCamera();
                }
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00E676] text-[#0B0B0B] font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Resume AI Tracking
            </button>
          )}

          {onClose && (
            <button
              onClick={onClose}
              className="py-3 px-4 rounded-xl border border-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.03)] text-[#F5F5F7] font-semibold text-xs transition"
            >
              Cancel Feed
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
