"use client";
import { Briefcase, TrendingUp, UserCheck, Users } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { Header } from "@/components/dashboard/Header";
import { StatCard } from "@/components/dashboard/StatCard";
import { SkeletonLoader } from "@/components/ui/SkeletonLoader";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

const chart = [{ label: "60-69", value: 8 }, { label: "70-79", value: 18 }, { label: "80-89", value: 12 }, { label: "90+", value: 5 }];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);
  return (
    <div className="space-y-6">
      <Header title="Dashboard" breadcrumbs={["Home", "Dashboard"]} />
      <div className="overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 text-white shadow">
        <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-wider text-indigo-100">HireIQ Workspace</p>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Welcome back. Let&apos;s shortlist top talent faster.</h2>
            <p className="mt-2 max-w-xl text-sm text-indigo-100">Create a role, upload resumes, and get AI-ranked candidates with score breakdowns in minutes.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/dashboard/jobs/new"><Button className="bg-white text-indigo-700 hover:bg-indigo-50">+ Create New Job</Button></Link>
              <Link href="/dashboard/jobs/1"><Button variant="secondary" className="border-white/40 bg-white/10 text-white hover:bg-white/20">Open Screening</Button></Link>
            </div>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur">
            <p className="text-sm text-indigo-100">Today</p>
            <p className="mt-1 text-3xl font-bold">27</p>
            <p className="text-sm text-indigo-100">new resumes processed</p>
            <div className="mt-4 h-2 rounded-full bg-white/20">
              <div className="h-2 w-2/3 rounded-full bg-white" />
            </div>
            <p className="mt-2 text-xs text-indigo-100">67% toward daily target</p>
          </div>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader variant="card" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Briefcase} label="Active Jobs" value={12} change={12} />
          <StatCard icon={Users} label="Total Candidates" value={324} change={8} />
          <StatCard icon={UserCheck} label="Shortlisted" value={76} change={14} />
          <StatCard icon={TrendingUp} label="Avg Match Score" value={82} change={4} />
        </div>
      )}

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold">Recent Jobs</h3>
            <Link href="/dashboard/jobs" className="text-sm text-indigo-600 hover:underline">View all</Link>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-100">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 text-left">Role</th>
                  <th className="px-4 py-3 text-left">Resumes</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-3 font-medium">Frontend Engineer</td>
                  <td className="px-4 py-3">42</td>
                  <td className="px-4 py-3 text-emerald-600">Active</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-3 font-medium">Data Analyst</td>
                  <td className="px-4 py-3">28</td>
                  <td className="px-4 py-3 text-amber-600">In Review</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <h3 className="mb-3 font-semibold">Quick Actions</h3>
          <div className="space-y-2">
            <Link href="/dashboard/jobs/new"><Button className="w-full justify-start">Create Job Posting</Button></Link>
            <Link href="/dashboard/jobs/1"><Button variant="secondary" className="w-full justify-start">Upload & Screen Resumes</Button></Link>
            <Link href="/dashboard/candidates"><Button variant="ghost" className="w-full justify-start">Review Candidates</Button></Link>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-white p-5 shadow-sm"><h3 className="mb-3 font-semibold">Score Distribution</h3><ResponsiveContainer width="100%" height={240}><BarChart data={chart}><XAxis dataKey="label" /><YAxis /><Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
        <div className="rounded-xl border bg-white p-5 shadow-sm"><h3 className="mb-3 font-semibold">Recent Activity</h3><ul className="space-y-3 text-sm text-slate-600"><li className="rounded-lg bg-slate-50 p-3">5 candidates shortlisted for Frontend Engineer.</li><li className="rounded-lg bg-slate-50 p-3">New job posted: Product Designer.</li><li className="rounded-lg bg-slate-50 p-3">Exported candidate report for Data Analyst role.</li></ul></div>
      </div>
    </div>
  );
}
