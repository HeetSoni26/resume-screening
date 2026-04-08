"use client";
import { Header } from "@/components/dashboard/Header";
import { CandidateTable } from "@/components/candidates/CandidateTable";
import { Candidate } from "@/lib/types";

const mockCandidates: Candidate[] = [
  { id: "1", job_id: "1", name: "Alice Johnson", email: "alice@demo.com", score: 92, experience: 5, skills: ["React", "TypeScript"], status: "new", summary: "Great profile" },
  { id: "2", job_id: "1", name: "David Kim", email: "david@demo.com", score: 84, experience: 4, skills: ["Node", "Postgres"], status: "new", summary: "Strong backend" },
];

export default function CandidatesPage() {
  return (
    <div className="space-y-4">
      <Header title="Candidates" breadcrumbs={["Dashboard", "Candidates"]} />
      <CandidateTable candidates={mockCandidates} />
    </div>
  );
}
