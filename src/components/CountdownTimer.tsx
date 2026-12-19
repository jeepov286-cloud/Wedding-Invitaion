"use client";

import React, { useEffect, useState } from "react";
import { WEDDING_CONFIG } from "@/config/wedding";

function toKhmerDigits(num: number): string {
  const digits = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
  return String(num)
    .padStart(2, "0")
    .split("")
    .map((ch) => digits[Number(ch)] ?? ch)
    .join("");
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    reached: boolean;
  } | null>(null);

  useEffect(() => {
    const target = new Date(WEDDING_CONFIG.date.isoTarget).getTime();

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, reached: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        reached: false,
      });
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft?.reached) {
    return (
      <div className="rounded-2xl border border-[#d4af37]/60 bg-gradient-to-r from-pink-100/90 via-[#fff7ea]/95 to-pink-100/90 px-4 py-5 text-center shadow-inner">
        <p className="font-moul text-base text-[#b5174b]">
          រីករាយថ្ងៃអាពាហ៍ពិពាហ៍! 💕
        </p>
        <p className="mt-1 text-xs text-[#7b3b52]">Today is our joyful wedding celebration</p>
      </div>
    );
  }

  const units = [
    { labelKh: "ថ្ងៃ", labelEn: "Days", value: timeLeft ? toKhmerDigits(timeLeft.days) : "--" },
    { labelKh: "ម៉ោង", labelEn: "Hours", value: timeLeft ? toKhmerDigits(timeLeft.hours) : "--" },
    { labelKh: "នាទី", labelEn: "Mins", value: timeLeft ? toKhmerDigits(timeLeft.minutes) : "--" },
    { labelKh: "វិនាទី", labelEn: "Secs", value: timeLeft ? toKhmerDigits(timeLeft.seconds) : "--" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
      {units.map((u) => (
        <div
          key={u.labelEn}
          className="relative overflow-hidden rounded-2xl border border-[#d4af37]/50 bg-gradient-to-b from-[#fffaf7] to-[#ffdde9] px-1.5 py-3 text-center shadow-[0_8px_20px_rgba(166,30,77,0.12)]"
        >
          <span className="block font-moul text-xl sm:text-2xl text-[#b5174b] leading-tight">
            {u.value}
          </span>
          <span className="mt-1 block text-[11px] font-semibold text-[#6b2440]">
            {u.labelKh}
          </span>
          <span className="block text-[9px] uppercase tracking-wider text-[#9c536d]">
            {u.labelEn}
          </span>
        </div>
      ))}
    </div>
  );
}
