"use client";

import { useEffect, useRef } from "react";
import Toast from "@/components/common/Toast";
import { useToast } from "@/hooks/useToast";

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    toasts.forEach((toast) => {
      if (timers.current[toast.id]) {
        return;
      }
      timers.current[toast.id] = setTimeout(() => {
        removeToast(toast.id);
        delete timers.current[toast.id];
      }, 3000);
    });

    return () => {
      Object.values(timers.current).forEach((timer) => clearTimeout(timer));
      timers.current = {};
    };
  }, [toasts, removeToast]);

  return (
    <div className="fixed right-6 top-6 z-50 flex w-80 flex-col gap-3">
      {toasts.map((toast) => (
        <Toast key={toast.id} message={toast.message} type={toast.type} isVisible />
      ))}
    </div>
  );
}
