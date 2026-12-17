"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Pencil,
  CheckCircle2,
  FolderKanban,
  Timer,
  Star,
  Sparkles,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/shared/badges";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

const skills = [
  { name: "Product Design", level: 94, gradient: "from-[#7866FF] to-[#5B9CFF]" },
  { name: "UI / UX", level: 90, gradient: "from-[#54D6E8] to-[#5B9CFF]" },
  { name: "Front-end", level: 82, gradient: "from-[#3ECF8E] to-[#54D6E8]" },
  { name: "Design Systems", level: 88, gradient: "from-[#A99AFF] to-[#7866FF]" },
  { name: "Prototyping", level: 79, gradient: "from-[#FF8A9B] to-[#A99AFF]" },
];

export default function ProfilePage() {
  const { t, formatNumber } = usePreferences();
  const { toast } = useToast();

  const statItems = [
    { icon: CheckCircle2, label: t("profile.tasksCompleted"), value: 284, gradient: "from-[#3ECF8E] to-[#54D6E8]" },
    { icon: FolderKanban, label: t("profile.projectsActive"), value: 12, gradient: "from-[#7866FF] to-[#5B9CFF]" },
    { icon: Timer, label: t("profile.hoursFocused"), value: 1240, gradient: "from-[#54D6E8] to-[#5B9CFF]" },
    { icon: Star, label: t("profile.avgRating"), value: 49, gradient: "from-[#FFB259] to-[#FF8A9B]", divide: 10 },
  ];

  return (
    <div>
      <PageHeader
        title={t("profile.title")}
        subtitle={t("profile.subtitle")}
        actions={
          <Button variant="secondary" onClick={() => toast(t("profile.saved"), "success")}>
            <Pencil />
            {t("profile.editProfile")}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left column: identity card */}
        <div className="space-y-5">
          <div className="glass-card relative overflow-hidden p-6 text-center animate-slide-up">
            <div
              className="pointer-events-none absolute inset-x-0 -top-12 h-40 bg-gradient-to-br from-[#7866FF]/25 via-[#5B9CFF]/18 to-[#54D6E8]/14 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <Avatar
                initials="AM"
                gradient="from-[#7866FF] to-[#5B9CFF]"
                size="xl"
                className="mx-auto ring-4 ring-white/50 dark:ring-white/10"
              />
              <h2 className="mt-4 text-xl font-bold text-text-primary">Alex Morgan</h2>
              <p className="mt-1 text-sm text-text-secondary">{t("profile.roleValue")}</p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="glass-subtle rounded-full px-3 py-1 text-[11px] font-semibold text-primary">
                  Pro Member
                </span>
                <span className="glass-subtle rounded-full px-3 py-1 text-[11px] font-semibold text-text-secondary">
                  {t("profile.memberSince")} 2023
                </span>
              </div>

              <div className="mt-6 space-y-3 border-t border-glass-line pt-5 text-start">
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Mail className="size-4 text-primary/80" />
                  alex@taskflow.io
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Phone className="size-4 text-primary/80" />
                  +46 70 123 45 67
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <MapPin className="size-4 text-primary/80" />
                  Stockholm, Sweden
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="glass-card p-6 animate-slide-up stagger-2">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <h3 className="text-base font-semibold text-text-primary">{t("profile.skills")}</h3>
            </div>
            <div className="mt-5 space-y-4">
              {skills.map((skill, i) => (
                <div key={skill.name} className="animate-fade-in" style={{ animationDelay: `${i * 70}ms`, animationFillMode: "both" }}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary">{skill.name}</span>
                    <span className="text-xs font-bold text-text-secondary tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <ProgressBar
                    value={skill.level}
                    color={cn("bg-gradient-to-r", skill.gradient)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {statItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={cn("glass-card glass-hover p-5 animate-slide-up", `stagger-${i + 1}`)}
                >
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md",
                      item.gradient
                    )}
                  >
                    <Icon className="size-[18px]" />
                  </div>
                  <p className="mt-3 text-xl font-bold text-text-primary tabular-nums">
                    {item.divide
                      ? `${formatNumber(Math.floor(item.value / item.divide))}.${item.value % item.divide}`
                      : formatNumber(item.value)}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">{item.label}</p>
                </div>
              );
            })}
          </div>

          {/* About */}
          <div className="glass-card p-6 animate-slide-up stagger-3">
            <h3 className="text-base font-semibold text-text-primary">{t("profile.about")}</h3>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{t("profile.bio")}</p>
          </div>

          {/* Recent projects */}
          <div className="glass-card p-6 animate-slide-up stagger-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-text-primary">
                {t("profile.recentProjects")}
              </h3>
            </div>
            <div className="mt-5 space-y-3">
              {projects.map((project, i) => (
                <div
                  key={project.id}
                  className="glass-subtle flex items-center gap-4 rounded-2xl p-4 transition-glass hover:border-primary/25 animate-fade-in"
                  style={{ animationDelay: `${i * 70}ms`, animationFillMode: "both" }}
                >
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-md"
                    style={{ background: project.color }}
                  >
                    <FolderKanban className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-text-primary">
                        {project.name}
                      </p>
                      <span className="text-xs font-bold text-primary tabular-nums">
                        {project.progress}%
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-text-secondary/12">
                      <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out"
                        style={{
                          width: `${project.progress}%`,
                          background: `linear-gradient(90deg, ${project.color}, ${project.color}99)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
