"use client";
import { useMemo, useState } from "react";
import { Candidate } from "@/lib/types";
import { Button } from "../ui/Button";
import { ScoreBadge } from "./ScoreBadge";

export function CandidateTable({ candidates }: { candidates: Candidate[] }) {
  const [sort, setSort] = useState<"score" | "name">("score");
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [statuses, setStatuses] = useState<Record<string, Candidate["status"]>>(
    Object.fromEntries(candidates.map((c) => [c.id, c.status])),
  );
  const list = useMemo(
    () => [...candidates].sort((a, b) => (sort === "score" ? b.score - a.score : a.name.localeCompare(b.name))),
    [candidates, sort],
  );
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-slate-50">
          <tr>{["Rank","Name","Email","Score","Experience","Skills","Status","Actions"].map((h) => <th key={h} className="px-3 py-2 text-left">{h}</th>)}</tr>
        </thead>
        <tbody>
          {list.map((c, i) => (
            <tr key={c.id} className="border-t border-slate-100 hover:bg-slate-50" onClick={() => setSelected(c)}>
              <td className="px-3 py-2">{i + 1}</td><td className="px-3 py-2">{c.name}</td><td className="px-3 py-2">{c.email}</td>
              <td className="px-3 py-2"><ScoreBadge score={c.score} /></td><td className="px-3 py-2">{c.experience}y</td><td className="px-3 py-2">{c.skills.join(", ")}</td><td className="px-3 py-2">{statuses[c.id] ?? c.status}</td>
              <td className="space-x-2 px-3 py-2"><Button size="sm" onClick={(e) => { e.stopPropagation(); setStatuses((prev) => ({ ...prev, [c.id]: "shortlisted" })); }}>Shortlist</Button><Button size="sm" variant="danger" onClick={(e) => { e.stopPropagation(); setStatuses((prev) => ({ ...prev, [c.id]: "rejected" })); }}>Reject</Button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between border-t border-slate-100 p-3">
        <span className="text-xs text-slate-500">Sorted by {sort}</span>
        <div className="space-x-2"><Button size="sm" variant="secondary" onClick={() => setSort("score")}>Score</Button><Button size="sm" variant="secondary" onClick={() => setSort("name")}>Name</Button></div>
      </div>
      {selected ? <div className="border-t border-slate-100 p-3 text-sm">Selected: {selected.name}</div> : null}
    </div>
  );
}
