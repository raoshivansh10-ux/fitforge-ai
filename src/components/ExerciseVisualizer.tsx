"use client";

import React, { useRef, useEffect } from "react";

interface ExerciseVisualizerProps {
  exerciseId: string;
  exerciseName: string;
  className?: string;
}

export const ExerciseVisualizer: React.FC<ExerciseVisualizerProps> = ({
  exerciseId,
  exerciseName,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    // Set high-DPI scaling
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Helper functions for drawing
    const drawJoint = (cx: number, cy: number, radius = 4, color = "#00E5FF") => {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = color;
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    };

    const drawBone = (x1: number, y1: number, x2: number, y2: number, color = "rgba(255, 255, 255, 0.4)", width = 2) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    const drawBarbell = (bx: number, by: number, barWidth = 100, color = "#F5F5F7") => {
      // Bar
      ctx.beginPath();
      ctx.moveTo(bx - barWidth / 2, by);
      ctx.lineTo(bx + barWidth / 2, by);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.stroke();
      
      // Plates (Left)
      ctx.fillStyle = "#1E1E24";
      ctx.strokeStyle = "#00E5FF";
      ctx.lineWidth = 1;
      
      ctx.fillRect(bx - barWidth / 2 - 8, by - 15, 8, 30);
      ctx.strokeRect(bx - barWidth / 2 - 8, by - 15, 8, 30);
      
      ctx.fillRect(bx - barWidth / 2 - 14, by - 12, 5, 24);
      ctx.strokeRect(bx - barWidth / 2 - 14, by - 12, 5, 24);

      // Plates (Right)
      ctx.fillRect(bx + barWidth / 2, by - 15, 8, 30);
      ctx.strokeRect(bx + barWidth / 2, by - 15, 8, 30);
      
      ctx.fillRect(bx + barWidth / 2 + 9, by - 12, 5, 24);
      ctx.strokeRect(bx + barWidth / 2 + 9, by - 12, 5, 24);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.04;

      // Draw subtle background grid/circle
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.45, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const speedFactor = 1.0;
      const progress = (Math.sin(time * speedFactor) + 1) / 2; // 0 to 1

      // Render based on exercise id
      if (exerciseId === "bench-press" || exerciseId.includes("bench")) {
        // Bench Press Animation (Side view or Front view)
        // Let's do Front View
        const barY = height * 0.35 + progress * (height * 0.25); // moves up & down
        const barX = width / 2;

        // Draw bench
        ctx.fillStyle = "#1C1C1E";
        ctx.fillRect(width / 2 - 40, height * 0.65, 80, 10);
        ctx.fillRect(width / 2 - 3, height * 0.65, 6, height * 0.2);

        // Shoulders (fixed)
        const sLx = width / 2 - 25;
        const sRx = width / 2 + 25;
        const sY = height * 0.6;

        // Head
        ctx.beginPath();
        ctx.arc(width / 2, sY - 15, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#2C2C2E";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();

        // Hands (holding bar)
        const hLx = barX - 25;
        const hRx = barX + 25;
        const hY = barY;

        // Elbows (pushed out to the side as bar goes down)
        // Interpolate elbow position
        const eLx = width / 2 - 45 - (1 - progress) * 10;
        const eRx = width / 2 + 45 + (1 - progress) * 10;
        const eY = sY + (1 - progress) * 15;

        // Draw Skeleton bones
        drawBone(sLx, sY, sRx, sY, "rgba(255,255,255,0.3)", 3); // collar
        drawBone(sLx, sY, eLx, eY, "#00E676", 3); // L Upper Arm (highlight chest/shoulders)
        drawBone(eLx, eY, hLx, hY, "rgba(255,255,255,0.5)", 2.5); // L Forearm
        
        drawBone(sRx, sY, eRx, eY, "#00E676", 3); // R Upper Arm
        drawBone(eRx, eY, hRx, hY, "rgba(255,255,255,0.5)", 2.5); // R Forearm

        // Draw Joints
        drawJoint(sLx, sY, 4, "rgba(255,255,255,0.5)");
        drawJoint(sRx, sY, 4, "rgba(255,255,255,0.5)");
        drawJoint(eLx, eY, 4, "#00E676"); // target muscle joint
        drawJoint(eRx, eY, 4, "#00E676");
        drawJoint(hLx, hY, 3, "#00E5FF");
        drawJoint(hRx, hY, 3, "#00E5FF");

        // Draw Barbell
        drawBarbell(barX, barY, 110);

        // Muscle Tension Indicator text
        ctx.fillStyle = "#8E8E93";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(progress < 0.2 ? "MAX TENSION" : progress > 0.8 ? "LOCKOUT" : "ECCENTRIC", width / 2, height - 15);
      } 
      else if (exerciseId === "barbell-squat" || exerciseId.includes("squat")) {
        // Squat Animation (Side View)
        // Hips, knees, ankles bending
        const startY = height * 0.4;
        const squatDepth = 32 * (1 - progress); // how deep we go

        const ankleX = width / 2 - 20;
        const ankleY = height * 0.75;
        
        // Knee moves forward slightly on squat
        const kneeX = width / 2 - 35 - (1 - progress) * 6;
        const kneeY = ankleY - 45 + squatDepth * 0.5;

        // Hip moves back on squat
        const hipX = width / 2 + 10 - (1 - progress) * 20;
        const hipY = kneeY - 45 + squatDepth * 0.6;

        // Shoulder
        const shoulderX = hipX - 10;
        const shoulderY = hipY - 50;

        // Head
        const headX = shoulderX + 3;
        const headY = shoulderY - 15;

        // Draw floor line
        drawBone(0, ankleY + 2, width, ankleY + 2, "rgba(255, 255, 255, 0.05)", 1.5);

        // Draw Bones
        drawBone(ankleX, ankleY, kneeX, kneeY, "rgba(255, 255, 255, 0.3)", 3); // Shin
        drawBone(kneeX, kneeY, hipX, hipY, "#00E676", 3.5); // Thigh (Quad Focus - highlighted)
        drawBone(hipX, hipY, shoulderX, shoulderY, "rgba(255, 255, 255, 0.4)", 4); // Torso

        // Head circle
        ctx.beginPath();
        ctx.arc(headX, headY, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#2C2C2E";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();

        // Barbell rests on shoulders
        drawBarbell(shoulderX, shoulderY, 90);

        // Draw Joints
        drawJoint(ankleX, ankleY, 4, "rgba(255,255,255,0.4)");
        drawJoint(kneeX, kneeY, 5, "#00E676"); // Quad highlight
        drawJoint(hipX, hipY, 4, "rgba(255,255,255,0.4)");
        drawJoint(shoulderX, shoulderY, 3, "#00E5FF");

        ctx.fillStyle = "#8E8E93";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(progress < 0.25 ? "DEEP SQUAT" : progress > 0.8 ? "STANDING" : "DRIVE", width / 2, height - 15);
      } 
      else if (exerciseId === "bicep-curl" || exerciseId.includes("curl")) {
        // Bicep Curl Animation (Side view)
        const shoulderX = width / 2 - 15;
        const shoulderY = height * 0.35;

        const elbowX = shoulderX;
        const elbowY = shoulderY + 45; // fixed position

        // Forearm angle oscillates
        const angle = -Math.PI / 6 - progress * (Math.PI * 0.7); // flexes up
        const forearmLen = 42;
        const handX = elbowX + forearmLen * Math.cos(angle + Math.PI / 2);
        const handY = elbowY + forearmLen * Math.sin(angle + Math.PI / 2);

        // Body trunk
        const hipX = shoulderX;
        const hipY = shoulderY + 80;

        // Head
        ctx.beginPath();
        ctx.arc(shoulderX, shoulderY - 18, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#2C2C2E";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();

        // Draw skeleton structure
        drawBone(shoulderX, shoulderY, hipX, hipY, "rgba(255,255,255,0.2)", 3.5); // body
        drawBone(shoulderX, shoulderY, elbowX, elbowY, "#00E676", 3.5); // upper arm (bicep highlighted)
        drawBone(elbowX, elbowY, handX, handY, "rgba(255,255,255,0.5)", 2.5); // forearm

        // Dumbbell (held in hand)
        ctx.fillStyle = "#8E8E93";
        ctx.beginPath();
        // bar
        ctx.moveTo(handX - 8, handY);
        ctx.lineTo(handX + 8, handY);
        ctx.strokeStyle = "#F5F5F7";
        ctx.lineWidth = 3;
        ctx.stroke();
        // weights
        ctx.fillRect(handX - 13, handY - 8, 5, 16);
        ctx.fillRect(handX + 8, handY - 8, 5, 16);

        // Joints
        drawJoint(shoulderX, shoulderY, 4, "rgba(255,255,255,0.4)");
        drawJoint(elbowX, elbowY, 4, "#00E676"); // bicep joint
        drawJoint(handX, handY, 3, "#00E5FF");

        ctx.fillStyle = "#8E8E93";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(progress > 0.8 ? "MAX CONTRACTION" : progress < 0.2 ? "STRETCH" : "PUMP", width / 2, height - 15);
      } 
      else if (exerciseId === "deadlift") {
        // Deadlift (Side View) - Hip Hinge movement
        const startY = height * 0.75;
        const hinge = 1 - progress; // hinge factor (0 standing, 1 bent over)

        const ankleX = width / 2 - 15;
        const ankleY = startY;

        // Knee bends slightly
        const kneeX = ankleX - 8 * hinge;
        const kneeY = ankleY - 40 + 5 * hinge;

        // Hip hinges back
        const hipX = kneeX + 22 * hinge + 5;
        const hipY = kneeY - 40 - 8 * hinge;

        // Shoulder hinges down and forward
        const shoulderX = hipX - 35 * hinge - 5;
        const shoulderY = hipY - 48 + 30 * hinge;

        // Head
        const headX = shoulderX + 10 * hinge + 4;
        const headY = shoulderY - 14 + 4 * hinge;

        // Arms hang straight down to grab bar
        const handX = shoulderX + 3 * hinge;
        const handY = shoulderY + 45; // length of arm is ~45

        // Floor line
        drawBone(0, ankleY + 2, width, ankleY + 2, "rgba(255, 255, 255, 0.05)", 1.5);

        // Skeleton
        drawBone(ankleX, ankleY, kneeX, kneeY, "rgba(255, 255, 255, 0.3)", 3); // calf
        drawBone(kneeX, kneeY, hipX, hipY, "rgba(255, 255, 255, 0.35)", 3); // thigh
        drawBone(hipX, hipY, shoulderX, shoulderY, "#00E676", 4); // back/posterior chain (deadlift focus - highlighted)
        drawBone(shoulderX, shoulderY, handX, handY, "rgba(255,255,255,0.4)", 2.5); // arm hanging down

        // Head
        ctx.beginPath();
        ctx.arc(headX, headY, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#2C2C2E";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();

        // Barbell
        drawBarbell(handX, handY, 90);

        // Joints
        drawJoint(ankleX, ankleY, 4, "rgba(255,255,255,0.4)");
        drawJoint(kneeX, kneeY, 4, "rgba(255,255,255,0.4)");
        drawJoint(hipX, hipY, 5, "#00E676"); // Glutes/Hamstrings target
        drawJoint(shoulderX, shoulderY, 3, "#00E5FF");
        drawJoint(handX, handY, 3, "#00E5FF");

        ctx.fillStyle = "#8E8E93";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(progress > 0.8 ? "LOCKOUT" : progress < 0.2 ? "START POSITION" : "PULL", width / 2, height - 15);
      } 
      else {
        // Default animation (Overhead Press Front View)
        const barY = height * 0.45 - progress * (height * 0.25); // moves up & down
        const barX = width / 2;

        const sLx = width / 2 - 25;
        const sRx = width / 2 + 25;
        const sY = height * 0.55;

        // Head
        ctx.beginPath();
        ctx.arc(width / 2, sY - 15, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#2C2C2E";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.stroke();

        // Trunk
        drawBone(sLx, sY, sRx, sY, "rgba(255,255,255,0.3)", 3);
        drawBone(width / 2, sY, width / 2, sY + 50, "rgba(255,255,255,0.2)", 3.5);

        // Hands (holding bar)
        const hLx = barX - 25;
        const hRx = barX + 25;
        const hY = barY;

        // Elbows
        // When bar is down, elbows are below hands. When bar is up, elbows extend.
        const eLx = width / 2 - 38 + progress * 8;
        const eY = sY + 20 - progress * 40;
        const eRx = width / 2 + 38 - progress * 8;

        drawBone(sLx, sY, eLx, eY, "#00E676", 3); // L Upper Arm (highlight shoulders)
        drawBone(eLx, eY, hLx, hY, "rgba(255,255,255,0.4)", 2.5); // L Forearm

        drawBone(sRx, sY, eRx, eY, "#00E676", 3); // R Upper Arm
        drawBone(eRx, eY, hRx, hY, "rgba(255,255,255,0.4)", 2.5); // R Forearm

        // Joints
        drawJoint(sLx, sY, 3, "rgba(255,255,255,0.3)");
        drawJoint(sRx, sY, 3, "rgba(255,255,255,0.3)");
        drawJoint(eLx, eY, 4, "#00E676"); // shoulder/tricep target
        drawJoint(eRx, eY, 4, "#00E676");
        drawJoint(hLx, hY, 3, "#00E5FF");
        drawJoint(hRx, hY, 3, "#00E5FF");

        // Barbell
        drawBarbell(barX, barY, 100);

        ctx.fillStyle = "#8E8E93";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(progress > 0.8 ? "OVERHEAD LOCK" : progress < 0.2 ? "RACKED" : "PRESS", width / 2, height - 15);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [exerciseId, exerciseName]);

  return (
    <div className={`relative bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.05)] rounded-2xl flex flex-col items-center justify-center p-4 ${className}`}>
      <canvas 
        ref={canvasRef} 
        className="w-full aspect-[4/3] max-w-[320px] filter drop-shadow-[0_4px_16px_rgba(0,229,255,0.15)]"
      />
      <div className="absolute top-3 left-3 bg-[#0B0B0B]/70 border border-[rgba(255,255,255,0.06)] px-2.5 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-ping" />
        <span className="text-[10px] font-bold tracking-wider text-[#00E676] uppercase">AI Vector Render</span>
      </div>
    </div>
  );
};
