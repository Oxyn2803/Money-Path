"use client";

import { useEffect, useRef } from "react";

interface PremiumBackgroundProps {
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
}

export function PremiumBackground({ 
  className = "", 
  intensity = "medium" 
}: PremiumBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const colors = {
      subtle: "rgba(0, 200, 83, 0.05)",
      medium: "rgba(0, 200, 83, 0.08)",
      strong: "rgba(0, 200, 83, 0.12)"
    };

    const createParticles = () => {
      const particles: HTMLElement[] = [];
      const particleCount = intensity === "subtle" ? 8 : intensity === "medium" ? 12 : 18;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        const size = Math.random() * 4 + 2;
        const posX = Math.random();
        const posY = Math.random();
        const delay = Math.random() * 4;
        const duration = Math.random() * 6 + 4;
        
        Object.assign(particle.style, {
          position: "absolute",
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          backgroundColor: colors[intensity],
          left: `${posX * 100}%`,
          top: `${posY * 100}%`,
          opacity: "0",
          animation: `pulse ${duration}s ease-in-out ${delay}s infinite`,
          pointerEvents: "none",
        });
        
        container.appendChild(particle);
        particles.push(particle);
      }

      return particles;
    };

    const particles = createParticles();

    // Floating gradient overlay for premium look
    const gradientOverlay = document.createElement("div");
    Object.assign(gradientOverlay.style, {
      position: "absolute",
      inset: "0",
      background: `radial-gradient(circle at 30% 20%, ${colors[intensity]}50 0%, transparent 40%),
                   radial-gradient(circle at 70% 30%, ${colors[intensity]}40 0%, transparent 35%),
                   radial-gradient(circle at 50% 70%, ${colors[intensity]}30 0%, transparent 30%)`,
      pointerEvents: "none",
      zIndex: "0",
    });
    container.appendChild(gradientOverlay);

    // Gentle parallax effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      gradientOverlay.style.transform = `translate(${x * 2 - 1}px, ${y * 2 - 1}px)`;
      
      particles.forEach((particle, i) => {
        const speed = (i % 3 + 1) * 0.5;
        particle.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      particles.forEach(p => p.remove());
      gradientOverlay.remove();
    };
  }, [intensity]);

  // Add CSS keyframes dynamically
  useEffect(() => {
    const styleId = "premium-background-styles";
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      @keyframes pulse {
        0%, 100% { opacity: 0; transform: scale(0.8); }
        25% { opacity: 0.4; transform: scale(1.2); }
        50% { opacity: 0.6; transform: scale(1.1); }
        75% { opacity: 0.3; transform: scale(1.3); }
      }
    `;
    document.head.appendChild(style);

    return () => {
      const existing = document.getElementById(styleId);
      if (existing) existing.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}