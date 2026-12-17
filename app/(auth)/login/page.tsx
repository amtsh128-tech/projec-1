"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard, SocialButtons, AuthFooter } from "@/components/auth/auth-form-card";

export default function LoginPage() {
  const { t } = usePreferences();
  const { toast } = useToast();
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("auth.invalidEmail"));
      return;
    }
    if (password.length < 8) {
      setError(t("auth.passwordShort"));
      return;
    }
    setError(null);
    toast(t("auth.loginSuccess"), "success");
    router.push("/dashboard");
  };

  return (
    <>
      <AuthFormCard title={t("auth.loginTitle")} subtitle={t("auth.loginSubtitle")}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="login-email">
              {t("auth.email")}
            </label>
            <Input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("auth.emailPlaceholder")}
              icon={<Mail />}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="login-password">
              {t("auth.password")}
            </label>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("auth.passwordPlaceholder")}
                icon={<Lock />}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute end-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-text-secondary transition-colors hover:text-primary"
                aria-label={showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-text-secondary">
              <input
                type="checkbox"
                className="size-4 rounded-md border-glass-line accent-primary"
              />
              {t("auth.remember")}
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-primary hover:underline"
            >
              {t("auth.forgot")}
            </Link>
          </div>

          {error && (
            <p className="rounded-xl bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger animate-fade-in">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full">
            <LogIn />
            {t("auth.signIn")}
          </Button>
        </form>

        <SocialButtons
          orLabel={t("auth.orContinue")}
          googleLabel={t("auth.google")}
          githubLabel={t("auth.github")}
        />
      </AuthFormCard>

      <AuthFooter
        prompt={t("auth.noAccount")}
        linkLabel={t("auth.signUp")}
        href="/register"
      />
    </>
  );
}
