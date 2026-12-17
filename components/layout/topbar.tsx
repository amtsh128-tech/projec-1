"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Globe,
  Menu,
  UserRound,
  Settings,
  LogOut,
  CheckCheck,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
import { notifications } from "@/lib/data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const pageTitles: Record<string, string> = {
  "/dashboard": "nav.dashboard",
  "/tasks": "nav.myTasks",
  "/calendar": "nav.calendar",
  "/kanban": "nav.kanban",
  "/analytics": "nav.analytics",
  "/reports": "nav.reports",
  "/notes": "nav.notes",
  "/notifications": "nav.notifications",
  "/settings": "nav.settings",
  "/profile": "nav.profile",
};

const notificationIcons: Record<string, React.ElementType> = {
  mention: MessageSquare,
  task: CheckCircle2,
  comment: MessageSquare,
  system: Info,
};

function relativeTime(minutesAgo: number, t: (k: string) => string) {
  if (minutesAgo < 1) return t("common.justNow");
  if (minutesAgo < 60) return `${minutesAgo} ${t("common.minAgo")}`;
  if (minutesAgo < 120) return t("common.hourAgo");
  if (minutesAgo < 1440) return `${Math.floor(minutesAgo / 60)} ${t("common.hoursAgo")}`;
  return t("common.dayAgo");
}

interface TopbarProps {
  onMobileMenu: () => void;
}

export function Topbar({ onMobileMenu }: TopbarProps) {
  const { t, theme, toggleTheme, lang, setLang } = usePreferences();
  const pathname = usePathname();
  const unread = notifications.filter((n) => !n.read).length;
  const titleKey = pageTitles[pathname] ?? "nav.dashboard";

  return (
    <header
      className="glass sticky top-0 z-30 rounded-none border-x-0 border-t-0"
      style={{ WebkitBackdropFilter: "blur(24px) saturate(170%)", backdropFilter: "blur(24px) saturate(170%)" }}
    >
      <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu */}
        <button
          onClick={onMobileMenu}
          className="rounded-xl p-2 text-text-secondary transition-colors hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10 lg:hidden"
          aria-label={t("nav.menu")}
        >
          <Menu className="size-5" />
        </button>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="hidden shrink-0 items-center gap-2 md:flex">
          <span className="text-sm text-text-secondary">{t("topbar.breadcrumbHome")}</span>
          <span className="text-text-secondary/50">/</span>
          <span className="text-sm font-semibold text-text-primary">{t(titleKey as never)}</span>
        </nav>

        {/* Search */}
        <div className="relative mx-auto w-full max-w-md">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="search"
            placeholder={t("topbar.searchPlaceholder")}
            className="glass-input h-10 w-full rounded-xl ps-10 pe-12 text-sm text-text-primary placeholder:text-text-secondary/70"
          />
          <kbd className="pointer-events-none absolute end-3 top-1/2 hidden -translate-y-1/2 rounded-lg border border-glass-line bg-white/50 px-1.5 py-0.5 text-[10px] font-semibold text-text-secondary dark:bg-white/10 sm:block">
            ⌘K
          </kbd>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Language switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-text-secondary transition-colors hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10"
                aria-label={t("topbar.language")}
              >
                <Globe className="size-[18px]" />
                <span className="hidden text-xs font-semibold sm:block">
                  {lang === "fa" ? "FA" : "EN"}
                </span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t("topbar.language")}</DropdownMenuLabel>
              <DropdownMenuItem
                className={cn(lang === "en" && "bg-primary/10 text-primary")}
                onClick={() => setLang("en")}
              >
                <span className="flex size-6 items-center justify-center rounded-md bg-gradient-primary text-[9px] font-bold text-white">
                  EN
                </span>
                English
              </DropdownMenuItem>
              <DropdownMenuItem
                className={cn(lang === "fa" && "bg-primary/10 text-primary")}
                onClick={() => setLang("fa")}
              >
                <span className="flex size-6 items-center justify-center rounded-md bg-gradient-violet text-[9px] font-bold text-white">
                  فا
                </span>
                فارسی
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-white/50 hover:text-primary dark:hover:bg-white/10 press-scale"
            aria-label={theme === "dark" ? t("topbar.lightMode") : t("topbar.darkMode")}
            title={theme === "dark" ? t("topbar.lightMode") : t("topbar.darkMode")}
          >
            {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="relative flex size-9 items-center justify-center rounded-xl text-text-secondary transition-colors hover:bg-white/50 hover:text-primary dark:hover:bg-white/10 press-scale"
                aria-label={t("topbar.notifications")}
              >
                <Bell className="size-[18px]" />
                {unread > 0 && (
                  <span className="absolute end-1 top-1 flex size-[15px] items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B81] to-[#FF8A9B] text-[8.5px] font-bold text-white shadow-md">
                    {unread}
                  </span>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[340px] p-2">
              <div className="flex items-center justify-between px-2 py-1.5">
                <DropdownMenuLabel className="p-0 text-sm font-semibold text-text-primary">
                  {t("topbar.notifications")}
                </DropdownMenuLabel>
                <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-primary transition-colors hover:bg-primary/10">
                  <CheckCheck className="size-3.5" />
                  {t("topbar.markAllRead")}
                </button>
              </div>
              <div className="max-h-[320px] space-y-0.5 overflow-y-auto">
                {notifications.slice(0, 4).map((n) => {
                  const Icon = notificationIcons[n.type] ?? Info;
                  return (
                    <div
                      key={n.id}
                      className={cn(
                        "flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/50 dark:hover:bg-white/5",
                        !n.read && "bg-primary/[0.06]"
                      )}
                    >
                      <div
                        className={cn(
                          "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                          !n.read ? "bg-primary/15 text-primary" : "bg-text-secondary/10 text-text-secondary"
                        )}
                      >
                        <Icon className="size-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-text-primary">
                          {n.titleFallback}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-text-secondary">
                          {n.body}
                        </p>
                        <p className="mt-1 text-[10px] text-text-secondary/70">
                          {relativeTime(n.minutesAgo, t)}
                        </p>
                      </div>
                      {!n.read && (
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary glow-dot" />
                      )}
                    </div>
                  );
                })}
              </div>
              <Link
                href="/notifications"
                className="mt-1 block rounded-xl py-2 text-center text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
              >
                {t("common.viewAll")}
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="rounded-full transition-transform hover:scale-105 press-scale"
                aria-label={t("nav.profile")}
              >
                <Avatar initials="AM" gradient="from-[#7866FF] to-[#5B9CFF]" size="sm" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-text-primary">Alex Morgan</span>
                  <span className="text-[11px] font-normal text-text-secondary">alex@taskflow.io</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <UserRound />
                {t("topbar.viewProfile")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings />
                {t("topbar.accountSettings")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-danger focus:bg-danger/10 focus:text-danger">
                <LogOut />
                {t("nav.signOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
