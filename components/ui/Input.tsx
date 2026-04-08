import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({ label, error, helperText, className = "", ...props }: Props) {
  return (
    <label className="block space-y-1">
      {label ? <span className="text-sm font-medium text-slate-700">{label}</span> : null}
      <input
        className={`w-full rounded-lg border bg-white px-3 py-2 outline-none ring-indigo-500 focus:ring-2 ${error ? "border-red-400" : "border-slate-300"} ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-red-600">{error}</span> : helperText ? <span className="text-xs text-slate-500">{helperText}</span> : null}
    </label>
  );
}
