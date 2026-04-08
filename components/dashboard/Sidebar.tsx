"use client";
import { BarChart3, Briefcase, Brain, LayoutDashboard, Settings, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/Button";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/jobs", label: "My Jobs", icon: Briefcase },
  { href: "/dashboard/candidates", label: "Candidates", icon: Users },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-[240px] border-r border-slate-200 bg-white p-4 md:block">
      <div className="mb-8 flex items-center gap-2 text-xl font-bold text-indigo-600"><Brain /> HireIQ</div>
      <nav className="space-y-2">
        {links.map((l) => {
          const Icon = l.icon;
          const active = pathname === l.href;
          return (
            <Link key={l.href} href={l.href} className={`flex items-center gap-2 rounded-lg px-3 py-2 ${active ? "bg-indigo-100 text-indigo-700" : "text-slate-600 hover:bg-slate-100"}`}>
              <Icon className="h-4 w-4" /> {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-slate-200 p-3">
        <div className="text-sm font-medium">John Recruiter</div>
        <Link href="/">
          <Button variant="ghost" className="mt-2 w-full">Back to Home</Button>
        </Link>
      </div>
    </aside>
  );
}
