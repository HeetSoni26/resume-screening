import Groq from "groq-sdk";

export interface ResumeWeights {
  skills: number;
  experience: number;
  education: number;
  relevance: number;
}

export interface CandidateScore {
  score_breakdown: ResumeWeights;
  final_score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  matched_skills: string[];
  missing_skills: string[];
  bonus_skills: string[];
}

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? "" });

const fallback: CandidateScore = {
  score_breakdown: { skills: 50, experience: 50, education: 50, relevance: 50 },
  final_score: 50,
  summary: "Unable to parse AI response; using fallback scoring.",
  strengths: [],
  weaknesses: ["Parsing failed"],
  matched_skills: [],
  missing_skills: [],
  bonus_skills: [],
};

export async function screenResume(params: {
  resume_text: string;
  job_description: string;
  skills: string[];
  experience: number;
  education: string;
  weights: ResumeWeights;
}): Promise<CandidateScore> {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama3-70b-8192",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content:
            "You are a resume screening assistant. Return ONLY valid JSON with keys: score_breakdown{skills,experience,education,relevance}, final_score, summary, strengths, weaknesses, matched_skills, missing_skills, bonus_skills.",
        },
        {
          role: "user",
          content: JSON.stringify(params),
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const jsonChunk = raw.match(/\{[\s\S]*\}/)?.[0] ?? "{}";
    const parsed = JSON.parse(jsonChunk) as CandidateScore;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}
