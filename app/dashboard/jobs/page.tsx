"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/dashboard/Header";

const jobs = [{ id: "1", title: "Frontend Engineer", date: "2026-04-07", resumes: 42, status: "active" }];
export default function JobsPage() {
  const [q, setQ] = useState("");
  const list = useMemo(() => jobs.filter((j) => j.title.toLowerCase().includes(q.toLowerCase())), [q]);
  return <div className="space-y-4"><Header title="My Jobs" breadcrumbs={["Dashboard","Jobs"]} /><div className="flex gap-2"><input className="rounded border px-3 py-2" placeholder="Search jobs" value={q} onChange={(e)=>setQ(e.target.value)} /><Link href="/dashboard/jobs/new"><Button>Create New Job</Button></Link></div>{list.length===0?<div className="rounded-xl border bg-white p-8 text-center">No jobs yet. Create your first job.</div>:<div className="grid gap-3">{list.map((j)=><Link key={j.id} href={`/dashboard/jobs/${j.id}`} className="rounded-xl border bg-white p-4"><h3 className="font-semibold">{j.title}</h3><p className="text-sm text-slate-600">{j.date} • {j.resumes} resumes • {j.status}</p></Link>)}</div>}</div>;
}
