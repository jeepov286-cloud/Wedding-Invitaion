"use client";

import React from "react";

interface ButterflyProps {
  className?: string;
  size?: number;
  variant?: "pink" | "gold" | "rose";
  slow?: boolean;
}

/** Lightweight animated SVG butterfly with flapping 3D wings */
export function AnimatedButterfly({
  className = "",
  size = 44,
  variant = "pink",
  slow = false,
}: ButterflyProps) {
  const palettes = {
    pink: { outer: "#ff7aa2", mid: "#ffc2d8", glow: "#fff0f6", vein: "#c9184a" },
    gold: { outer: "#f5c451", mid: "#ffe8a3", glow: "#fff9e6", vein: "#a67c00" },
    rose: { outer: "#e64980", mid: "#ff9ebb", glow: "#ffe6ef", vein: "#8f1340" },
  };
  const c = palettes[variant];
  const gid = `bf-${variant}`;

  return (
    <svg
      width={size}
      height={size * 0.85}
      viewBox="0 0 64 54"
      fill="none"
      aria-hidden="true"
      className={`overflow-visible drop-shadow-[0_4px_10px_rgba(201,24,74,0.28)] ${
        slow ? "butterfly-slow" : ""
      } ${className}`}
      style={{ perspective: "260px" }}
    >
      <defs>
        <radialGradient id={`${gid}-w`} cx="40%" cy="35%" r="70%">
          <stop stopColor={c.glow} />
          <stop offset="0.5" stopColor={c.mid} />
          <stop offset="1" stopColor={c.outer} />
        </radialGradient>
      </defs>

      {/* Left Wing */}
      <g className="butterfly-wing-left">
        <path
          d="M31 24C24 8 6 2 4 16C2 25 14 29 30 27"
          fill={`url(#${gid}-w)`}
          stroke={c.vein}
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <path
          d="M30 27C16 28 8 36 12 44C17 51 28 43 31 32"
          fill={`url(#${gid}-w)`}
          stroke={c.vein}
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />
        <circle cx="14" cy="15" r="2" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="19" cy="39" r="1.5" fill="#fff6cc" fillOpacity="0.8" />
      </g>

      {/* Right Wing */}
      <g className="butterfly-wing-right">
        <path
          d="M33 24C40 8 58 2 60 16C62 25 50 29 34 27"
          fill={`url(#${gid}-w)`}
          stroke={c.vein}
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        <path
          d="M34 27C48 28 56 36 52 44C47 51 36 43 33 32"
          fill={`url(#${gid}-w)`}
          stroke={c.vein}
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />
        <circle cx="50" cy="15" r="2" fill="#ffffff" fillOpacity="0.7" />
        <circle cx="45" cy="39" r="1.5" fill="#fff6cc" fillOpacity="0.8" />
      </g>

      {/* Body & Antennae */}
      <ellipse cx="32" cy="28" rx="1.9" ry="9" fill={c.vein} />
      <path d="M31 19C29 14 26 11 24 10" stroke={c.vein} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M33 19C35 14 38 11 40 10" stroke={c.vein} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

/** Soft glowing heart SVG for floating particles */
export function GlowingHeart({ size = 20, className = "", color = "#ff7aa2" }: { size?: number; className?: string; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={color}
      />
    </svg>
  );
}

/** Delicate pink lotus petal particle */
export function LotusPetal({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 1.3}
      viewBox="0 0 20 26"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 1C17 7 19 16 10 25C1 16 3 7 10 1Z"
        fill="url(#petalGrad)"
        fillOpacity="0.88"
      />
      <defs>
        <linearGradient id="petalGrad" x1="10" y1="1" x2="10" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff0f5" />
          <stop offset="0.55" stopColor="#ff9ebb" />
          <stop offset="1" stopColor="#e64980" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Fixed deterministic positions so SSR & client never hit hydration mismatches
const AMBIENT_ITEMS = [
  { left: "6%", type: "petal", size: 16, dur: "11s", delay: "0s", dx: "34px", rot: "220deg" },
  { left: "16%", type: "heart", size: 14, dur: "13s", delay: "2.2s", dx: "-26px", rot: "45deg", color: "#ff8ab0" },
  { left: "27%", type: "petal", size: 19, dur: "14s", delay: "4.1s", dx: "42px", rot: "290deg" },
  { left: "39%", type: "heart", size: 12, dur: "10.5s", delay: "1.4s", dx: "18px", rot: "-35deg", color: "#ffc2d8" },
  { left: "51%", type: "petal", size: 15, dur: "12.8s", delay: "3.5s", dx: "-38px", rot: "190deg" },
  { left: "64%", type: "heart", size: 17, dur: "15s", delay: "0.7s", dx: "30px", rot: "30deg", color: "#ff6b9a" },
  { left: "75%", type: "petal", size: 18, dur: "11.6s", delay: "5.2s", dx: "-32px", rot: "260deg" },
  { left: "86%", type: "heart", size: 14, dur: "13.2s", delay: "2.8s", dx: "-20px", rot: "-28deg", color: "#f6d57a" },
  { left: "93%", type: "petal", size: 13, dur: "12s", delay: "6s", dx: "-44px", rot: "310deg" },
] as const;

export function AmbientPetalsAndHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {AMBIENT_ITEMS.map((item, idx) => (
        <div
          key={idx}
          className="ambient-float absolute -bottom-10"
          style={
            {
              left: item.left,
              "--drift-dur": item.dur,
              "--drift-delay": item.delay,
              "--drift-x": item.dx,
              "--drift-rot": item.rot,
            } as React.CSSProperties
          }
        >
          {item.type === "petal" ? (
            <LotusPetal size={item.size} />
          ) : (
            <GlowingHeart size={item.size} color={item.color} className="drop-shadow-[0_0_8px_rgba(255,122,162,0.6)]" />
          )}
        </div>
      ))}
    </div>
  );
}
