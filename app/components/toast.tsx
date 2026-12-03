"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";

const ToastContext = createContext<(msg: string) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

/* iOS HUD-style toast, shown at the top centre */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((msg: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ id: Date.now(), msg });
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {toast && (
        <div className="fixed top-4 inset-x-0 z-[80] flex justify-center pointer-events-none px-4" role="status">
          <div
            key={toast.id}
            className="animate-toast-in flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-primary/90 backdrop-blur-xl text-white text-[14px] font-medium shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
          >
            <span className="w-7 h-7 rounded-full bg-ios-green flex items-center justify-center shrink-0">
              <Check size={15} strokeWidth={3} />
            </span>
            {toast.msg}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}
