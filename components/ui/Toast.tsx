"use client";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";

type ToastType = "success" | "error" | "warning" | "info";
interface ToastItem { id: string; message: string; type: ToastType }
const ToastContext = createContext<{ show: (message: string, type?: ToastType) => void }>({ show: () => undefined });
const styles: Record<ToastType, string> = { success: "bg-emerald-600", error: "bg-red-600", warning: "bg-amber-600", info: "bg-blue-600" };

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const value = useMemo(() => ({
    show: (message: string, type: ToastType = "info") => {
      const id = crypto.randomUUID();
      setToasts((t) => [...t, { id, message, type }]);
      setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
    },
  }), []);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[60] space-y-2">
        {toasts.map((t) => (
          <div key={t.id} className={`rounded-lg px-4 py-2 text-sm text-white shadow ${styles[t.type]}`}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
