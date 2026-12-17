"use client";

import * as React from "react";
import { usePreferences } from "@/lib/i18n";
import { activities } from "@/lib/data";
import { Avatar } from "@/components/ui/avatar";

function relativeTime(minutesAgo: number, t: (k: string) => string) {
  if (minutesAgo < 1) return t("common.justNow");
  if (minutesAgo < 60) return `${minutesAgo} ${t("common.minAgo")}`;
  if (minutesAgo < 120) return t("common.hourAgo");
  if (minutesAgo < 1440) return `${Math.floor(minutesAgo / 60)} ${t("common.hoursAgo")}`;
  return t("common.dayAgo");
}

export function ActivityFeed() {
  const { t } = usePreferences();

  return (
    <div className="glass-card h-full p-6">
      <div>
        <h3 className="text-base font-semibold text-text-primary">{t("activity.title")}</h3>
        <p className="mt-1 text-sm text-text-secondary">{t("activity.sub")}</p>
      </div>

      <ol className="relative mt-6 space-y-5 ps-1">
        {/* Timeline line */}
        <span
          className="absolute bottom-2 top-2 w-px bg-gradient-to-b from-primary/40 via-text-secondary/15 to-transparent"
          style={{ insetInlineStart: "19px" }}
          aria-hidden="true"
        />

        {activities.map((activity, i) => (
          <li
            key={activity.id}
            className="relative flex items-start gap-3.5 animate-fade-in"
            style={{ animationDelay: `${i * 90}ms`, animationFillMode: "both" }}
          >
            <div className="relative shrink-0">
              <Avatar
                initials={activity.user.initials}
                gradient={activity.user.gradient}
                size="sm"
              />
              <span
                className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 border-white dark:border-[#23253E]"
                style={{ background: activity.color }}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm leading-relaxed text-text-secondary">
                <span className="font-semibold text-text-primary">{activity.user.name}</span>{" "}
                {t(activity.actionKey)}{" "}
                <span className="font-medium text-primary">“{activity.target}”</span>
              </p>
              <p className="mt-1 text-xs text-text-secondary/70">
                {relativeTime(activity.minutesAgo, t)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
