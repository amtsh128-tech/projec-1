"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Columns3,
  BarChart3,
  FileText,
  StickyNote,
  Bell,
  Settings,
  Sparkles,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  UserRound,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const mainNav = [
  { href: "/dashboard", key: "nav.dashboard", icon: LayoutDashboard },
  { href: "/tasks", key: "nav.myTasks", icon: CheckSquare },
  { href: "/calendar", key: "nav.calendar", icon: CalendarDays },
  { href: "/kanban", key: "nav.kanban", icon: Columns3 },
  { href: "/analytics", key: "nav.analytics", icon: BarChart3 },
];

const manageNav = [
  { href: "/reports", key: "nav.reports", icon: FileText },
  { href: "/notes", key: "nav.notes", icon: StickyNote },
  { href: "/notifications", key: "nav.notifications", icon: Bell },
];

const generalNav = [{ href: "/settings", key: "nav.settings", icon: Settings }];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const { t, lang, setLang } = usePreferences();
  const pathname = usePathname();
  const isRtl = lang === "fa";

  const width = collapsed ? 84 : 272;

  const renderLink = (item: { href: string; key: string; icon: React.ElementType }) => {
    const Icon = item.icon;
    const active = pathname === item.href || pathname.startsWith(item.href + "/");
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onMobileClose}
        className={cn("nav-link", active && "active", collapsed && "justify-center px-0 gap-0")}
        title={collapsed ? t(item.key) : undefined}
      >
        <Icon className={cn("size-[18px] shrink-0", active && "text-primary")} strokeWidth={2} />
        {!collapsed && <span className="truncate">{t(item.key)}</span>}
        {!collapsed && active && (
          <span className="ms-auto size-1.5 rounded-full bg-gradient-primary glow-dot" />
        )}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--overlay)] backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "glass-strong fixed top-0 bottom-0 z-50 flex flex-col transition-[width,transform] duration-300 ease-out",
          "start-0 rounded-none border-y-0 border-s-0",
          // Mobile: slide in/out
          mobileOpen ? "translate-x-0" : "ltr:-translate-x-full rtl:translate-x-full",
          "lg:translate-x-0"
        )}
        style={{ width }}
      >
        {/* Logo */}
        <div className={cn("flex items-center gap-3 px-5 pt-6 pb-5", collapsed && "justify-center px-0")}>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow-primary">
            <Sparkles className="size-5 text-white" strokeWidth={2.2} />
          </div>
          {!collapsed && (
            <div className="flex flex-col overflow-hidden">
              <span className="text-lg font-bold leading-tight tracking-tight text-text-primary">
                Task<span className="text-gradient">Flow</span>
              </span>
              <span className="text-[10px] font-medium text-text-secondary truncate">
                {t("brand.tagline")}
              </span>
            </div>
          )}
          {/* Mobile close */}
          <button
            onClick={onMobileClose}
            className="ms-auto rounded-xl p-1.5 text-text-secondary hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10 lg:hidden"
            aria-label={t("common.close")}
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Workspace switcher */}
        {!collapsed ? (
          <div className="px-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="glass-subtle flex w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-start transition-glass hover:border-primary/30">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-cyan text-white shadow-glow-blue">
                    <span className="text-xs font-bold">TF</span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-xs font-semibold text-text-primary">
                      {t("nav.workspace")}
                    </span>
                    <span className="truncate text-[11px] text-text-secondary">
                      {t("nav.personal")}
                    </span>
                  </div>
                  <ChevronsUpDown className="size-3.5 shrink-0 text-text-secondary" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>{t("nav.workspace")}</DropdownMenuLabel>
                <DropdownMenuItem>
                  <div className="flex size-7 items-center justify-center rounded-lg bg-gradient-primary text-white text-[10px] font-bold">
                    TF
                  </div>
                  {t("nav.personal")}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex size-7 items-center justify-center rounded-lg bg-gradient-cyan text-white text-[10px] font-bold">
                    DT
                  </div>
                  {t("nav.designTeam")}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex size-7 items-center justify-center rounded-lg bg-gradient-sunset text-white text-[10px] font-bold">
                    PR
                  </div>
                  {t("nav.product")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-cyan text-white shadow-glow-blue">
              <span className="text-[10px] font-bold">TF</span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="mt-5 flex-1 space-y-6 overflow-y-auto px-4 pb-4">
          <div className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-text-secondary/70">
                {t("nav.overview")}
              </p>
            )}
            {mainNav.map(renderLink)}
          </div>

          <div className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-text-secondary/70">
                {t("nav.manage")}
              </p>
            )}
            {manageNav.map(renderLink)}
          </div>

          <div className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-text-secondary/70">
                {t("nav.general")}
              </p>
            )}
            {generalNav.map(renderLink)}
          </div>
        </nav>

        {/* Collapse toggle — desktop only */}
        <div className={cn("hidden px-4 pb-2 lg:block", collapsed && "px-2")}>
          <button
            onClick={onToggle}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-text-secondary transition-glass",
              "hover:bg-white/40 hover:text-text-primary dark:hover:bg-white/5",
              collapsed && "justify-center px-0"
            )}
            aria-label={collapsed ? t("nav.expand") : t("nav.collapse")}
          >
            {isRtl ? (
              collapsed ? (
                <ChevronsLeft className="size-4" />
              ) : (
                <ChevronsRight className="size-4" />
              )
            ) : collapsed ? (
              <ChevronsRight className="size-4" />
            ) : (
              <ChevronsLeft className="size-4" />
            )}
            {!collapsed && <span>{t("nav.collapse")}</span>}
          </button>
        </div>

        {/* User profile */}
        <div className={cn("border-t border-glass-line p-4", collapsed && "px-2")}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl p-2 text-start transition-glass hover:bg-white/40 dark:hover:bg-white/5",
                  collapsed && "justify-center p-1.5"
                )}
              >
                <Avatar initials="AM" gradient="from-[#7866FF] to-[#5B9CFF]" size="sm" />
                {!collapsed && (
                  <>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-semibold text-text-primary">
                        Alex Morgan
                      </span>
                      <span className="truncate text-[11px] text-text-secondary">
                        {t("profile.roleValue")}
                      </span>
                    </div>
                    <ChevronsUpDown className="size-3.5 shrink-0 text-text-secondary" />
                  </>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side={isRtl ? "left" : "right"} align="end" className="w-52">
              <DropdownMenuLabel>alex@taskflow.io</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <UserRound />
                {t("nav.profile")}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings />
                {t("nav.settings")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-danger focus:bg-danger/10 focus:text-danger">
                <LogOut />
                {t("nav.signOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </>
  );
}
