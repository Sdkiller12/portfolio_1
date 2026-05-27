"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface ToastContextType {
  showToast: (message: string, type: "success" | "error" | "info") => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: "success" | "error" | "info") => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[70] flex flex-col gap-3 max-w-md">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="flex items-start gap-3 p-4 rounded-lg shadow-2xl backdrop-blur-sm animate-in slide-in-from-right-5 duration-300"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              border: `1px solid ${
                toast.type === "success"
                  ? "#00E5C0"
                  : toast.type === "error"
                  ? "#ef4444"
                  : "#3b82f6"
              }`,
            }}
          >
            {toast.type === "success" && (
              <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#00E5C0" }} />
            )}
            {toast.type === "error" && (
              <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#ef4444" }} />
            )}
            {toast.type === "info" && (
              <Info className="w-5 h-5 flex-shrink-0" style={{ color: "#3b82f6" }} />
            )}
            <p className="text-sm text-white flex-1">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
