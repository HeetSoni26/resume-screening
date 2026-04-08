export function SkeletonLoader({ variant = "text" }: { variant?: "text" | "card" | "table-row" | "circle" }) {
  const cls =
    variant === "card"
      ? "h-28 w-full rounded-xl"
      : variant === "table-row"
        ? "h-10 w-full rounded-md"
        : variant === "circle"
          ? "h-10 w-10 rounded-full"
          : "h-4 w-full rounded";
  return <div className={`animate-pulse bg-slate-200 ${cls}`} />;
}
