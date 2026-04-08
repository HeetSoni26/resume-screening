export interface JobPosting {
  id: string;
  title: string;
  company: string;
  department: string;
  description: string;
  skills: string[];
  experience: number;
  education: string;
  status: "draft" | "active" | "closed";
  created_at: string;
}

export interface Candidate {
  id: string;
  job_id: string;
  name: string;
  email: string;
  score: number;
  experience: number;
  skills: string[];
  status: "new" | "shortlisted" | "rejected";
  summary: string;
}

export interface ScreeningResult {
  candidate_id: string;
  final_score: number;
  score_breakdown: Record<string, number>;
  strengths: string[];
  weaknesses: string[];
}

export interface UserProfile {
  id: string;
  full_name: string;
  company: string;
  email: string;
}

export interface DashboardStats {
  total_jobs: number;
  total_candidates: number;
  shortlisted: number;
  avg_score: number;
}

export interface ChartData {
  label: string;
  value: number;
}
