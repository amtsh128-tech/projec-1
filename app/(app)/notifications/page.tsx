"use client";

import * as React from "react";
import {
  CheckCheck,
  MessageSquare,
  CheckCircle2,
  Info,
  Bell,
  AtSign,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { notifications as initialNotifications } from "@/lib/data";
import { cn } from "@/lib/utils";

const typeIcons: Record<string, React.ElementType> = {
  mention: AtSign,
  task: CheckCircle2,
  comment: MessageSquare,
  system: Info,
};

const typeGradients: Record<string, string> = {
  mention: "from-[#7866FF] to-[#5B9CFF]",
  task: "from-[#3ECF8E] to-[#54D6E8]",
  comment: "from-[#54D6E8] to-[#5B9CFF]",
  system: "from-[#FFB259] to-[#FF8A9B]",
};

function relativeTime(minutesAgo: number, t: (k: string) => string) {
  if (minutesAgo < 1) return t("common.justNow");
  if (minutesAgo < 60) return `${minutesAgo} ${t("common.minAgo")}`;
  if (minutesAgo < 120) return t("common.hourAgo");
  if (minutesAgo < 1440) return `${Math.floor(minutesAgo / 60)} ${t("common.hoursAgo")}`;
  return t("common.dayAgo");
}

type TabKey = "all" | "unread" | "mentions" | "system";

export default function NotificationsPage() {
  const { t } = usePreferences();
  const { toast } = useToast();
  const [items, setItems] = React.useState(initialNotifications);
  const [tab, setTab] = React.useState<TabKey>("all");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "all", label: t("notifications.all") },
    { key: "unread", label: t("notifications.unread") },
    { key: "mentions", label: t("notifications.mentions") },
    { key: "system", label: t("notifications.system") },
  ];

  const filtered = items.filter((n) => {
    if (tab === "unread") return !n.read;
    if (tab === "mentions") return n.type === "mention";
    if (tab === "system") return n.type === "system";
    return true;
  });

  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    toast(t("notifications.markedRead"), "success");
  };

  const toggleRead = (id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  return (
    <div>
      <PageHeader
        title={t("notifications.title")}
        subtitle={t("notifications.subtitle")}
        actions={
          <Button variant="secondary" onClick={markAllRead}>
            <CheckCheck />
            {t("notifications.markAllRead")}
          </Button>
        }
      />

      {/* Tabs + list */}
      <div className="glass-card p-5 sm:p-6 animate-slide-up">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tabItem) => (
            <button
              key={tabItem.key}
              onClick={() => setTab(tabItem.key)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs font-semibold transition-glass",
                tab === tabItem.key
                  ? "bg-gradient-primary text-white shadow-glow-primary"
                  : "text-text-secondary hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10"
              )}
            >
              {tabItem.label}
              {tabItem.key === "unread" && unreadCount > 0 && (
                <span className="ms-1.5 rounded-full bg-white/25 px-1.5 py-0.5 text-[10px]">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-glass-line py-16">
              <div className="flex size-16 items-center justify-center rounded-3xl bg-primary/10">
                <Bell className="size-7 text-primary" />
              </div>
              <p className="text-base font-semibold text-text-primary">
                {t("notifications.empty")}
              </p>
              <p className="text-sm text-text-secondary">{t("notifications.emptySub")}</p>
            </div>
          ) : (
            filtered.map((n, i) => {
              const Icon = typeIcons[n.type] ?? Info;
              return (
                <div
                  key={n.id}
                  onClick={() => toggleRead(n.id)}
                  className={cn(
                    "flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-glass animate-fade-in",
                    n.read
                      ? "border-glass-line bg-white/15 hover:bg-white/30 dark:bg-white/[0.02] dark:hover:bg-white/[0.05]"
                      : "border-primary/25 bg-primary/[0.06] hover:bg-primary/[0.1]",
                  )}
                  style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
                >
                  <div
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                      typeGradients[n.type]
                    )}
                  >
                    <Icon className="size-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-text-primary">
                        {n.titleFallback}
                      </p>
                      {!n.read && (
                        <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary">
                          {t("notifications.unreadBadge")}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">{n.body}</p>
                    <p className="mt-1.5 text-xs text-text-secondary/70">
                      {relativeTime(n.minutesAgo, t)}
                    </p>
                  </div>

                  <button
                    className="shrink-0 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-text-secondary opacity-0 transition-all hover:bg-white/60 hover:text-primary dark:hover:bg-white/10 group-hover:opacity-100 sm:opacity-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleRead(n.id);
                    }}
                  >
                    {n.read ? t("notifications.unreadBadge") : t("notifications.read")}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
