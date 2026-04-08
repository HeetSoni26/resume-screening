import { ReactNode } from "react";

export function Card({
  children,
  header,
  footer,
  padding = "md",
}: {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  padding?: "sm" | "md" | "lg";
}) {
  const pad = padding === "sm" ? "p-4" : padding === "lg" ? "p-8" : "p-6";
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      {header ? <div className="border-b border-slate-100 p-4">{header}</div> : null}
      <div className={pad}>{children}</div>
      {footer ? <div className="border-t border-slate-100 p-4">{footer}</div> : null}
    </div>
  );
}
