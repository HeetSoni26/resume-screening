"use client";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

export function StatCard({ icon: Icon, label, value, change }: { icon: LucideIcon; label: string; value: number; change: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setDisplay((v) => (v < value ? v + Math.ceil(value / 20) : value)), 25);
    return () => clearInterval(id);
  }, [value]);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between"><Icon className="h-5 w-5 text-indigo-600" /><span className={change >= 0 ? "text-emerald-600" : "text-red-600"}>{change}%</span></div>
      <div className="text-sm text-slate-500">{label}</div>
      <div className="text-2xl font-bold">{display}</div>
    </motion.div>
  );
}
