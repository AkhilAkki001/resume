"use client";

import { useEffect, useRef } from "react";

export default function RainParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      thickness: number;
    }[] = [];
    
    // Create particles
    const particleCount = 120;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 25 + 10, // Length of the raindrop
        speed: Math.random() * 12 + 8, // Speed of falling
        opacity: Math.random() * 0.4 + 0.1, // Semi-transparent
        thickness: Math.random() * 1.5 + 0.5,
      });
    }

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        // Rain falls slightly angled, let's say down and slightly right
        const angle = Math.PI / 2 + 0.1;
        ctx.lineTo(p.x + Math.cos(angle) * p.length, p.y + Math.sin(angle) * p.length);
        
        // Warm bright tint for the rain particles to fit the orange theme
        ctx.strokeStyle = `rgba(255, 237, 213, ${p.opacity})`;
        ctx.lineWidth = p.thickness;
        ctx.lineCap = "round";
        ctx.stroke();

        // Update position
        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed;

        // Reset if off screen
        if (p.y > height + 50 || p.x > width + 50) {
          p.x = Math.random() * width;
          p.y = -50;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}
