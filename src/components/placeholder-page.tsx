import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface PlaceholderPageProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Implementation phase that will replace this placeholder. */
  phase: string;
  /** Bullet list of what this page will contain. */
  features: string[];
}

/**
 * Honest interim state for routes whose implementation phase hasn't landed
 * yet. Every element links or navigates somewhere real — no dead buttons.
 */
export function PlaceholderPage({
  icon: Icon,
  title,
  description,
  phase,
  features,
}: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-2xl py-8">
      <Card className="overflow-hidden">
        <CardHeader className="items-center space-y-3 border-b bg-muted/40 pb-8 pt-10 text-center">
          <span
            className="flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary"
            aria-hidden
          >
            <Icon className="size-7" />
          </span>
          <div className="space-y-1.5">
            <div className="flex items-center justify-center gap-2">
              <CardTitle className="text-xl">{title}</CardTitle>
              <Badge variant="secondary">{phase}</Badge>
            </div>
            <CardDescription className="max-w-md">{description}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-6 pb-8 pt-6">
          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="mb-2 text-sm font-semibold">What&apos;s coming here</p>
            <ul className="grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-primary/60"
                    aria-hidden
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild className="self-start">
            <Link href="/dashboard">
              <ArrowLeft aria-hidden />
              Back to dashboard
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
