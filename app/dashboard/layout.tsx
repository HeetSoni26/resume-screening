"use client";
import { Menu } from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="md:pl-[240px]">
        <div className="border-b border-slate-200 bg-white p-3 md:hidden"><Menu /></div>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
