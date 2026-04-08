import { ReactNode } from "react";

const map = {
  green: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue-100 text-blue-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
  purple: "bg-purple-100 text-purple-700",
} as const;

export function Badge({ children, color = "blue" }: { children: ReactNode; color?: keyof typeof map }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${map[color]}`}>{children}</span>;
}
