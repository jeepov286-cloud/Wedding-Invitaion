"use client";

import React from "react";

interface CornerProps {
  position: "tl" | "tr" | "bl" | "br";
  className?: string;
}

/** Traditional Cambodian kbach-inspired corner flourish SVG */
export function KbachCorner({ position, className = "w-14 h-14" }: CornerProps) {
  const transforms: Record<CornerProps["position"], string> = {
    tl: "",
    tr: "scale(-1, 1)",
    bl: "scale(1, -1)",
    br: "scale(-1, -1)",
  };

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M4 76V26C4 14 14 4 26 4H76"
        stroke="url(#kbachGold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M11 66V28C11 19 19 11 28 11H66"
        stroke="url(#kbachGold)"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      {/* Khmer kbach flame/curl motif */}
      <path
        d="M14 14C20 12 27 15 28 22C29 29 23 32 19 29C15 26 17 20 22 20C25 20 26 23 24 25"
        stroke="url(#kbachGold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M30 8C37 4 46 6 50 12C43 13 38 16 34 21C33 16 32 12 30 8Z"
        fill="url(#kbachGold)"
        fillOpacity="0.82"
      />
      <path
        d="M8 30C4 37 6 46 12 50C13 43 16 38 21 34C16 33 12 32 8 30Z"
        fill="url(#kbachGold)"
        fillOpacity="0.82"
      />
      <circle cx="14" cy="14" r="3" fill="#fff3c4" stroke="#b88a1e" strokeWidth="1" />
      <circle cx="58" cy="11" r="1.8" fill="#d4af37" />
      <circle cx="11" cy="58" r="1.8" fill="#d4af37" />
      <defs>
        <linearGradient id="kbachGold" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff1c2" />
          <stop offset="0.45" stopColor="#d4af37" />
          <stop offset="1" stopColor="#a67c00" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Khmer golden lotus flower divider */
export function LotusDivider({ className = "w-full max-w-[260px] mx-auto" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#d4af37] to-[#d4af37]" />
      <svg viewBox="0 0 64 36" className="w-12 h-7 shrink-0" fill="none">
        {/* Outer petals */}
        <path
          d="M32 30C20 30 8 24 4 15C13 15 21 20 27 26"
          fill="url(#lotusPink)"
          stroke="#b88a1e"
          strokeWidth="1"
        />
        <path
          d="M32 30C44 30 56 24 60 15C51 15 43 20 37 26"
          fill="url(#lotusPink)"
          stroke="#b88a1e"
          strokeWidth="1"
        />
        {/* Mid petals */}
        <path
          d="M32 30C22 25 16 16 17 7C24 10 29 17 32 25"
          fill="url(#lotusGold)"
          stroke="#a67c00"
          strokeWidth="1"
        />
        <path
          d="M32 30C42 25 48 16 47 7C40 10 35 17 32 25"
          fill="url(#lotusGold)"
          stroke="#a67c00"
          strokeWidth="1"
        />
        {/* Center sacred lotus petal */}
        <path
          d="M32 30C25 22 26 10 32 3C38 10 39 22 32 30Z"
          fill="url(#lotusCenter)"
          stroke="#a67c00"
          strokeWidth="1.1"
        />
        <circle cx="32" cy="30" r="2.2" fill="#d4af37" />
        <defs>
          <linearGradient id="lotusPink" x1="32" y1="30" x2="32" y2="10" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff7aa2" />
            <stop offset="1" stopColor="#ffe1ec" />
          </linearGradient>
          <linearGradient id="lotusGold" x1="32" y1="30" x2="32" y2="5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d4af37" />
            <stop offset="1" stopColor="#fff3c4" />
          </linearGradient>
          <linearGradient id="lotusCenter" x1="32" y1="3" x2="32" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff7dd" />
            <stop offset="0.55" stopColor="#ff9ebb" />
            <stop offset="1" stopColor="#c9184a" />
          </linearGradient>
        </defs>
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#d4af37] to-[#d4af37]" />
    </div>
  );
}

/** Ornamental golden seal for the cover envelope button */
export function KhmerLotusCrest({ monogram = "N & L" }: { monogram?: string }) {
  return (
    <div className="relative flex items-center justify-center w-32 h-32">
      <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff3c4" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="1" stopColor="#9c7200" />
          </linearGradient>
          <radialGradient id="crestInner" cx="50%" cy="40%" r="60%">
            <stop stopColor="#ff8fb3" />
            <stop offset="0.6" stopColor="#d6336c" />
            <stop offset="1" stopColor="#8c123c" />
          </radialGradient>
        </defs>
        {/* Outer Scalloped Lotus Ring */}
        <circle cx="60" cy="60" r="56" fill="none" stroke="url(#crestGold)" strokeWidth="1.5" strokeDasharray="4 4" />
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="60"
            cy="12"
            rx="5"
            ry="10"
            fill="url(#crestGold)"
            fillOpacity="0.82"
            transform={`rotate(${i * 30} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="42" fill="url(#crestInner)" stroke="url(#crestGold)" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="36" fill="none" stroke="#fff3c4" strokeWidth="0.9" strokeOpacity="0.7" />
      </svg>
      <span className="absolute font-script text-2xl sm:text-3xl text-[#fff6dc] tracking-wide drop-shadow">
        {monogram}
      </span>
    </div>
  );
}
