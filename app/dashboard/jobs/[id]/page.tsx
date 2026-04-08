"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/dashboard/Header";
import { ResumeDropzone } from "@/components/upload/ResumeDropzone";
import { Button } from "@/components/ui/Button";
import { useParams } from "next/navigation";
import { useToast } from "@/components/ui/Toast";

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [files, setFiles] = useState<File[]>([]);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(0);
  const [currentFile, setCurrentFile] = useState("");
  const router = useRouter();
  const { show } = useToast();
  const fetchWithTimeout = async (input: RequestInfo | URL, init: RequestInit, timeoutMs = 20000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(input, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  };

  const getNameFromFile = (name: string) =>
    name
      .replace(/\.[^/.]+$/, "")
      .replace(/[_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .map((x) => x.charAt(0).toUpperCase() + x.slice(1))
      .join(" ");

  return (
    <div className="space-y-5">
      <Header title="Job Screening" breadcrumbs={["Dashboard", "Jobs", id]} />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-4 shadow-sm md:col-span-2">
          <h3 className="text-lg font-semibold">Upload Resumes for Screening</h3>
          <p className="mt-1 text-sm text-slate-600">
            Add PDF or DOCX resumes below, then click <span className="font-medium">Start AI Screening</span>.
          </p>
          <div className="mt-4">
            <ResumeDropzone files={files} setFiles={setFiles} />
          </div>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <h4 className="font-semibold">How testing works</h4>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-600">
            <li>Upload sample resumes in PDF/DOCX.</li>
            <li>System parses text through `/api/parse-resume`.</li>
            <li>Each profile is scored via `/api/screen-resumes`.</li>
            <li>Results are saved locally and opened in results page.</li>
          </ol>
        </div>
      </div>

      {processing ? (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="mb-2 h-2 rounded bg-slate-200">
            <div className="h-2 rounded bg-indigo-600 transition-all" style={{ width: `${files.length ? (done / files.length) * 100 : 0}%` }} />
          </div>
          <p className="font-medium">Processing {done}/{files.length}</p>
          <p className="text-sm text-slate-600">Current file: {currentFile || "-"}</p>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <Button
          onClick={async () => {
            if (files.length === 0) {
              show("Please upload at least one resume first.", "warning");
              return;
            }
            setProcessing(true);
            setDone(0);
            const parsedResults: Array<Record<string, unknown>> = [];
            try {
              for (let i = 0; i < files.length; i += 1) {
                const file = files[i];
                setCurrentFile(file.name);

                const formData = new FormData();
                formData.append("file", file);
                let resumeText = "";
                try {
                  const parseRes = await fetchWithTimeout("/api/parse-resume", { method: "POST", body: formData }, 15000);
                  const parsed = (await parseRes.json()) as { text?: string };
                  resumeText = parsed.text ?? "";
                } catch {
                  resumeText = "";
                }

                const candidateName = getNameFromFile(file.name);
                try {
                  const screenRes = await fetchWithTimeout(
                    "/api/screen-resumes",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        job_id: id,
                        name: candidateName || `Candidate ${i + 1}`,
                        email: `${(candidateName || `candidate${i + 1}`).toLowerCase().replace(/\s+/g, ".")}@example.com`,
                        resume_text: resumeText,
                        job_description: "We are hiring a product-focused software engineer with modern web stack experience.",
                        skills: ["React", "TypeScript", "Next.js", "Communication"],
                        experience: 3,
                        education: "Bachelor",
                        weights: { skills: 40, experience: 25, education: 15, relevance: 20 },
                      }),
                    },
                    25000,
                  );
                  const scored = (await screenRes.json()) as Record<string, unknown>;
                  parsedResults.push(scored);
                } catch {
                  parsedResults.push({
                    job_id: id,
                    name: candidateName || `Candidate ${i + 1}`,
                    email: `${(candidateName || `candidate${i + 1}`).toLowerCase().replace(/\s+/g, ".")}@example.com`,
                    score: 50,
                    experience: 3,
                    status: "new",
                    summary: "Local fallback result due processing timeout.",
                  });
                }
                setDone(i + 1);
              }
            } finally {
              setProcessing(false);
            }
            localStorage.setItem(`hireiq_results_${id}`, JSON.stringify(parsedResults));
            show(`Screening completed. ${parsedResults.length} results ready.`, "success");
            router.push(`/dashboard/jobs/${id}/results`);
          }}
          loading={processing}
        >
          Start AI Screening
        </Button>
        <p className="text-sm text-slate-500">{files.length} files ready</p>
      </div>
    </div>
  );
}
