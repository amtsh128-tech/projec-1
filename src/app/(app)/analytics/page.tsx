import type { Metadata } from "next";
import { BarChart3 } from "lucide-react";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <PlaceholderPage
      icon={BarChart3}
      title="Analytics"
      description="Understand your productivity with reports, trends and exports."
      phase="Phase 6"
      features={[
        "Completion & productivity reports",
        "Weekly and monthly trends",
        "Priority & status distribution",
        "Overdue analysis",
        "Activity history",
        "CSV and PDF export",
      ]}
    />
  );
}
