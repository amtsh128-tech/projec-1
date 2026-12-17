"use client";

import * as React from "react";
import { CheckCircle2, Info, X, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "info" | "warning" | "error";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

const icons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle2 className="size-5 text-[#3ECF8E]" />,
  info: <Info className="size-5 text-[#5B9CFF]" />,
  warning: <AlertTriangle className="size-5 text-[#FFB259]" />,
  error: <AlertTriangle className="size-5 text-[#FF6B81]" />,
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const idRef = React.useRef(0);

  const dismiss = React.useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = React.useCallback(
    (message: string, variant: ToastVariant = "success") => {
      const id = ++idRef.current;
      setToasts((prev) => [...prev, { id, message, variant }]);
      window.setTimeout(() => dismiss(id), 3800);
    },
    [dismiss]
  );

  const value = React.useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed top-5 z-[200] flex w-full max-w-sm flex-col gap-2.5 px-4"
        style={{ insetInlineEnd: "1rem" }}
        aria-live="polite"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "glass-strong pointer-events-auto flex items-start gap-3 rounded-2xl p-4 shadow-float animate-toast-in"
            )}
          >
            <span className="mt-0.5 shrink-0">{icons[item.variant]}</span>
            <p className="flex-1 text-sm font-medium text-text-primary leading-snug">
              {item.message}
            </p>
            <button
              onClick={() => dismiss(item.id)}
              className="rounded-lg p-1 text-text-secondary transition-colors hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10"
              aria-label="Dismiss"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
