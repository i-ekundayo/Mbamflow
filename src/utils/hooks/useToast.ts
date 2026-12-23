"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ToastType = "success" | "error" | "warning";

export type ToastData = {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
};

export function useToast() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  // Store timeout IDs so we can clear them when necessary.
  const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const hideToast = useCallback((id: number) => {
    // Clear the toast's timer if it still exists.
    const timer = timers.current.get(id);

    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    // Remove only the selected toast.
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "success", duration = 3000) => {
      const id = Date.now() + Math.random();

      const newToast: ToastData = {
        id,
        message,
        type,
        duration,
      };

      setToasts((prev) => [...prev, newToast]);

      // Automatically dismiss this particular toast.
      const timer = setTimeout(() => {
        hideToast(id);
      }, duration);

      timers.current.set(id, timer);
    },
    [hideToast],
  );

  // Clear all remaining timers when the component unmounts.
  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => clearTimeout(timer));
      timers.current.clear();
    };
  }, []);

  return {
    toasts,
    showToast,
    hideToast,
  };
}
