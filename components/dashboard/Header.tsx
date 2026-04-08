"use client";
import { Bell } from "lucide-react";

export function Header({ title, breadcrumbs = [] }: { title: string; breadcrumbs?: string[] }) {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div>
        <div className="text-xs text-slate-500">{breadcrumbs.join(" / ")}</div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-slate-200 p-2"><Bell className="h-4 w-4" /></button>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-indigo-100" />
          <select className="rounded border border-slate-200 px-2 py-1 text-sm"><option>My Account</option></select>
        </div>
      </div>
    </header>
  );
}
