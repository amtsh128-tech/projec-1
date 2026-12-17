"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

/**
 * Toast notifications (spec: "Toast notifications").
 * Wraps sonner with TaskFlow theme defaults.
 */
export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      richColors
      closeButton
      offset={16}
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-card group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        },
      }}
      {...props}
    />
  );
}
