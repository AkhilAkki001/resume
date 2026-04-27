"use client";

import { useEffect, useRef } from "react";

export default function SnowParticles() {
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
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      swayOffset: number;
      swaySpeed: number;
    }[] = [];
    
    // Create snowflakes
    const particleCount = 80;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1, // Snowflake size
        speedY: Math.random() * 1 + 0.5, // Slow fall speed
        speedX: Math.random() * 0.5 - 0.25, // Base horizontal drift
        opacity: Math.random() * 0.5 + 0.2, // Semi-transparent
        swayOffset: Math.random() * Math.PI * 2, // Random start phase
        swaySpeed: Math.random() * 0.02 + 0.01, // Speed of horizontal sway
      });
    }

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        ctx.beginPath();
        
        // Calculate swaying motion
        p.swayOffset += p.swaySpeed;
        const currentX = p.x + Math.sin(p.swayOffset) * 20;

        ctx.arc(currentX, p.y, p.radius, 0, Math.PI * 2);
        
        // Orange tint for the snowflakes: matching the site's accent #ea580c (234, 88, 12)
        ctx.fillStyle = `rgba(234, 88, 12, ${p.opacity})`;
        ctx.fill();

        // Update position
        p.y += p.speedY;
        p.x += p.speedX;

        // Reset if off screen
        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (currentX > width + 20) {
          p.x = -20;
        } else if (currentX < -20) {
          p.x = width + 20;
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
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <canvas
        ref={canvasRef}
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
