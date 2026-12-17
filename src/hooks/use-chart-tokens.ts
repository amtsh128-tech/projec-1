"use client";

import * as React from "react";

import { CHART } from "@/lib/task-meta";

/**
 * Reads the design-system CSS variables as concrete hex strings so chart
 * libraries (Recharts) can consume them — SVG presentation attributes do
 * not resolve `var()`.
 *
 * Implemented with `useSyncExternalStore`: the DOM (document element class,
 * mutated by the theme provider) is the external system, and snapshots are
 * memoized per class string so the store stays referentially stable.
 */
export interface ChartTokens {
  border: string;
  mutedForeground: string;
  foreground: string;
  popover: string;
  popoverForeground: string;
  /** Grid line color derived from the border token. */
  grid: string;
}

const DARK_FALLBACK: ChartTokens = {
  border: "#2B2B3D",
  mutedForeground: "#9797AD",
  foreground: "#ECECF3",
  popover: "#1B1B2A",
  popoverForeground: "#ECECF3",
  grid: "rgba(148, 148, 173, 0.16)",
};

function readTokens(): ChartTokens {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    border: read("--border", DARK_FALLBACK.border),
    mutedForeground: read("--muted-foreground", DARK_FALLBACK.mutedForeground),
    foreground: read("--foreground", DARK_FALLBACK.foreground),
    popover: read("--popover", DARK_FALLBACK.popover),
    popoverForeground: read("--popover-foreground", DARK_FALLBACK.popoverForeground),
    grid: DARK_FALLBACK.grid,
  };
}

/** Snapshot cache — invalidated whenever <html> class changes (theme switch). */
let cached: { key: string; tokens: ChartTokens } | null = null;

function getSnapshot(): ChartTokens {
  const key = document.documentElement.className;
  if (cached && cached.key === key) return cached.tokens;
  const tokens = readTokens();
  cached = { key, tokens };
  return tokens;
}

function subscribe(onStoreChange: () => void): () => void {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export function useChartTokens(): ChartTokens {
  return React.useSyncExternalStore(subscribe, getSnapshot, () => DARK_FALLBACK);
}

export { CHART };
