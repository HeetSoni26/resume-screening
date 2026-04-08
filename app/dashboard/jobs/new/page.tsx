"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/dashboard/Header";
import { Button } from "@/components/ui/Button";

export default function NewJobPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "",
    company: "",
    department: "",
    type: "Full-time",
    description: "",
    skills: "",
    experience: 2,
    education: "Bachelor",
    weights: { skills: 40, experience: 30, education: 20, relevance: 10 },
    minScore: 70,
    autoEmail: true,
  });
  const total = Object.values(form.weights).reduce((a, b) => a + b, 0);
  return (
    <div className="space-y-4">
      <Header title="Create Job" breadcrumbs={["Dashboard", "Jobs", "New"]} />
      <div className="h-2 rounded bg-slate-200"><div className="h-2 rounded bg-indigo-600" style={{ width: `${(step / 3) * 100}%` }} /></div>
      <div className="rounded-xl border bg-white p-4">
        {step === 1 ? (
          <div className="grid gap-3 md:grid-cols-2">
            <input className="rounded border p-2" placeholder="Job Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <input className="rounded border p-2" placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <input className="rounded border p-2" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
            <input className="rounded border p-2" placeholder="Job Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
          </div>
        ) : null}
        {step === 2 ? (
          <div className="space-y-3">
            <textarea className="w-full rounded border p-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <input className="w-full rounded border p-2" placeholder="Skills (comma-separated)" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
          </div>
        ) : null}
        {step === 3 ? (
          <div className="space-y-3">
            <p>Weight total: {total}%</p>
            <input type="range" min={0} max={100} value={form.minScore} onChange={(e) => setForm({ ...form, minScore: Number(e.target.value) })} />
            <label><input type="checkbox" checked={form.autoEmail} onChange={(e) => setForm({ ...form, autoEmail: e.target.checked })} className="mr-2" />Auto-email</label>
          </div>
        ) : null}
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setStep((s) => Math.max(1, s - 1))}>Back</Button>
        {step < 3 ? (
          <Button onClick={() => setStep((s) => Math.min(3, s + 1))}>Next</Button>
        ) : (
          <Button
            onClick={async () => {
              const payload = {
                ...form,
                skills: form.skills.split(",").map((x) => x.trim()).filter(Boolean),
              };
              localStorage.setItem("hireiq_last_job", JSON.stringify(payload));
              router.push("/dashboard/jobs/1");
            }}
          >
            Submit
          </Button>
        )}
      </div>
    </div>
  );
}
