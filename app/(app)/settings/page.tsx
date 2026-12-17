"use client";

import * as React from "react";
import {
  Palette,
  UserRound,
  Bell,
  Globe,
  Shield,
  Sun,
  Moon,
  Monitor,
  Check,
  Save,
  KeyRound,
  Smartphone,
  Laptop,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const accentColors = [
  { name: "Electric Purple", value: "#7866FF" },
  { name: "Soft Violet", value: "#A99AFF" },
  { name: "Blue", value: "#5B9CFF" },
  { name: "Cyan", value: "#54D6E8" },
  { name: "Mint", value: "#3ECF8E" },
  { name: "Coral", value: "#FF8A9B" },
];

function SettingRow({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-glass-line bg-white/15 p-4 transition-colors hover:border-primary/20 dark:bg-white/[0.02]">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="mt-0.5 text-xs text-text-secondary">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default function SettingsPage() {
  const { t, theme, setTheme, lang, setLang } = usePreferences();
  const { toast } = useToast();
  const [accent, setAccent] = React.useState("#7866FF");
  const [toggles, setToggles] = React.useState({
    push: true,
    email: true,
    weekly: false,
    sound: false,
    twoFactor: true,
  });

  const setToggle = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <PageHeader title={t("settings.title")} subtitle={t("settings.subtitle")} />

      <Tabs defaultValue="appearance" className="animate-slide-up">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="appearance">
            <Palette />
            {t("settings.appearance")}
          </TabsTrigger>
          <TabsTrigger value="account">
            <UserRound />
            {t("settings.account")}
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell />
            {t("settings.notificationsSettings")}
          </TabsTrigger>
          <TabsTrigger value="language">
            <Globe />
            {t("settings.languageSettings")}
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield />
            {t("settings.security")}
          </TabsTrigger>
        </TabsList>

        {/* ---------------- Appearance ---------------- */}
        <TabsContent value="appearance">
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-text-primary">
              {t("settings.appearance")}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{t("settings.appearanceSub")}</p>

            {/* Theme cards */}
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-text-secondary/80">
              {t("settings.themeLabel")}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { key: "light" as const, icon: Sun, label: t("settings.themeLight") },
                { key: "dark" as const, icon: Moon, label: t("settings.themeDark") },
                { key: "system" as const, icon: Monitor, label: t("settings.themeSystem") },
              ].map((option) => {
                const Icon = option.icon;
                const active = theme === option.key;
                return (
                  <button
                    key={option.key}
                    onClick={() => {
                      if (option.key !== "system") {
                        setTheme(option.key);
                        toast(t("toast.themeChanged"), "success");
                      }
                    }}
                    className={cn(
                      "glass-subtle relative flex flex-col items-center gap-3 rounded-2xl p-5 transition-glass hover:border-primary/35",
                      active && "border-primary/50 bg-primary/[0.08] shadow-[0_0_0_1px_rgba(120,102,255,0.3)]"
                    )}
                  >
                    {active && (
                      <span className="absolute end-3 top-3 flex size-5 items-center justify-center rounded-full bg-gradient-primary text-white">
                        <Check className="size-3" />
                      </span>
                    )}
                    <div
                      className={cn(
                        "flex size-12 items-center justify-center rounded-2xl transition-colors",
                        active
                          ? "bg-gradient-primary text-white shadow-glow-primary"
                          : "bg-text-secondary/10 text-text-secondary"
                      )}
                    >
                      <Icon className="size-5" />
                    </div>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        active ? "text-primary" : "text-text-primary"
                      )}
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Accent color */}
            <p className="mt-8 text-xs font-bold uppercase tracking-wider text-text-secondary/80">
              {t("settings.accentColor")}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {accentColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setAccent(color.value)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-2xl transition-transform hover:scale-110 press-scale",
                    accent === color.value &&
                      "ring-2 ring-primary ring-offset-2 ring-offset-transparent"
                  )}
                  style={{ background: color.value }}
                  aria-label={color.name}
                >
                  {accent === color.value && <Check className="size-4 text-white" />}
                </button>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* ---------------- Account ---------------- */}
        <TabsContent value="account">
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-text-primary">{t("settings.account")}</h3>
            <p className="mt-1 text-sm text-text-secondary">{t("settings.accountSub")}</p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="set-name">
                  {t("settings.fullName")}
                </label>
                <Input id="set-name" defaultValue="Alex Morgan" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="set-email">
                  {t("settings.emailAddress")}
                </label>
                <Input id="set-email" type="email" defaultValue="alex@taskflow.io" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="set-role">
                  {t("profile.role")}
                </label>
                <Input id="set-role" defaultValue={t("profile.roleValue")} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-text-secondary" htmlFor="set-company">
                  {t("settings.company")}
                </label>
                <Input id="set-company" defaultValue="TaskFlow AB" />
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <Button onClick={() => toast(t("settings.saved"), "success")}>
                <Save />
                {t("settings.saveChanges")}
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* ---------------- Notifications ---------------- */}
        <TabsContent value="notifications">
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-text-primary">
              {t("settings.notificationsSettings")}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{t("settings.notificationsSub")}</p>

            <div className="mt-6 space-y-3">
              <SettingRow title={t("settings.pushNotifications")} description={t("settings.pushSub")}>
                <Switch checked={toggles.push} onCheckedChange={() => setToggle("push")} />
              </SettingRow>
              <SettingRow
                title={t("settings.emailNotifications")}
                description={t("settings.emailSub")}
              >
                <Switch checked={toggles.email} onCheckedChange={() => setToggle("email")} />
              </SettingRow>
              <SettingRow title={t("settings.weeklyDigest")} description={t("settings.weeklySub")}>
                <Switch checked={toggles.weekly} onCheckedChange={() => setToggle("weekly")} />
              </SettingRow>
              <SettingRow title={t("settings.soundEffects")} description={t("settings.soundSub")}>
                <Switch checked={toggles.sound} onCheckedChange={() => setToggle("sound")} />
              </SettingRow>
            </div>
          </div>
        </TabsContent>

        {/* ---------------- Language ---------------- */}
        <TabsContent value="language">
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-text-primary">
              {t("settings.languageSettings")}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{t("settings.languageSub")}</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  key: "en" as const,
                  label: "English",
                  native: "English",
                  dir: "LTR",
                  gradient: "from-[#7866FF] to-[#5B9CFF]",
                  code: "EN",
                },
                {
                  key: "fa" as const,
                  label: "Persian",
                  native: "فارسی",
                  dir: "RTL",
                  gradient: "from-[#54D6E8] to-[#5B9CFF]",
                  code: "فا",
                },
              ].map((option) => {
                const active = lang === option.key;
                return (
                  <button
                    key={option.key}
                    onClick={() => {
                      setLang(option.key);
                      toast(t("toast.languageChanged"), "success");
                    }}
                    className={cn(
                      "glass-subtle relative flex items-center gap-4 rounded-2xl p-5 text-start transition-glass hover:border-primary/35",
                      active &&
                        "border-primary/50 bg-primary/[0.08] shadow-[0_0_0_1px_rgba(120,102,255,0.3)]"
                    )}
                  >
                    {active && (
                      <span className="absolute end-3 top-3 flex size-5 items-center justify-center rounded-full bg-gradient-primary text-white">
                        <Check className="size-3" />
                      </span>
                    )}
                    <div
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-sm font-bold text-white shadow-md",
                        option.gradient
                      )}
                    >
                      {option.code}
                    </div>
                    <div>
                      <p className={cn("text-sm font-semibold", active ? "text-primary" : "text-text-primary")}>
                        {option.native}
                      </p>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        {option.label} · {option.dir}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 rounded-2xl border border-dashed border-glass-line p-4 text-xs leading-relaxed text-text-secondary">
              {t("settings.dateFormats")}
            </p>
          </div>
        </TabsContent>

        {/* ---------------- Security ---------------- */}
        <TabsContent value="security">
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-text-primary">{t("settings.security")}</h3>
            <p className="mt-1 text-sm text-text-secondary">{t("settings.securitySub")}</p>

            <div className="mt-6 space-y-3">
              <SettingRow
                title={t("settings.changePassword")}
                description={t("settings.securitySub")}
              >
                <Button variant="secondary" size="sm">
                  <KeyRound />
                  {t("settings.changePassword")}
                </Button>
              </SettingRow>
              <SettingRow
                title={t("settings.twoFactor")}
                description={t("settings.twoFactorSub")}
              >
                <Switch checked={toggles.twoFactor} onCheckedChange={() => setToggle("twoFactor")} />
              </SettingRow>
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-wider text-text-secondary/80">
              {t("settings.activeSessions")}
            </p>
            <div className="mt-3 space-y-3">
              <div className="flex items-center gap-4 rounded-2xl border border-glass-line bg-white/15 p-4 dark:bg-white/[0.02]">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                  <Laptop className="size-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-text-primary">MacBook Pro · Stockholm</p>
                  <p className="mt-0.5 text-xs text-text-secondary">Chrome · {t("common.today")}</p>
                </div>
                <span className="rounded-full bg-[#3ECF8E]/12 px-2.5 py-1 text-[10px] font-bold text-[#1FA971] dark:text-[#5FE3AE]">
                  Active
                </span>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-glass-line bg-white/15 p-4 dark:bg-white/[0.02]">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                  <Smartphone className="size-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-text-primary">iPhone 15 · Stockholm</p>
                  <p className="mt-0.5 text-xs text-text-secondary">TaskFlow iOS · 2 {t("common.dayAgo")}</p>
                </div>
              </div>
              <Button variant="ghost" className="text-danger hover:bg-danger/10 hover:text-danger">
                {t("settings.logoutAll")}
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
