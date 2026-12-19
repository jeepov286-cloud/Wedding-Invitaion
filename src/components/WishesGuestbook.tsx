"use client";

import React, { useEffect, useState } from "react";
import { Heart, Send } from "lucide-react";
import { WEDDING_CONFIG, type WishItem } from "@/config/wedding";

const STORAGE_KEY = "narak-lisa-wedding-wishes-v1";

export function WishesGuestbook() {
  const [wishes, setWishes] = useState<WishItem[]>(WEDDING_CONFIG.initialWishes);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("Friend");
  const [message, setMessage] = useState("");
  const [burstHearts, setBurstHearts] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: WishItem = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      relation: relation.trim() || "Guest",
      message: message.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    setName("");
    setMessage("");

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    // Trigger celebratory heart burst
    const token = Date.now();
    setBurstHearts((prev) => [...prev, token]);
    window.setTimeout(() => {
      setBurstHearts((prev) => prev.filter((item) => item !== token));
    }, 1400);
  };

  return (
    <div className="relative space-y-5">
      {/* Celebratory heart burst overlay */}
      {burstHearts.map((token) => (
        <div
          key={token}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-24 z-20 -translate-x-1/2"
        >
          <span className="inline-block animate-bounce text-3xl drop-shadow">💖</span>
          <span className="ml-2 inline-block animate-ping text-2xl">🌸</span>
          <span className="ml-2 inline-block animate-bounce text-3xl">💕</span>
        </div>
      ))}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ឈ្មោះរបស់អ្នក (Your Name)"
            required
            className="w-full rounded-xl border border-[#d4af37]/45 bg-white/85 px-4 py-2.5 text-sm text-[#4a192c] placeholder:text-[#a66c82] focus:border-[#d6336c] focus:outline-none focus:ring-2 focus:ring-pink-300/60"
          />
          <select
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            className="w-full rounded-xl border border-[#d4af37]/45 bg-white/85 px-4 py-2.5 text-sm text-[#4a192c] focus:border-[#d6336c] focus:outline-none focus:ring-2 focus:ring-pink-300/60"
          >
            <option value="Friend">មិត្តភក្តិ (Friend)</option>
            <option value="Friend Abroad">មិត្តភក្តិក្រៅប្រទេស (Friend Far Away)</option>
            <option value="Family">សាច់ញាតិ / គ្រួសារ (Family)</option>
            <option value="Colleague">មិត្តរួមការងារ (Colleague)</option>
          </select>
        </div>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="សរសេរពាក្យជូនពរដល់កូនកំលោះ និងកូនក្រមុំ... (Write your wedding wish)"
          rows={3}
          required
          className="w-full resize-none rounded-xl border border-[#d4af37]/45 bg-white/85 px-4 py-2.5 text-sm text-[#4a192c] placeholder:text-[#a66c82] focus:border-[#d6336c] focus:outline-none focus:ring-2 focus:ring-pink-300/60"
        />

        <button
          type="submit"
          className="gradient-pink-pill flex w-full items-center justify-center gap-2 rounded-full border border-[#fff3c4]/70 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(166,30,77,0.28)] transition-transform active:scale-[0.98]"
        >
          <Send className="h-4 w-4" />
          ផ្ញើពាក្យជូនពរ • Send Blessing
        </button>
      </form>

      <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
        {wishes.map((w) => (
          <div
            key={w.id}
            className="rounded-2xl border border-[#d4af37]/35 bg-white/80 p-3.5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9ebb] to-[#d6336c] text-white">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#5b1834]">{w.name}</p>
                  <p className="text-[10px] text-[#9b506b]">{w.relation}</p>
                </div>
              </div>
              <span className="text-[10px] text-[#ad7488]">{w.createdAt}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#5c2b3e] sm:text-sm">{w.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
