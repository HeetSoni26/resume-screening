"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/dashboard/Header";
import { CandidateTable } from "@/components/candidates/CandidateTable";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Candidate } from "@/lib/types";
import { ScoreBadge } from "@/components/candidates/ScoreBadge";

export default function ResultsPage() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const params = useParams<{ id: string }>();
  const id = params.id;

  useEffect(() => {
    const raw = localStorage.getItem(`hireiq_results_${id}`);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Array<{
      job_id?: string;
      name?: string;
      email?: string;
      score?: number;
      experience?: number;
      summary?: string;
    }>;
    const mapped: Candidate[] = parsed.map((c, idx) => ({
      id: `${idx + 1}`,
      job_id: c.job_id ?? id,
      name: c.name ?? `Candidate ${idx + 1}`,
      email: c.email ?? `candidate${idx + 1}@example.com`,
      score: c.score ?? 50,
      experience: c.experience ?? 0,
      skills: ["React", "TypeScript"],
      status: "new",
      summary: c.summary ?? "No summary available.",
    }));
    setCandidates(mapped);
  }, [id]);

  const filtered = useMemo(
    () => candidates.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())),
    [candidates, search],
  );
  const selected = filtered[0];

  const summary = {
    excellent: filtered.filter((c) => c.score >= 85).length,
    good: filtered.filter((c) => c.score >= 70 && c.score < 85).length,
    average: filtered.filter((c) => c.score >= 50 && c.score < 70).length,
    poor: filtered.filter((c) => c.score < 50).length,
  };

  return (
    <div className="space-y-4">
      <Header title="Screening Results" breadcrumbs={["Dashboard", "Jobs", "Results"]} />

      <div className="grid gap-3 md:grid-cols-4">
        <div className="rounded-xl border bg-emerald-50 p-3">Excellent: {summary.excellent}</div>
        <div className="rounded-xl border bg-blue-50 p-3">Good: {summary.good}</div>
        <div className="rounded-xl border bg-amber-50 p-3">Average: {summary.average}</div>
        <div className="rounded-xl border bg-red-50 p-3">Poor: {summary.poor}</div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          onClick={() => {
            const rows = ["name,email,score,status", ...filtered.map((c) => `${c.name},${c.email},${c.score},${c.status}`)];
            const blob = new Blob([rows.join("\n")], { type: "text/csv" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "screening-results.csv";
            a.click();
            URL.revokeObjectURL(a.href);
          }}
        >
          Export CSV
        </Button>
        <Button>Email Top 10</Button>
        <input className="rounded border px-3 py-2" placeholder="Search candidate" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="rounded border px-3 py-2"><option>Sort by score</option></select>
        <Button variant="ghost" onClick={() => setOpen(true)}>Open Detail Modal</Button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border bg-white p-8 text-center text-slate-600">No screened candidates yet. Go back and run screening first.</div>
      ) : (
        <CandidateTable candidates={filtered} />
      )}

      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="text-xl font-semibold">Candidate Detail</h3>
        {!selected ? (
          <p className="mt-2 text-sm text-slate-600">No candidate selected.</p>
        ) : (
          <div className="mt-3 space-y-3">
            <div className="flex items-center gap-3">
              <ScoreBadge score={selected.score} />
              <div>
                <p className="font-medium">{selected.name}</p>
                <p className="text-sm text-slate-600">{selected.email}</p>
              </div>
            </div>
            <p className="text-sm text-slate-700">{selected.summary}</p>
            <div className="rounded-lg bg-slate-50 p-3 text-sm">
              <p><span className="font-medium">Strengths:</span> Communication, ownership, technical fundamentals.</p>
              <p><span className="font-medium">Weaknesses:</span> Domain depth, system design coverage.</p>
            </div>
            <div className="mt-4 flex gap-2"><Button>Shortlist</Button><Button variant="danger">Reject</Button><Button variant="secondary">Email</Button></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
