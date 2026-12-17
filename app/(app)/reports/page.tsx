"use client";

import * as React from "react";
import {
  FileText,
  Download,
  Plus,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  BarChart3,
  Users,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/shared/badges";
import { cn } from "@/lib/utils";

const reports = [
  {
    id: "r1",
    titleKey: "reports.weeklySummary",
    icon: TrendingUp,
    gradient: "from-[#7866FF] to-[#5B9CFF]",
    completion: 92,
    open: 14,
    resolution: 2.4,
    updatedDays: 1,
  },
  {
    id: "r2",
    titleKey: "reports.monthlySummary",
    icon: BarChart3,
    gradient: "from-[#54D6E8] to-[#5B9CFF]",
    completion: 87,
    open: 38,
    resolution: 3.1,
    updatedDays: 3,
  },
  {
    id: "r3",
    titleKey: "reports.quarterlyReview",
    icon: FileText,
    gradient: "from-[#A99AFF] to-[#7866FF]",
    completion: 81,
    open: 96,
    resolution: 3.8,
    updatedDays: 12,
  },
  {
    id: "r4",
    titleKey: "reports.teamWorkload",
    icon: Users,
    gradient: "from-[#FF8A9B] to-[#A99AFF]",
    completion: 76,
    open: 52,
    resolution: 4.2,
    updatedDays: 5,
  },
];

export default function ReportsPage() {
  const { t, formatNumber, formatDate } = usePreferences();
  const { toast } = useToast();

  return (
    <div>
      <PageHeader
        title={t("reports.title")}
        subtitle={t("reports.subtitle")}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => toast(t("reports.exported"), "success")}
            >
              <Download />
              {t("reports.export")}
            </Button>
            <Button onClick={() => toast(t("reports.exported"), "success")}>
              <Plus />
              {t("reports.generate")}
            </Button>
          </>
        }
      />

      {/* Highlight strip */}
      <div className="glass-card mb-6 grid grid-cols-1 gap-6 p-6 sm:grid-cols-3 animate-slide-up">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-glow-primary">
            <CheckCircle2 className="size-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-text-secondary">{t("reports.completionRate")}</p>
            <p className="text-2xl font-bold text-text-primary tabular-nums">86%</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-cyan text-white shadow-glow-blue">
            <FileText className="size-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-text-secondary">{t("reports.openTasks")}</p>
            <p className="text-2xl font-bold text-text-primary tabular-nums">
              {formatNumber(200)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-mint text-white shadow-[0_8px_28px_rgba(62,207,142,0.35)]">
            <Clock className="size-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-text-secondary">{t("reports.avgResolution")}</p>
            <p className="text-2xl font-bold text-text-primary tabular-nums">
              3.2 {t("reports.days")}
            </p>
          </div>
        </div>
      </div>

      {/* Report cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {reports.map((report, i) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              className={cn("glass-card glass-hover group p-6 animate-slide-up", `stagger-${i + 1}`)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-shadow duration-500 group-hover:shadow-xl",
                      report.gradient
                    )}
                  >
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">
                      {t(report.titleKey)}
                    </h3>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {t("reports.lastUpdated")}:{" "}
                      {formatDate(new Date(Date.now() - report.updatedDays * 86400000), {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <button
                  className="rounded-xl p-2 text-text-secondary opacity-0 transition-all hover:bg-white/50 hover:text-primary dark:hover:bg-white/10 group-hover:opacity-100"
                  onClick={() => toast(t("reports.exported"), "success")}
                  aria-label={t("reports.download")}
                >
                  <Download className="size-4" />
                </button>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-text-secondary">
                    {t("reports.completionRate")}
                  </span>
                  <span className="text-xs font-bold text-primary tabular-nums">
                    {report.completion}%
                  </span>
                </div>
                <ProgressBar value={report.completion} />
              </div>

              <div className="mt-5 flex items-center gap-6 border-t border-glass-line pt-4">
                <div>
                  <p className="text-[11px] text-text-secondary">{t("reports.openTasks")}</p>
                  <p className="mt-0.5 text-sm font-bold text-text-primary tabular-nums">
                    {formatNumber(report.open)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-text-secondary">{t("reports.avgResolution")}</p>
                  <p className="mt-0.5 text-sm font-bold text-text-primary tabular-nums">
                    {report.resolution} {t("reports.days")}
                  </p>
                </div>
                <button className="ms-auto inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10">
                  {t("reports.viewReport")}
                  <ArrowRight className="size-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
