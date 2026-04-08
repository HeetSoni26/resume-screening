import { NextResponse } from "next/server";
import { screenResume } from "@/lib/groq";
import { calculateFinalScore } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

type ScoreBreakdown = { skills: number; experience: number; education: number; relevance: number };

function clamp(value: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function extractYearsOfExperience(text: string) {
  const matches = text.match(/(\d+)\+?\s*(?:years|yrs|year|yr)\s*(?:of)?\s*experience/gi) ?? [];
  const nums = matches
    .map((m) => Number(m.match(/\d+/)?.[0] ?? 0))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (nums.length > 0) return Math.max(...nums);
  return 0;
}

function educationLevelScore(text: string, required: string) {
  const t = normalize(text);
  const level = t.includes("phd") || t.includes("doctorate")
    ? 4
    : t.includes("master")
      ? 3
      : t.includes("bachelor")
        ? 2
        : t.includes("diploma") || t.includes("associate")
          ? 1
          : 0;
  const requiredLevel = normalize(required).includes("phd")
    ? 4
    : normalize(required).includes("master")
      ? 3
      : normalize(required).includes("bachelor")
        ? 2
        : 1;
  if (level >= requiredLevel) return 90;
  if (level === requiredLevel - 1) return 65;
  return 40;
}

function scoreResume(params: {
  resumeText: string;
  jobDescription: string;
  requiredSkills: string[];
  requiredExperience: number;
  requiredEducation: string;
}) {
  const resume = normalize(params.resumeText);
  const jd = normalize(params.jobDescription);

  const requiredSkills = params.requiredSkills.map((s) => s.trim()).filter(Boolean);
  const matchedSkills = requiredSkills.filter((s) => resume.includes(normalize(s)));
  const missingSkills = requiredSkills.filter((s) => !matchedSkills.includes(s));

  const bonusPool = ["node.js", "aws", "docker", "kubernetes", "postgresql", "graphql", "ci/cd", "leadership"];
  const bonusSkills = bonusPool.filter((s) => resume.includes(normalize(s)));

  const skillCoverage = requiredSkills.length ? matchedSkills.length / requiredSkills.length : 0.5;
  const skillsScore = clamp(Math.round(35 + skillCoverage * 55 + Math.min(10, bonusSkills.length * 2)));

  const candidateYears = extractYearsOfExperience(resume);
  const expRatio = params.requiredExperience > 0 ? candidateYears / params.requiredExperience : 1;
  const experienceScore = clamp(Math.round(40 + Math.min(1.2, expRatio) * 50));

  const educationScore = educationLevelScore(resume, params.requiredEducation);

  const jdKeywords = jd
    .split(/[^a-z0-9+.#-]+/g)
    .filter((w) => w.length >= 4)
    .slice(0, 80);
  const keywordHits = jdKeywords.filter((w) => resume.includes(w)).length;
  const relevanceScore = clamp(Math.round(35 + (jdKeywords.length ? (keywordHits / jdKeywords.length) * 60 : 40)));

  const strengths = [
    matchedSkills.length ? `Matched ${matchedSkills.length} required skills.` : "Resume submitted successfully.",
    candidateYears ? `Shows ${candidateYears}+ years of experience.` : "Experience years not explicitly listed.",
    bonusSkills.length ? `Includes bonus skills: ${bonusSkills.slice(0, 3).join(", ")}.` : "No bonus skills detected.",
  ];
  const weaknesses = [
    missingSkills.length ? `Missing skills: ${missingSkills.slice(0, 4).join(", ")}.` : "No obvious critical skill gaps.",
    candidateYears < params.requiredExperience ? `Experience appears below required ${params.requiredExperience} years.` : "Experience meets role requirement.",
  ];

  return {
    score_breakdown: {
      skills: skillsScore,
      experience: experienceScore,
      education: educationScore,
      relevance: relevanceScore,
    } satisfies ScoreBreakdown,
    summary: `Profile shows ${matchedSkills.length}/${requiredSkills.length || 0} required skills with ${
      candidateYears || 0
    } years detected experience.`,
    strengths,
    weaknesses,
    matched_skills: matchedSkills,
    missing_skills: missingSkills,
    bonus_skills: bonusSkills,
    candidate_experience_years: candidateYears,
  };
}

function toAiShape(local: ReturnType<typeof scoreResume>) {
  return {
    score_breakdown: local.score_breakdown,
    final_score: 0,
    summary: local.summary,
    strengths: local.strengths,
    weaknesses: local.weaknesses,
    matched_skills: local.matched_skills,
    missing_skills: local.missing_skills,
    bonus_skills: local.bonus_skills,
  };
}

export async function POST(req: Request) {
  const body = await req.json() as {
    job_id: string;
    name: string;
    email: string;
    resume_text: string;
    job_description: string;
    skills: string[];
    experience: number;
    education: string;
    weights: { skills: number; experience: number; education: number; relevance: number };
  };

  const local = scoreResume({
    resumeText: body.resume_text ?? "",
    jobDescription: body.job_description ?? "",
    requiredSkills: body.skills ?? [],
    requiredExperience: body.experience ?? 0,
    requiredEducation: body.education ?? "Bachelor",
  });

  let ai = toAiShape(local);
  try {
    const llm = await Promise.race([
      screenResume(body),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 4500)),
    ]);
    const isUsableLlm =
      Boolean(llm) &&
      llm?.summary !== "Unable to parse AI response; using fallback scoring." &&
      !(llm?.score_breakdown.skills === 50 &&
        llm?.score_breakdown.experience === 50 &&
        llm?.score_breakdown.education === 50 &&
        llm?.score_breakdown.relevance === 50);
    if (isUsableLlm && llm) {
      ai = { ...ai, ...llm, score_breakdown: llm.score_breakdown ?? ai.score_breakdown };
    }
  } catch {
    // Keep deterministic local scoring result.
  }

  const final = calculateFinalScore(ai.score_breakdown, body.weights);
  const candidate = {
    job_id: body.job_id,
    name: body.name,
    email: body.email,
    score: final,
    experience: local.candidate_experience_years,
    status: "new",
    summary: ai.summary,
  };
  try {
    await supabase.from("candidates").insert(candidate as never);
  } catch {
    // Keep route functional even without configured DB tables/auth.
  }
  return NextResponse.json({ ...candidate, ai });
}
