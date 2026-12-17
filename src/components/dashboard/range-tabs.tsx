"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DateRange } from "@/types";

const OPTIONS: { value: DateRange; label: string }[] = [
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "all", label: "All time" },
];

/**
 * Dashboard date-range filter. Navigates with `?range=…` so the page stays
 * a server component and the future API layer remains server-side.
 */
export function RangeTabs({ value }: { value: DateRange }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Tabs
      value={value}
      onValueChange={(next) =>
        startTransition(() => router.push(`/dashboard?range=${next}`))
      }
    >
      <TabsList className={isPending ? "opacity-70" : undefined}>
        {OPTIONS.map((option) => (
          <TabsTrigger key={option.value} value={option.value} disabled={isPending}>
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
