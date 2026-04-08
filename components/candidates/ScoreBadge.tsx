"use client";
import { motion } from "framer-motion";

export function ScoreBadge({ score }: { score: number }) {
  const color = score >= 85 ? "stroke-emerald-500" : score >= 70 ? "stroke-blue-500" : score >= 50 ? "stroke-amber-500" : "stroke-red-500";
  const p = Math.max(0, Math.min(100, score));
  return (
    <div className="relative h-12 w-12">
      <svg viewBox="0 0 42 42" className="h-12 w-12 -rotate-90">
        <circle cx="21" cy="21" r="16" className="stroke-slate-200" strokeWidth="4" fill="none" />
        <motion.circle cx="21" cy="21" r="16" className={color} strokeWidth="4" fill="none" strokeDasharray={`${p} ${100 - p}`} initial={{ strokeDasharray: "0 100" }} animate={{ strokeDasharray: `${p} ${100 - p}` }} />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-bold">{score}</span>
    </div>
  );
}
