export function getScoreColor(score: number): string {
  if (score >= 85) return "text-emerald-600";
  if (score >= 70) return "text-blue-600";
  if (score >= 50) return "text-amber-600";
  return "text-red-600";
}

export function getScoreLabel(score: number): "Excellent" | "Good" | "Average" | "Poor" {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 50) return "Average";
  return "Poor";
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function truncateText(text: string, length: number): string {
  return text.length <= length ? text : `${text.slice(0, length)}...`;
}

export function calculateFinalScore(
  scores: { skills: number; experience: number; education: number; relevance: number },
  weights: { skills: number; experience: number; education: number; relevance: number },
): number {
  const total = weights.skills + weights.experience + weights.education + weights.relevance;
  if (!total) return 0;
  const weighted =
    scores.skills * weights.skills +
    scores.experience * weights.experience +
    scores.education * weights.education +
    scores.relevance * weights.relevance;
  return Math.round(weighted / total);
}
